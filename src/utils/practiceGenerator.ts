import { HSK3_LESSONS } from '../data/hsk3Lessons';
import type {
  BuilderQuestion,
  FillQuestion,
  Lesson,
  LocaleCode,
  McqQuestion,
  PracticeSet,
  VocabItem,
} from '../types/hsk';

const TARGET_MCQ_COUNT = 12;
const TARGET_FILL_COUNT = 10;
const TARGET_BUILDER_COUNT = 10;

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function segmentSentenceForBuilder(sentence: string, vocab: VocabItem[]): string[] {
  const clean = sentence.replace(/[。？！，、：“”""''（）()]/g, '').trim();
  const knownWords = Array.from(new Set(vocab.map((v) => v.w))).sort(
    (a, b) => b.length - a.length
  );

  const tokens: string[] = [];
  let i = 0;

  while (i < clean.length) {
    let matched = '';
    for (const word of knownWords) {
      if (clean.startsWith(word, i)) {
        matched = word;
        break;
      }
    }

    if (matched) {
      tokens.push(matched);
      i += matched.length;
    } else {
      const remaining = clean.slice(i);
      const step = remaining.length >= 2 && tokens.length < 5 ? 2 : 1;
      tokens.push(clean.slice(i, i + step));
      i += step;
    }
  }

  // Merge overly tiny fragments if there are more than 7 tiles
  while (tokens.length > 7) {
    let mergeIdx = 0;
    let minLen = Infinity;
    for (let idx = 0; idx < tokens.length - 1; idx += 1) {
      const combinedLen = tokens[idx].length + tokens[idx + 1].length;
      if (combinedLen < minLen) {
        minLen = combinedLen;
        mergeIdx = idx;
      }
    }
    tokens.splice(mergeIdx, 2, tokens[mergeIdx] + tokens[idxAfter(mergeIdx)]);
  }

  return tokens.filter(Boolean);
}

function idxAfter(idx: number): number {
  return idx + 1;
}

export interface PracticePromptTemplates {
  mcqClozePromptTemplate?: string;
  mcqMeaningPromptTemplate?: string;
}

export function generatePracticeSet(
  lesson: Lesson,
  locale: LocaleCode = 'en',
  courseLessons: Lesson[] = HSK3_LESSONS,
  prompts?: PracticePromptTemplates
): PracticeSet {
  const isChineseOnly = locale === 'zh';
  const allVocabPool = courseLessons.flatMap((l) => l.vocab);
  const shuffledLessonVocab = shuffleArray(lesson.vocab);

  // 1. Multiple Choice (12 questions per lesson)
  const mcqTargets = shuffledLessonVocab.slice(
    0,
    Math.min(TARGET_MCQ_COUNT, shuffledLessonVocab.length)
  );
  const mcq: McqQuestion[] = mcqTargets.map((target) => {
    if (isChineseOnly) {
      const seenPy = new Set<string>([target.py.toLowerCase()]);
      const distractors: VocabItem[] = [];
      for (const candidate of [
        ...shuffleArray(lesson.vocab.filter((v) => v.w !== target.w)),
        ...shuffleArray(allVocabPool.filter((v) => v.w !== target.w)),
      ]) {
        const key = candidate.py.toLowerCase();
        if (!seenPy.has(key)) {
          seenPy.add(key);
          distractors.push(candidate);
          if (distractors.length >= 3) break;
        }
      }

      const options = shuffleArray([
        { value: target.w, label: target.py },
        ...distractors.map((d) => ({ value: d.w, label: d.py })),
      ]);

      return {
        promptWord: target.w,
        promptPy: target.py,
        exampleHint: target.ex.replace(target.w, '____'),
        correctWord: target.w,
        options,
        explanation: `${target.w} (${target.py})：${target.ex}`,
      };
    }

    const seenLabel = new Set<string>([target.en.toLowerCase()]);
    const distractors: VocabItem[] = [];
    for (const candidate of [
      ...shuffleArray(lesson.vocab.filter((v) => v.w !== target.w)),
      ...shuffleArray(allVocabPool.filter((v) => v.w !== target.w)),
    ]) {
      const key = candidate.en.toLowerCase();
      if (key && !seenLabel.has(key)) {
        seenLabel.add(key);
        distractors.push(candidate);
        if (distractors.length >= 3) break;
      }
    }

    const options = shuffleArray([
      { value: target.w, label: target.en },
      ...distractors.map((d) => ({ value: d.w, label: d.en })),
    ]);

    return {
      promptWord: target.w,
      promptPy: target.py,
      exampleHint: target.ex.replace(target.w, '____'),
      correctWord: target.w,
      options,
      explanation: `${target.w} (${target.py}): ${target.en}`,
    };
  });

  // Top up to 12 MCQ questions using reverse / context-cloze items if lesson vocab < 12
  if (mcq.length < TARGET_MCQ_COUNT && lesson.vocab.length > 0) {
    const contextClozeCandidates: {
      target: VocabItem;
      sentence: string;
      hintEn: string;
    }[] = [];

    for (const gp of lesson.grammar) {
      for (const ex of gp.examples) {
        const matched = lesson.vocab.find((v) => ex.cn.includes(v.w));
        if (matched) {
          contextClozeCandidates.push({
            target: matched,
            sentence: ex.cn,
            hintEn: ex.en,
          });
        }
      }
    }

    for (const textItem of lesson.texts) {
      for (const line of textItem.lines) {
        const matched = lesson.vocab.find((v) => line.cn.includes(v.w));
        if (matched) {
          contextClozeCandidates.push({
            target: matched,
            sentence: line.cn,
            hintEn: line.en,
          });
        }
      }
    }

    for (const v of shuffledLessonVocab) {
      if (v.ex.includes(v.w)) {
        contextClozeCandidates.push({
          target: v,
          sentence: v.ex,
          hintEn: v.exEn,
        });
      }
    }

    const usedSentences = new Set<string>();
    for (const item of shuffleArray(contextClozeCandidates)) {
      if (mcq.length >= TARGET_MCQ_COUNT) break;
      if (usedSentences.has(item.sentence)) continue;
      usedSentences.add(item.sentence);

      const seenWords = new Set<string>([item.target.w]);
      const distractors: VocabItem[] = [];
      for (const candidate of [
        ...shuffleArray(lesson.vocab.filter((v) => v.w !== item.target.w)),
        ...shuffleArray(allVocabPool.filter((v) => v.w !== item.target.w)),
      ]) {
        if (!seenWords.has(candidate.w)) {
          seenWords.add(candidate.w);
          distractors.push(candidate);
          if (distractors.length >= 3) break;
        }
      }

      const options = shuffleArray([
        { value: item.target.w, label: `${item.target.w} (${item.target.py})` },
        ...distractors.map((d) => ({ value: d.w, label: `${d.w} (${d.py})` })),
      ]);

      const masked = item.sentence.replace(item.target.w, '____');
      const clozePrompt = isChineseOnly
        ? `选择恰当的词语填空：${masked}`
        : prompts?.mcqClozePromptTemplate
          ? prompts.mcqClozePromptTemplate.replace('{sentence}', masked)
          : `Choose the right word to complete: ${masked}`;
      mcq.push({
        promptWord: item.target.w,
        promptPy: item.target.py,
        customPrompt: clozePrompt,
        speakText: item.sentence,
        exampleHint: isChineseOnly
          ? ''
          : item.hintEn || `${item.target.en}`,
        correctWord: item.target.w,
        options,
        explanation: isChineseOnly
          ? `${item.target.w} (${item.target.py})：${item.sentence}`
          : `${item.target.w} (${item.target.py}) — ${item.target.en}`,
      });
    }

    // Final guarantee if a lesson ever has fewer context sentences
    let extraIdx = 0;
    while (mcq.length < TARGET_MCQ_COUNT && extraIdx < shuffledLessonVocab.length) {
      const target = shuffledLessonVocab[extraIdx];
      extraIdx += 1;

      const seenWords = new Set<string>([target.w]);
      const distractors: VocabItem[] = [];
      for (const candidate of [
        ...shuffleArray(lesson.vocab.filter((v) => v.w !== target.w)),
        ...shuffleArray(allVocabPool.filter((v) => v.w !== target.w)),
      ]) {
        if (!seenWords.has(candidate.w)) {
          seenWords.add(candidate.w);
          distractors.push(candidate);
          if (distractors.length >= 3) break;
        }
      }

      const options = shuffleArray([
        { value: target.w, label: `${target.w} (${target.py})` },
        ...distractors.map((d) => ({ value: d.w, label: `${d.w} (${d.py})` })),
      ]);

      const meaningPrompt = isChineseOnly
        ? `根据拼音“${target.py}”选择正确的汉字：`
        : prompts?.mcqMeaningPromptTemplate
          ? prompts.mcqMeaningPromptTemplate.replace('{meaning}', target.en)
          : `Which Chinese word means “${target.en}”?`;
      mcq.push({
        promptWord: target.w,
        promptPy: target.py,
        customPrompt: meaningPrompt,
        speakText: target.w,
        exampleHint: target.ex.replace(target.w, '____'),
        correctWord: target.w,
        options,
        explanation: isChineseOnly
          ? `${target.w} (${target.py})：${target.ex}`
          : `${target.w} (${target.py}): ${target.en}`,
      });
    }
  }

  // 2. Fill in the Blank (10 questions per lesson across vocab, grammar & dialogues)
  const fillCandidates: FillQuestion[] = [];
  const seenFillSentences = new Set<string>();

  for (const v of shuffledLessonVocab) {
    if (v.ex.includes(v.w) && !seenFillSentences.has(v.ex)) {
      seenFillSentences.add(v.ex);
      fillCandidates.push({
        sentence: v.ex.replace(v.w, '______'),
        pinyin: v.exPy,
        english: v.exEn,
        answer: v.w,
        wordPy: v.py,
        wordEn: v.en,
      });
    }
  }

  const lessonVocabSorted = [...lesson.vocab].sort((a, b) => b.w.length - a.w.length);
  const extraSentenceSources: { cn: string; py: string; en: string }[] = [
    ...lesson.grammar.flatMap((gp) => gp.examples),
    ...lesson.texts.flatMap((t) => t.lines.map((l) => ({ cn: l.cn, py: l.py, en: l.en }))),
  ];

  for (const src of shuffleArray(extraSentenceSources)) {
    if (seenFillSentences.has(src.cn)) continue;
    const matched = lessonVocabSorted.find((v) => src.cn.includes(v.w));
    if (matched) {
      seenFillSentences.add(src.cn);
      fillCandidates.push({
        sentence: src.cn.replace(matched.w, '______'),
        pinyin: src.py,
        english: src.en,
        answer: matched.w,
        wordPy: matched.py,
        wordEn: matched.en,
      });
    }
  }

  // Fallback across course vocabulary if lesson sentences still < 10
  if (fillCandidates.length < TARGET_FILL_COUNT) {
    const courseVocabSorted = Array.from(
      new Map(allVocabPool.map((v) => [v.w, v])).values()
    ).sort((a, b) => b.w.length - a.w.length);

    for (const src of shuffleArray(extraSentenceSources)) {
      if (fillCandidates.length >= TARGET_FILL_COUNT) break;
      if (seenFillSentences.has(src.cn)) continue;
      const matched = courseVocabSorted.find(
        (v) => v.w.length >= 2 && src.cn.includes(v.w)
      );
      if (matched) {
        seenFillSentences.add(src.cn);
        fillCandidates.push({
          sentence: src.cn.replace(matched.w, '______'),
          pinyin: src.py,
          english: src.en,
          answer: matched.w,
          wordPy: matched.py,
          wordEn: matched.en,
        });
      }
    }
  }

  const fillQuestions = fillCandidates.slice(0, TARGET_FILL_COUNT);
  const answerSet = new Set(fillQuestions.map((q) => q.answer));
  const extraBankWords = shuffledLessonVocab
    .filter((v) => !answerSet.has(v.w))
    .slice(0, 3)
    .map((v) => v.w);

  const wordBank = shuffleArray([
    ...Array.from(answerSet),
    ...extraBankWords,
  ]);

  // 3. Sentence Builder (10 questions per lesson)
  const sentencePool: { cn: string; py: string; en: string }[] = [];
  const seenBuilderClean = new Set<string>();

  const pushBuilderCandidate = (item: { cn: string; py: string; en: string }, minLen = 4) => {
    const clean = item.cn.replace(/[。？！，、：“”""''（）()]/g, '').trim();
    if (clean.length >= minLen && clean.length <= 24 && !seenBuilderClean.has(clean)) {
      seenBuilderClean.add(clean);
      sentencePool.push(item);
    }
  };

  for (const text of lesson.texts) {
    for (const line of text.lines) {
      pushBuilderCandidate({ cn: line.cn, py: line.py, en: line.en });
    }
  }
  for (const gp of lesson.grammar) {
    for (const ex of gp.examples) {
      pushBuilderCandidate(ex);
    }
  }
  for (const v of lesson.vocab) {
    pushBuilderCandidate({ cn: v.ex, py: v.exPy, en: v.exEn });
  }

  if (sentencePool.length < TARGET_BUILDER_COUNT) {
    for (const text of lesson.texts) {
      for (const line of text.lines) {
        pushBuilderCandidate({ cn: line.cn, py: line.py, en: line.en }, 3);
      }
    }
  }

  const chosenSentences = shuffleArray(sentencePool).slice(0, TARGET_BUILDER_COUNT);
  const builder: BuilderQuestion[] = chosenSentences.map((item) => {
    const tokens = segmentSentenceForBuilder(item.cn, lesson.vocab);
    const tiles = shuffleArray(
      tokens.map((text, idx) => ({ id: idx + 1, text }))
    );

    return {
      targetClean: tokens.join(''),
      fullSentence: item.cn,
      py: item.py,
      en: item.en,
      tiles,
    };
  });

  return {
    mcq,
    fill: {
      wordBank,
      questions: fillQuestions,
    },
    builder,
  };
}
