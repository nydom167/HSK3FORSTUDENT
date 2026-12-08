import type { LocaleCode } from '../types/hsk';

export interface WorkbookUiCopy {
  badge: string;
  title: string;
  subtitle: string;
  overviewTab: string;
  lessonPrefix: string;
  completedBadge: string;
  pendingBadge: string;
  markCompleteBtn: string;
  markedCompleteBtn: string;
  completedCountLabel: string;
  avgScoreLabel: string;
  resetWorkbookBtn: string;
  tabClassroom: string;
  tabPractice: string;
  similarCharsTitle: string;
  similarCharsDesc: string;
  structureHintLabel: string;
  polyphonesTitle: string;
  polyphonesDesc: string;
  meaningLabel: string;
  listenExampleBtn: string;
  wordBankTitle: string;
  wordBankDesc: string;
  collocationLabel: string;
  collocationDrillTitle: string;
  collocationDrillDesc: string;
  correctFeedback: string;
  incorrectFeedbackPrefix: string;
  goToPracticeBtn: string;
  listeningTitle: string;
  listeningDesc: string;
  playTwiceBtn: string;
  showTranscriptBtn: string;
  hideTranscriptBtn: string;
  transcriptLabel: string;
  questionPrefix: string;
  readingTitle: string;
  readingDesc: string;
  readingPart1Title: string;
  readingPart2Title: string;
  readingPart3Title: string;
  selectOptionPlaceholder: string;
  optionPrefix: string;
  writingTitle: string;
  writingDesc: string;
  writingPart1Title: string;
  writingPart2Title: string;
  hanziInputPlaceholder: string;
  showAnswerBtn: string;
  keywordLabel: string;
  scenarioLabel: string;
  sentenceInputPlaceholder: string;
  showSampleBtn: string;
  hideSampleBtn: string;
  sampleLabel: string;
  grammarTipLabel: string;
  submitScoreBtn: string;
  scoreResultToast: string;
  openMockTestBtn: string;
  openTextbookLessonBtn: string;
}

const EN_COPY: WorkbookUiCopy = {
  badge: 'FLTRP · HSK 3.0 Companion Workbook',
  title: 'New HSK Course 3 Interactive Workbook',
  subtitle:
    'Complete 18-lesson workbook with Xiaoyu’s Classroom (similar characters, polyphones, word collocations) and HSK 3.0 Simulated Practice (listening, reading, Pinyin-to-Hanzi & sentence writing).',
  overviewTab: 'All 18 Lessons',
  lessonPrefix: 'Lesson',
  completedBadge: 'Completed',
  pendingBadge: 'In Progress',
  markCompleteBtn: 'Mark Completed',
  markedCompleteBtn: 'Completed',
  completedCountLabel: 'Lessons Done',
  avgScoreLabel: 'Average Score',
  resetWorkbookBtn: 'Reset Workbook Progress',
  tabClassroom: 'Xiaoyu’s Classroom',
  tabPractice: 'Simulated Practice',
  similarCharsTitle: '1. Similar-Looking Characters (形近字辨析)',
  similarCharsDesc: 'Compare radicals and structure differences; tap any character to hear Mandarin pronunciation.',
  structureHintLabel: 'Structure',
  polyphonesTitle: '2. Polyphonic Characters (多音字精讲)',
  polyphonesDesc: 'Master different pronunciations, meanings, and natural sentence examples.',
  meaningLabel: 'Meaning',
  listenExampleBtn: 'Listen',
  wordBankTitle: '3. Word Bank & Collocations (词语汇聚)',
  wordBankDesc: 'Tap any vocabulary card to hear pronunciation, then complete the collocation drill below.',
  collocationLabel: 'Collocation',
  collocationDrillTitle: 'Collocation Check',
  collocationDrillDesc: 'Choose the best word to complete each sentence.',
  correctFeedback: 'Correct!',
  incorrectFeedbackPrefix: 'Correct answer:',
  goToPracticeBtn: 'Continue to Simulated Practice',
  listeningTitle: '1. Listening Practice (听力测练)',
  listeningDesc: 'Plays twice at natural exam pace; toggle the transcript whenever you want to verify.',
  playTwiceBtn: 'Play Audio (2×)',
  showTranscriptBtn: 'Show Script',
  hideTranscriptBtn: 'Hide Script',
  transcriptLabel: 'Transcript',
  questionPrefix: 'Question',
  readingTitle: '2. Reading Practice (阅读测练)',
  readingDesc: 'Includes Sentence Matching (11–15), Word Bank Cloze (16–20), and Short Passage Comprehension.',
  readingPart1Title: 'Part I · Match Each Prompt to Its Response (11–15)',
  readingPart2Title: 'Part II · Fill in the Blanks from the Word Bank (16–20)',
  readingPart3Title: 'Part III · Reading Comprehension',
  selectOptionPlaceholder: 'Select (A–F)',
  optionPrefix: 'Option',
  writingTitle: '3. New HSK 3.0 Writing Practice (书写测练)',
  writingDesc: 'Part I: Write Hanzi from Pinyin (25–27); Part II: Build sentences from scenarios (28–30).',
  writingPart1Title: 'Part I · Pinyin to Hanzi (25–27)',
  writingPart2Title: 'Part II · Scenario Sentence Writing (28–30)',
  hanziInputPlaceholder: '汉字',
  showAnswerBtn: 'Show Answer',
  keywordLabel: 'Keyword',
  scenarioLabel: 'Scenario',
  sentenceInputPlaceholder: 'Type your sentence here using the keyword...',
  showSampleBtn: 'Show Sample & Tip',
  hideSampleBtn: 'Hide Sample',
  sampleLabel: 'Sample Sentence',
  grammarTipLabel: 'Tip',
  submitScoreBtn: 'Check & Save Lesson Score',
  scoreResultToast: 'Workbook Lesson {lesson} score: {pct}% ({correct}/{total})',
  openMockTestBtn: 'Open HSK 3.0 Mock Test',
  openTextbookLessonBtn: 'Study Textbook Lesson',
};

const ZH_COPY: WorkbookUiCopy = {
  badge: '外语教学与研究出版社 · 新HSK 3.0 配套',
  title: '新HSK教程3 学练手册',
  subtitle:
    '涵盖全书18课核心训练：每课配备「小语讲堂」（形近字、多音字、词语汇聚与搭配）与「模拟测练」（听力两遍朗读、阅读理解、看拼音写汉字及情景造句）。',
  overviewTab: '全部18课总览',
  lessonPrefix: '第',
  completedBadge: '已完成',
  pendingBadge: '待完成',
  markCompleteBtn: '标记本课完成',
  markedCompleteBtn: '已标记完成',
  completedCountLabel: '已完成课时',
  avgScoreLabel: '测练平均分',
  resetWorkbookBtn: '重置手册进度',
  tabClassroom: '小语讲堂',
  tabPractice: '模拟测练',
  similarCharsTitle: '一、形近字辨析',
  similarCharsDesc: '对比偏旁部首与结构差异，点击汉字即可收听标准普通话发音。',
  structureHintLabel: '结构提示',
  polyphonesTitle: '二、多音字精讲',
  polyphonesDesc: '掌握不同读音对应的词义与实用例句发音。',
  meaningLabel: '义项',
  listenExampleBtn: '听例句',
  wordBankTitle: '三、词语汇聚与搭配',
  wordBankDesc: '点击词汇卡片听读音，完成后完成下方词语搭配即时检测。',
  collocationLabel: '搭配',
  collocationDrillTitle: '词语搭配即时检测',
  collocationDrillDesc: '选择最恰当的词语填入横线。',
  correctFeedback: '回答正确！',
  incorrectFeedbackPrefix: '正确答案：',
  goToPracticeBtn: '进入本课「模拟测练」',
  listeningTitle: '一、听力测练',
  listeningDesc: '按HSK考试标准连续播放两遍，可随时展开核对听力原文。',
  playTwiceBtn: '播放录音（读两遍）',
  showTranscriptBtn: '查看原文',
  hideTranscriptBtn: '隐藏原文',
  transcriptLabel: '听力原文',
  questionPrefix: '问题',
  readingTitle: '二、阅读测练',
  readingDesc: '包含第一部分（句义匹配 11–15）、第二部分（选词填空 16–20）及第三部分（短文理解）。',
  readingPart1Title: '第一部分：选择与句子对应的答句（11–15题）',
  readingPart2Title: '第二部分：选词填空（16–20题）',
  readingPart3Title: '第三部分：阅读短文回答问题',
  selectOptionPlaceholder: '请选择 (A–F)',
  optionPrefix: '选项',
  writingTitle: '三、书写测练（新HSK 3.0）',
  writingDesc: '第一部分：看拼音写汉字（25–27题）；第二部分：情景关键词造句（28–30题）。',
  writingPart1Title: '第一部分：根据拼音写出正确的汉字（25–27题）',
  writingPart2Title: '第二部分：结合情景用指定词语造句（28–30题）',
  hanziInputPlaceholder: '写汉字',
  showAnswerBtn: '查看答案',
  keywordLabel: '指定词语',
  scenarioLabel: '情景描述',
  sentenceInputPlaceholder: '请在此输入你造的句子...',
  showSampleBtn: '查看参考范句与提示',
  hideSampleBtn: '隐藏范句',
  sampleLabel: '参考范句',
  grammarTipLabel: '语法提示',
  submitScoreBtn: '提交并记录本课成绩',
  scoreResultToast: '手册第 {lesson} 课测练得分：{pct}%（{correct}/{total}题）',
  openMockTestBtn: '进入全真模拟测试',
  openTextbookLessonBtn: '查看课文与生词',
};

const KM_COPY: WorkbookUiCopy = {
  badge: 'សៀវភៅលំហាត់ផ្លូវការ · 新HSK教程3 学练手册',
  title: 'សៀវភៅលំហាត់អនុវត្ត HSK កម្រិត ៣',
  subtitle:
    'គ្របដណ្តប់ទាំង ១៨ មេរៀន៖ ផ្នែក «ថ្នាក់រៀនតូច» (អក្សរស្រដៀងគ្នា អក្សរសូរច្រើន ឃ្លាភ្ជាប់ពាក្យ) និង «លំហាត់សាកល្បង» (ស្តាប់ ២ ដង អាន សរសេរអក្សរចិនពីភីងអ៊ីង និងតែងប្រយោគ)។',
  overviewTab: 'មេរៀនទាំង ១៨',
  lessonPrefix: 'មេរៀន',
  completedBadge: 'រួចរាល់',
  pendingBadge: 'កំពុងរៀន',
  markCompleteBtn: 'សម្គាល់ថារួចរាល់',
  markedCompleteBtn: 'បានបញ្ចប់ហើយ',
  completedCountLabel: 'មេរៀនបានបញ្ចប់',
  avgScoreLabel: 'ពិន្ទុមធ្យម',
  resetWorkbookBtn: 'កំណត់សៀវភៅលំហាត់ឡើងវិញ',
  tabClassroom: 'ថ្នាក់រៀនតូច (小语讲堂)',
  tabPractice: 'លំហាត់សាកល្បង (模拟测练)',
  similarCharsTitle: '១. ការបែងចែកអក្សរចិនរូបរាងស្រដៀងគ្នា (形近字)',
  similarCharsDesc: 'ប្រៀបធៀបឫសអក្សរ និងទម្រង់ខុសគ្នា ហើយចុចលើអក្សរដើម្បីស្តាប់សំឡេង។',
  structureHintLabel: 'ទម្រង់អក្សរ',
  polyphonesTitle: '២. អក្សរមានសូរច្រើន (多音字)',
  polyphonesDesc: 'សិក្សាការអានខុសគ្នា អត្ថន័យ និងប្រយោគឧទាហរណ៍។',
  meaningLabel: 'អត្ថន័យ',
  listenExampleBtn: 'ស្តាប់ប្រយោគ',
  wordBankTitle: '៣. ឃ្លាភ្ជាប់ពាក្យសំខាន់ៗ (词语汇聚)',
  wordBankDesc: 'ចុចលើកាតពាក្យដើម្បីស្តាប់សំឡេង រួចធ្វើលំហាត់បំពេញពាក្យខាងក្រោម។',
  collocationLabel: 'ការប្រើជាមួយ',
  collocationDrillTitle: 'លំហាត់ជ្រើសរើសពាក្យបំពេញប្រយោគ',
  collocationDrillDesc: 'ជ្រើសរើសពាក្យត្រឹមត្រូវបំផុតដើម្បីបំពេញចន្លោះ។',
  correctFeedback: 'ត្រឹមត្រូវ!',
  incorrectFeedbackPrefix: 'ចម្លើយត្រឹមត្រូវគឺ៖',
  goToPracticeBtn: 'បន្តទៅលំហាត់សាកល្បង',
  listeningTitle: '១. លំហាត់ស្តាប់ (听力测练)',
  listeningDesc: 'ចាក់សំឡេង ២ ដងតាមស្តង់ដារប្រឡង HSK ហើយអាចបើកមើលអត្ថបទសន្ទនាបាន។',
  playTwiceBtn: 'ស្តាប់សំឡេង (២ ដង)',
  showTranscriptBtn: 'មើលអត្ថបទ',
  hideTranscriptBtn: 'លាក់អត្ថបទ',
  transcriptLabel: 'អត្ថបទសន្ទនា',
  questionPrefix: 'សំណួរ',
  readingTitle: '២. លំហាត់អាន (阅读测练)',
  readingDesc: 'រួមមាន ផ្គូផ្គងប្រយោគ (11–15) បំពេញពាក្យ (16–20) និងអានអត្ថបទខ្លី។',
  readingPart1Title: 'ផ្នែកទី ១ · ជ្រើសរើសចម្លើយត្រូវនឹងប្រយោគ (11–15)',
  readingPart2Title: 'ផ្នែកទី ២ · ជ្រើសរើសពាក្យបំពេញចន្លោះ (16–20)',
  readingPart3Title: 'ផ្នែកទី ៣ · អានអត្ថបទខ្លីឆ្លើយសំណួរ',
  selectOptionPlaceholder: 'ជ្រើសរើស (A–F)',
  optionPrefix: 'ជម្រើស',
  writingTitle: '៣. លំហាត់សរសេរ HSK 3.0 (书写测练)',
  writingDesc: 'ផ្នែកទី ១៖ សរសេរអក្សរចិនពីភីងអ៊ីង (25–27) · ផ្នែកទី ២៖ តែងប្រយោគតាមស្ថានភាព (28–30)។',
  writingPart1Title: 'ផ្នែកទី ១ · មើលភីងអ៊ីងសរសេរអក្សរចិន (25–27)',
  writingPart2Title: 'ផ្នែកទី ២ · តែងប្រយោគតាមស្ថានភាព (28–30)',
  hanziInputPlaceholder: 'អក្សរ',
  showAnswerBtn: 'មើលចម្លើយ',
  keywordLabel: 'ពាក្យគន្លឹះ',
  scenarioLabel: 'ស្ថានភាព',
  sentenceInputPlaceholder: 'សរសេរប្រយោគរបស់អ្នកនៅទីនេះ...',
  showSampleBtn: 'មើលប្រយោគគំរូ និងគន្លឹះ',
  hideSampleBtn: 'លាក់គំរូ',
  sampleLabel: 'ប្រយោគគំរូ',
  grammarTipLabel: 'គន្លឹះវេយ្យាករណ៍',
  submitScoreBtn: 'បញ្ជូន និងរក្សាទុកពិន្ទុ',
  scoreResultToast: 'ពិន្ទុសៀវភៅលំហាត់មេរៀន {lesson}៖ {pct}% ({correct}/{total})',
  openMockTestBtn: 'ទៅប្រឡងសាកល្បង HSK 3.0',
  openTextbookLessonBtn: 'រៀនមេរៀនក្នុងសៀវភៅពុម្ព',
};

export const WORKBOOK_UI_BY_LOCALE: Record<LocaleCode, WorkbookUiCopy> = {
  en: EN_COPY,
  'en-NG': EN_COPY,
  zh: ZH_COPY,
  km: KM_COPY,
  vi: {
    ...EN_COPY,
    badge: 'FLTRP · Sách bài tập HSK 3.0',
    title: 'Sách Bài Tập Tương Tác HSK 3 (18 Bài)',
    overviewTab: 'Tất cả 18 bài',
    tabClassroom: 'Giảng đường Tiểu Ngữ',
    tabPractice: 'Luyện tập tổng hợp',
    submitScoreBtn: 'Nộp & Lưu điểm bài học',
  },
  ru: {
    ...EN_COPY,
    badge: 'FLTRP · Рабочая тетрадь HSK 3.0',
    title: 'Интерактивная рабочая тетрадь HSK 3 (18 уроков)',
    overviewTab: 'Все 18 уроков',
    tabClassroom: 'Класс Сяоюй',
    tabPractice: 'Практикум',
    submitScoreBtn: 'Проверить и сохранить результат',
  },
  ko: {
    ...EN_COPY,
    badge: 'FLTRP · 신HSK 3.0 워크북',
    title: '신HSK 튜토리얼 3 워크북 (18과)',
    overviewTab: '전체 18과',
    tabClassroom: '샤오위 강의실',
    tabPractice: '실전 모의 연습',
    submitScoreBtn: '점수 채점 및 저장',
  },
  lo: {
    ...EN_COPY,
    badge: 'FLTRP · ປຶ້ມຝຶກຫັດ HSK 3.0',
    title: 'ປຶ້ມຝຶກຫັດ HSK 3 ຄົບ 18 ບົດ',
    overviewTab: 'ທັງໝົດ 18 ບົດ',
    tabClassroom: 'ຫ້ອງຮຽນນ້ອຍ',
    tabPractice: 'ຝຶກຫັດຈຳລອງ',
    submitScoreBtn: 'ກວດ ແລະ ບັນທຶກຄະແນນ',
  },
  'ar-DZ': {
    ...EN_COPY,
    badge: 'FLTRP · دفتر تمارين HSK 3.0',
    title: 'دفتر التمارين التفاعلي HSK 3 (18 درساً)',
    overviewTab: 'جميع الدروس (18)',
    tabClassroom: 'فصل شياويو',
    tabPractice: 'تدريبات محاكاة',
    submitScoreBtn: 'تصحيح وحفظ النتيجة',
  },
  'ha-NG': EN_COPY,
  'ur-PK': EN_COPY,
  'fr-TD': {
    ...EN_COPY,
    badge: 'FLTRP · Cahier d’exercices HSK 3.0',
    title: 'Cahier Interactif Nouveau HSK 3 (18 Leçons)',
    overviewTab: 'Les 18 leçons',
    tabClassroom: 'Classe de Xiaoyu',
    tabPractice: 'Pratique guidée',
    submitScoreBtn: 'Valider et enregistrer le score',
  },
};
