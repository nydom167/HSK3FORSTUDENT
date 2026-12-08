export interface VocabItem {
  w: string;
  py: string;
  pos: string;
  en: string;
  ex: string;
  exPy: string;
  exEn: string;
}

export interface DialogueLine {
  spk: string;
  cn: string;
  py: string;
  en: string;
}

export interface ComprehensionQuestion {
  q: string;
  a: string;
}

export interface LessonText {
  title: string;
  context: string;
  lines: DialogueLine[];
  questions: ComprehensionQuestion[];
}

export interface GrammarExample {
  cn: string;
  py: string;
  en: string;
}

export interface GrammarPoint {
  title: string;
  pattern: string;
  explanation: string;
  examples: GrammarExample[];
}

export type CourseId = 'hsk3' | 'hsk4';

export interface Lesson {
  id: number;
  course?: CourseId;
  volume?: '4A' | '4B';
  titleCn: string;
  titlePy: string;
  titleEn: string;
  theme: string;
  vocab: VocabItem[];
  texts: LessonText[];
  grammar: GrammarPoint[];
}

export type StudyTab = 'vocab' | 'texts' | 'grammar' | 'practice';
export type VocabViewMode = 'grid' | 'flashcards';
export type PracticeSubMode = 'mcq' | 'fill' | 'builder';

export interface McqOption {
  value: string;
  label: string;
}

export interface McqQuestion {
  promptWord: string;
  promptPy: string;
  customPrompt?: string;
  speakText?: string;
  exampleHint: string;
  correctWord: string;
  options: McqOption[];
  explanation: string;
}

export interface FillQuestion {
  sentence: string;
  pinyin: string;
  english: string;
  answer: string;
  wordPy: string;
  wordEn: string;
}

export interface BuilderTile {
  id: number;
  text: string;
}

export interface BuilderQuestion {
  targetClean: string;
  fullSentence: string;
  py: string;
  en: string;
  tiles: BuilderTile[];
}

export interface PracticeSet {
  mcq: McqQuestion[];
  fill: {
    wordBank: string[];
    questions: FillQuestion[];
  };
  builder: BuilderQuestion[];
}

export interface StudyProgress {
  masteredWords: Record<string, boolean>;
  starredWords: Record<string, boolean>;
  quizScores: Record<number, number>;
}

export type ToastTone = 'slate' | 'emerald' | 'crimson' | 'amber';

export interface ToastItem {
  id: string;
  message: string;
  tone: ToastTone;
}

export type LocaleCode =
  | 'en'
  | 'zh'
  | 'km'
  | 'vi'
  | 'ru'
  | 'ko'
  | 'lo'
  | 'ar-DZ'
  | 'en-NG'
  | 'ha-NG'
  | 'ur-PK'
  | 'fr-TD';

export type LocaleSource = 'auto' | 'manual';

export interface LocaleConfig {
  code: LocaleCode;
  nativeName: string;
  regionLabel: string;
  countryCode: string;
  dir: 'ltr' | 'rtl';
  bcp47Matches: string[];
}

export interface LessonGrammarTranslation {
  title: string;
  pattern?: string;
  explanation: string;
  examples: string[];
}

export interface LessonTextTranslation {
  title: string;
  context?: string;
  lines: string[];
}

export interface LessonTranslationEntry {
  vocab: [string, string][];
  texts: LessonTextTranslation[];
  grammar: LessonGrammarTranslation[];
}

export type LocaleLessonPack = Record<number, LessonTranslationEntry>;

export type AppView = 'study' | 'mock';
export type MockSectionId = 'listening' | 'reading' | 'writing';

export interface MockAudioLine {
  speaker: 'female' | 'male';
  label: string;
  cn: string;
  py: string;
}

export interface MockAudioScript {
  mode: 'single' | 'dialogue';
  voice?: 'female' | 'male';
  style?: string;
  lines: MockAudioLine[];
}

export interface MockOption {
  id: 'A' | 'B' | 'C' | 'D';
  cn: string;
  py: string;
}

export interface MockListeningQuestion {
  id: string;
  section: 'listening';
  part: 1 | 2 | 3;
  audio: MockAudioScript;
  promptCn: string;
  promptPy: string;
  options?: MockOption[];
  correctAnswer: string;
  explanationByLocale: Record<LocaleCode, string>;
}

export interface MockReadingQuestion {
  id: string;
  section: 'reading';
  part: 1 | 2 | 3;
  passageCn?: string;
  passagePy?: string;
  promptCn: string;
  promptPy: string;
  options: MockOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanationByLocale: Record<LocaleCode, string>;
}

export interface MockWritingQuestion {
  id: string;
  section: 'writing';
  part: 1 | 2;
  tiles?: string[];
  sentenceBefore?: string;
  sentenceAfter?: string;
  targetPinyin?: string;
  helperChars?: string[];
  correctAnswer: string;
  fullSentenceCn: string;
  fullSentencePy: string;
  explanationByLocale: Record<LocaleCode, string>;
}

export type MockQuestion =
  | MockListeningQuestion
  | MockReadingQuestion
  | MockWritingQuestion;

export type MockDifficulty = 'normal' | 'hard';

export type MockPaperId =
  | 'hsk3-full'
  | 'hsk3-hard'
  | 'hsk3-m1'
  | 'hsk3-m2'
  | 'hsk3-m3'
  | 'hsk4-normal'
  | 'hsk4-hard'
  | 'hsk4-4a'
  | 'hsk4-4b';

export interface MockPaper {
  id: MockPaperId;
  course: CourseId;
  difficulty: MockDifficulty;
  maxAudioPlays: 1 | 2;
  titleCn: string;
  lessonRange: string;
  durationMinutes: number;
  titles: Record<LocaleCode, string>;
  descriptions: Record<LocaleCode, string>;
  questions: MockQuestion[];
}

export interface MockExamBestRecord {
  bestScore: number;
  listeningScore: number;
  readingScore: number;
  writingScore: number;
  dateIso: string;
}

