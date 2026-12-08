import type { LocaleCode } from '../types/hsk';

export interface PreTestUiCopy {
  badge: string;
  title: string;
  subtitle: string;
  goToMockBtn: string;
  backToStudyBtn: string;
  tabVocab: string;
  tabGrammar: string;
  tabLessons: string;
  searchPlaceholder: string;
  filterAllWords: string;
  filterUnmastered: string;
  filterStarred: string;
  rapidRecallLabel: string;
  rapidRecallOn: string;
  rapidRecallOff: string;
  lessonsLabel: string;
  wordsLabel: string;
  grammarLabel: string;
  masteredLabel: string;
  openLessonBtn: string;
  jumpGrammarBtn: string;
  emptyVocab: string;
  emptyGrammar: string;
  moduleAll: string;
  module1: string;
  module2: string;
  module3: string;
  revealHint: string;
}

export interface FastTrackPlan {
  id: '7d' | '14d' | '30d';
  label: string;
  dailyTarget: string;
  outcome: string;
  steps: string[];
}

export interface FastTrackTipCard {
  title: string;
  summary: string;
  actionTip: string;
}

export interface FastTrackUiCopy {
  badge: string;
  title: string;
  subtitle: string;
  tabSprint: string;
  tabSpeak: string;
  tabWrite: string;
  tabStudy: string;
  sprintTitle: string;
  sprintDesc: string;
  dailyChecklistTitle: string;
  checklistDoneLabel: string;
  resetChecklistBtn: string;
  plans: FastTrackPlan[];
  speakTitle: string;
  speakDesc: string;
  tonePairTitle: string;
  tonePairDesc: string;
  shadowingTitle: string;
  shadowingDesc: string;
  shadowStep1: string;
  shadowStep2: string;
  shadowStep3: string;
  substitutionTitle: string;
  substitutionDesc: string;
  speakTips: FastTrackTipCard[];
  writeTitle: string;
  writeDesc: string;
  padTitle: string;
  padDesc: string;
  padUndo: string;
  padClear: string;
  padGhostToggle: string;
  padListenBtn: string;
  strokeRulesTitle: string;
  strokeRules: string[];
  radicalsTitle: string;
  radicalsDesc: string;
  studyTitle: string;
  studyDesc: string;
  studyMethods: FastTrackTipCard[];
  ctaReviewAll: string;
  ctaStartMock: string;
}

const PRETEST_EN: PreTestUiCopy = {
  badge: 'Pre-Test Mastery Check',
  title: 'All-Lesson Review & Summary',
  subtitle: 'Scan every vocabulary word, grammar pattern, and core lesson takeaway across the full course before taking your mock exam.',
  goToMockBtn: 'Ready · Open Mock Test',
  backToStudyBtn: 'Back to Lessons',
  tabVocab: 'All Vocabulary',
  tabGrammar: 'All Grammar',
  tabLessons: 'All Lessons',
  searchPlaceholder: 'Filter Hanzi, Pinyin, or meaning...',
  filterAllWords: 'All Words',
  filterUnmastered: 'Need Review',
  filterStarred: 'Starred',
  rapidRecallLabel: 'Self-Test Mode (Hide Meanings)',
  rapidRecallOn: 'Hidden · Tap Card to Reveal',
  rapidRecallOff: 'Showing All',
  lessonsLabel: 'Lessons',
  wordsLabel: 'Words',
  grammarLabel: 'Grammar Points',
  masteredLabel: 'Mastered',
  openLessonBtn: 'Study Lesson',
  jumpGrammarBtn: 'Open Grammar',
  emptyVocab: 'No vocabulary words match this filter yet.',
  emptyGrammar: 'No grammar patterns match this filter.',
  moduleAll: 'All Lessons',
  module1: 'L1–6',
  module2: 'L7–12',
  module3: 'L13–18',
  revealHint: 'Tap to reveal meaning',
};

const PRETEST_ZH: PreTestUiCopy = {
  badge: '考前总复习与知识汇总',
  title: '全课程课文、词汇与语法总览',
  subtitle: '考前一站式梳理全部生词、高频语法点与每课核心句型，查漏补缺后再进考场更稳妥。',
  goToMockBtn: '复习完成 · 去参加模拟考',
  backToStudyBtn: '返回课程学习',
  tabVocab: '全部生词总表',
  tabGrammar: '全部语法汇总',
  tabLessons: '全部课文总览',
  searchPlaceholder: '筛选汉字、拼音或释义...',
  filterAllWords: '全部词汇',
  filterUnmastered: '未掌握',
  filterStarred: '已收藏',
  rapidRecallLabel: '考前自测（遮盖释义）',
  rapidRecallOn: '已遮盖 · 点击卡片查看',
  rapidRecallOff: '显示全部',
  lessonsLabel: '课文数',
  wordsLabel: '词汇量',
  grammarLabel: '语法点',
  masteredLabel: '已掌握',
  openLessonBtn: '进入本课',
  jumpGrammarBtn: '查看语法',
  emptyVocab: '当前筛选条件下暂无词汇。',
  emptyGrammar: '当前筛选条件下暂无语法点。',
  moduleAll: '全部课文',
  module1: '1–6课',
  module2: '7–12课',
  module3: '13–18课',
  revealHint: '点击显示拼音与释义',
};

const PRETEST_KM: PreTestUiCopy = {
  badge: 'រំលឹកមេរៀនទាំងអស់មុនប្រឡង',
  title: 'សង្ខេបមេរៀន ពាក្យ និងវេយ្យាករណ៍ទាំងអស់',
  subtitle: 'ត្រួតពិនិត្យពាក្យគន្លឹះ វេយ្យាករណ៍ និងខ្លឹមសារមេរៀនទាំងអស់ឡើងវិញឲ្យស្ទាត់ មុនពេលចូលប្រឡងសាកល្បង។',
  goToMockBtn: 'រួចរាល់ · ទៅប្រឡងសាកល្បង',
  backToStudyBtn: 'ត្រឡប់ទៅមេរៀន',
  tabVocab: 'សង្ខេបពាក្យទាំងអស់',
  tabGrammar: 'សង្ខេបវេយ្យាករណ៍',
  tabLessons: 'មេរៀនទាំងអស់',
  searchPlaceholder: 'ស្វែងរកអក្សរចិន ភីងអ៊ីង ឬអត្ថន័យ...',
  filterAllWords: 'ពាក្យទាំងអស់',
  filterUnmastered: 'ត្រូវរំលឹកបន្ថែម',
  filterStarred: 'បានដាក់ផ្កាយ',
  rapidRecallLabel: 'សាកល្បងចងចាំ (លាក់អត្ថន័យ)',
  rapidRecallOn: 'កំពុងលាក់ · ចុចដើម្បីមើល',
  rapidRecallOff: 'បង្ហាញទាំងអស់',
  lessonsLabel: 'មេរៀន',
  wordsLabel: 'ពាក្យសរុប',
  grammarLabel: 'ចំណុចវេយ្យាករណ៍',
  masteredLabel: 'ចេះច្បាស់',
  openLessonBtn: 'ចូលរៀនមេរៀននេះ',
  jumpGrammarBtn: 'មើលវេយ្យាករណ៍',
  emptyVocab: 'មិនមានពាក្យត្រូវនឹងការស្វែងរកនេះទេ។',
  emptyGrammar: 'មិនមានវេយ្យាករណ៍ត្រូវនឹងការស្វែងរកនេះទេ។',
  moduleAll: 'មេរៀនទាំងអស់',
  module1: 'មេរៀន ១–៦',
  module2: 'មេរៀន ៧–១២',
  module3: 'មេរៀន ១៣–១៨',
  revealHint: 'ចុចដើម្បីបង្ហាញភីងអ៊ីង និងអត្ថន័យ',
};

const PRETEST_VI: PreTestUiCopy = {
  badge: 'Ôn tập tổng hợp trước khi thi',
  title: 'Tổng hợp toàn bộ bài học, từ vựng & ngữ pháp',
  subtitle: 'Xem lại nhanh toàn bộ từ mới, cấu trúc ngữ pháp và trọng tâm từng bài trước khi bước vào đề thi thử.',
  goToMockBtn: 'Sẵn sàng · Vào thi thử',
  backToStudyBtn: 'Quay lại bài học',
  tabVocab: 'Tổng hợp từ vựng',
  tabGrammar: 'Tổng hợp ngữ pháp',
  tabLessons: 'Tất cả bài học',
  searchPlaceholder: 'Lọc chữ Hán, Pinyin hoặc nghĩa...',
  filterAllWords: 'Tất cả từ',
  filterUnmastered: 'Chưa thuộc',
  filterStarred: 'Đã đánh sao',
  rapidRecallLabel: 'Tự kiểm tra (Ẩn nghĩa)',
  rapidRecallOn: 'Đang ẩn · Chạm để xem',
  rapidRecallOff: 'Đang hiện đủ',
  lessonsLabel: 'Bài học',
  wordsLabel: 'Từ vựng',
  grammarLabel: 'Ngữ pháp',
  masteredLabel: 'Đã thuộc',
  openLessonBtn: 'Học bài này',
  jumpGrammarBtn: 'Mở ngữ pháp',
  emptyVocab: 'Không có từ nào phù hợp bộ lọc.',
  emptyGrammar: 'Không có mẫu ngữ pháp phù hợp.',
  moduleAll: 'Tất cả bài',
  module1: 'Bài 1–6',
  module2: 'Bài 7–12',
  module3: 'Bài 13–18',
  revealHint: 'Chạm để hiện Pinyin & nghĩa',
};

const PRETEST_RU: PreTestUiCopy = {
  badge: 'Предэкзаменационное повторение',
  title: 'Сводный обзор всех уроков, слов и грамматики',
  subtitle: 'Быстро повторите всю лексику, грамматические конструкции и ключевые фразы курса перед пробным экзаменом.',
  goToMockBtn: 'Готово · К пробному тесту',
  backToStudyBtn: 'К урокам',
  tabVocab: 'Вся лексика',
  tabGrammar: 'Вся грамматика',
  tabLessons: 'Все уроки',
  searchPlaceholder: 'Фильтр: иероглифы, пиньинь, перевод...',
  filterAllWords: 'Все слова',
  filterUnmastered: 'Повторить',
  filterStarred: 'Избранное',
  rapidRecallLabel: 'Самопроверка (скрыть перевод)',
  rapidRecallOn: 'Скрыто · Нажмите на карточку',
  rapidRecallOff: 'Показано всё',
  lessonsLabel: 'Уроков',
  wordsLabel: 'Слов',
  grammarLabel: 'Грамматики',
  masteredLabel: 'Изучено',
  openLessonBtn: 'Открыть урок',
  jumpGrammarBtn: 'К грамматике',
  emptyVocab: 'Нет слов по этому фильтру.',
  emptyGrammar: 'Нет правил по этому фильтру.',
  moduleAll: 'Все уроки',
  module1: 'Уроки 1–6',
  module2: 'Уроки 7–12',
  module3: 'Уроки 13–18',
  revealHint: 'Нажмите, чтобы открыть перевод',
};

const PRETEST_KO: PreTestUiCopy = {
  badge: '시험 전 총정리 복습',
  title: '전 과목 어휘·문법·본문 요약 노트',
  subtitle: '모의고사를 치르기 전에 전체 단원 핵심 단어, 문법 공식, 본문 요점을 한눈에 복습하세요.',
  goToMockBtn: '준비 완료 · 모의고사 풀기',
  backToStudyBtn: '단원 학습으로 돌아가기',
  tabVocab: '전체 어휘 총정리',
  tabGrammar: '전체 문법 총정리',
  tabLessons: '전체 단원 목록',
  searchPlaceholder: '한자, 병음, 뜻 검색...',
  filterAllWords: '전체 단어',
  filterUnmastered: '복습 필요',
  filterStarred: '즐겨찾기',
  rapidRecallLabel: '암기 테스트 (뜻 가리기)',
  rapidRecallOn: '가림 · 카드 클릭 시 확인',
  rapidRecallOff: '모두 표시',
  lessonsLabel: '단원',
  wordsLabel: '단어',
  grammarLabel: '문법',
  masteredLabel: '암기 완료',
  openLessonBtn: '단원 학습',
  jumpGrammarBtn: '문법 보기',
  emptyVocab: '조건에 맞는 단어가 없습니다.',
  emptyGrammar: '조건에 맞는 문법이 없습니다.',
  moduleAll: '전체 단원',
  module1: '1~6과',
  module2: '7~12과',
  module3: '13~18과',
  revealHint: '눌러서 병음과 뜻 확인',
};

const PRETEST_LO: PreTestUiCopy = {
  badge: 'ທົບທວນກ່ອນສອບເສັງ',
  title: 'ສະຫຼຸບບົດຮຽນ ຄຳສັບ ແລະ ໄວຍາກອນທັງໝົດ',
  subtitle: 'ທົບທວນຄຳສັບ, ໂຄງສ້າງໄວຍາກອນ ແລະ ປະໂຫຍກສຳຄັນທຸກບົດກ່ອນເລີ່ມສອບເສັງຈຳລອງ.',
  goToMockBtn: 'ພ້ອມແລ້ວ · ໄປສອບເສັງຈຳລອງ',
  backToStudyBtn: 'ກັບໄປບົດຮຽນ',
  tabVocab: 'ຄຳສັບທັງໝົດ',
  tabGrammar: 'ໄວຍາກອນທັງໝົດ',
  tabLessons: 'ບົດຮຽນທັງໝົດ',
  searchPlaceholder: 'ຄົ້ນຫາຕົວອັກສອນຈີນ, ພິນອິນ ຫຼື ຄວາມໝາຍ...',
  filterAllWords: 'ທຸກຄຳສັບ',
  filterUnmastered: 'ຕ້ອງທົບທວນ',
  filterStarred: 'ຕິດດາວໄວ້',
  rapidRecallLabel: 'ທົດສອບຄວາມຈຳ (ເຊື່ອງຄວາມໝາຍ)',
  rapidRecallOn: 'ເຊື່ອງໄວ້ · ກົດເພື່ອເບິ່ງ',
  rapidRecallOff: 'ສະແດງທັງໝົດ',
  lessonsLabel: 'ບົດຮຽນ',
  wordsLabel: 'ຄຳສັບ',
  grammarLabel: 'ໄວຍາກອນ',
  masteredLabel: 'ຈື່ໄດ້ແລ້ວ',
  openLessonBtn: 'ຮຽນບົດນີ້',
  jumpGrammarBtn: 'ເປີດໄວຍາກອນ',
  emptyVocab: 'ບໍ່ພົບຄຳສັບທີ່ຕົງກັບຕົວກອງ.',
  emptyGrammar: 'ບໍ່ພົບໄວຍາກອນທີ່ຕົງກັບຕົວກອງ.',
  moduleAll: 'ທຸກບົດຮຽນ',
  module1: 'ບົດ 1–6',
  module2: 'ບົດ 7–12',
  module3: 'ບົດ 13–18',
  revealHint: 'ກົດເພື່ອເບິ່ງຄວາມໝາຍ',
};

const PRETEST_AR: PreTestUiCopy = {
  badge: 'مراجعة شاملة قبل الاختبار',
  title: 'ملخص جميع الدروس والمفردات والقواعد',
  subtitle: 'راجع كل الكلمات والتراكيب النحوية ونقاط الدروس الأساسية في مكان واحد قبل بدء الاختبار التجريبي.',
  goToMockBtn: 'جاهز · الانتقال للاختبار',
  backToStudyBtn: 'العودة للدروس',
  tabVocab: 'ملخص المفردات',
  tabGrammar: 'ملخص القواعد',
  tabLessons: 'جميع الدروس',
  searchPlaceholder: 'تصفية حسب الرمز أو البينيين أو المعنى...',
  filterAllWords: 'كل الكلمات',
  filterUnmastered: 'تحتاج مراجعة',
  filterStarred: 'المفضلة',
  rapidRecallLabel: 'وضع الاختبار الذاتي (إخفاء المعاني)',
  rapidRecallOn: 'مخفي · اضغط للكشف',
  rapidRecallOff: 'إظهار الكل',
  lessonsLabel: 'الدروس',
  wordsLabel: 'الكلمات',
  grammarLabel: 'القواعد',
  masteredLabel: 'متقن',
  openLessonBtn: 'دراسة الدرس',
  jumpGrammarBtn: 'عرض القواعد',
  emptyVocab: 'لا توجد كلمات مطابقة لهذا الفلتر.',
  emptyGrammar: 'لا توجد قواعد مطابقة لهذا الفلتر.',
  moduleAll: 'جميع الدروس',
  module1: '1–6',
  module2: '7–12',
  module3: '13–18',
  revealHint: 'اضغط لإظهار البينيين والمعنى',
};

const PRETEST_HA: PreTestUiCopy = {
  badge: 'Bitar Gabaɗaya Kafin Jarabawa',
  title: 'Taƙaitaccen Dukkan Darussa, Kalmomi da Nahawu',
  subtitle: 'Yi bitar dukkan kalmomi, ƙa’idojin nahawu, da muhimman jimloli kafin ka fara jarabawar gwaji.',
  goToMockBtn: 'Na Shirya · Fara Gwajin HSK',
  backToStudyBtn: 'Koma Darussa',
  tabVocab: 'Dukkan Kalmomi',
  tabGrammar: 'Dukkan Nahawu',
  tabLessons: 'Dukkan Darussa',
  searchPlaceholder: 'Tace Hanzi, Pinyin ko ma’ana...',
  filterAllWords: 'Dukkan Kalmomi',
  filterUnmastered: 'Masu Buƙatar Bita',
  filterStarred: 'Masu Tauraro',
  rapidRecallLabel: 'Gwajin Kai (Ɓoye Ma’ana)',
  rapidRecallOn: 'An ɓoye · Danna don gani',
  rapidRecallOff: 'Ana nuna duka',
  lessonsLabel: 'Darussa',
  wordsLabel: 'Kalmomi',
  grammarLabel: 'Nahawu',
  masteredLabel: 'An Koya',
  openLessonBtn: 'Koyi Darasi',
  jumpGrammarBtn: 'Buɗe Nahawu',
  emptyVocab: 'Babu kalmomin da suka dace da wannan tacewa.',
  emptyGrammar: 'Babu ƙa’idojin nahawu da suka dace.',
  moduleAll: 'Dukkan Darussa',
  module1: '1–6',
  module2: '7–12',
  module3: '13–18',
  revealHint: 'Danna don ganin Pinyin da ma’ana',
};

const PRETEST_UR: PreTestUiCopy = {
  badge: 'امتحان سے قبل مکمل دہرائی',
  title: 'تمام اسباق، الفاظ اور گرامر کا خلاصہ',
  subtitle: 'ماک ٹیسٹ شروع کرنے سے پہلے تمام اسباق کے اہم الفاظ، گرامر کے اصول اور بنیادی جملوں کا ایک ساتھ جائزہ لیں۔',
  goToMockBtn: 'تیار ہوں · ماک ٹیسٹ شروع کریں',
  backToStudyBtn: 'اسباق پر واپس جائیں',
  tabVocab: 'تمام الفاظ کا خلاصہ',
  tabGrammar: 'تمام گرامر کا خلاصہ',
  tabLessons: 'تمام اسباق',
  searchPlaceholder: 'چینی حروف، پینئن یا معنی تلاش کریں...',
  filterAllWords: 'تمام الفاظ',
  filterUnmastered: 'دہرائی درکار',
  filterStarred: 'پسندیدہ',
  rapidRecallLabel: 'خود آزمائش (معنی چھپائیں)',
  rapidRecallOn: 'پوشیدہ · دیکھنے کے لیے دبائیں',
  rapidRecallOff: 'سب دکھایا جا رہا ہے',
  lessonsLabel: 'اسباق',
  wordsLabel: 'الفاظ',
  grammarLabel: 'گرامر',
  masteredLabel: 'یاد شدہ',
  openLessonBtn: 'سبق پڑھیں',
  jumpGrammarBtn: 'گرامر کھولیں',
  emptyVocab: 'اس فلٹر سے کوئی لفظ نہیں ملا۔',
  emptyGrammar: 'کوئی گرامر اصول نہیں ملا۔',
  moduleAll: 'تمام اسباق',
  module1: 'اسباق 1–6',
  module2: 'اسباق 7–12',
  module3: 'اسباق 13–18',
  revealHint: 'پینئن اور معنی دیکھنے کے لیے دبائیں',
};

const PRETEST_FR: PreTestUiCopy = {
  badge: 'Révision Complète Avant Examen',
  title: 'Résumé de Toutes les Leçons, Mots & Grammaire',
  subtitle: 'Passez en revue tout le vocabulaire, les structures grammaticales et les leçons clés avant de lancer votre examen blanc.',
  goToMockBtn: 'Prêt · Lancer l’Examen Blanc',
  backToStudyBtn: 'Retour aux Leçons',
  tabVocab: 'Tout le Vocabulaire',
  tabGrammar: 'Toute la Grammaire',
  tabLessons: 'Toutes les Leçons',
  searchPlaceholder: 'Filtrer sinogrammes, Pinyin ou sens...',
  filterAllWords: 'Tous les mots',
  filterUnmastered: 'À réviser',
  filterStarred: 'Favoris',
  rapidRecallLabel: 'Auto-test (Masquer les sens)',
  rapidRecallOn: 'Masqué · Appuyez pour révéler',
  rapidRecallOff: 'Tout affiché',
  lessonsLabel: 'Leçons',
  wordsLabel: 'Mots',
  grammarLabel: 'Grammaire',
  masteredLabel: 'Maîtrisés',
  openLessonBtn: 'Étudier',
  jumpGrammarBtn: 'Voir Grammaire',
  emptyVocab: 'Aucun mot ne correspond à ce filtre.',
  emptyGrammar: 'Aucune règle ne correspond à ce filtre.',
  moduleAll: 'Toutes',
  module1: 'L1–6',
  module2: 'L7–12',
  module3: 'L13–18',
  revealHint: 'Appuyez pour afficher Pinyin et sens',
};

export const PRETEST_UI_BY_LOCALE: Record<LocaleCode, PreTestUiCopy> = {
  en: PRETEST_EN,
  'en-NG': PRETEST_EN,
  zh: PRETEST_ZH,
  km: PRETEST_KM,
  vi: PRETEST_VI,
  ru: PRETEST_RU,
  ko: PRETEST_KO,
  lo: PRETEST_LO,
  'ar-DZ': PRETEST_AR,
  'ha-NG': PRETEST_HA,
  'ur-PK': PRETEST_UR,
  'fr-TD': PRETEST_FR,
};

const FASTTRACK_EN: FastTrackUiCopy = {
  badge: 'Fast-Track Fluency Coach',
  title: 'How to Study, Write & Speak Fast — In Weeks, Not Months',
  subtitle: 'Proven daily system to memorize characters faster, speak naturally without translating word-by-word, and pass HSK 3 & 4 quickly.',
  tabSprint: 'Fast Sprint Plan',
  tabSpeak: 'Speak Fluently',
  tabWrite: 'Write Hanzi Fast',
  tabStudy: 'Smart Study Hacks',
  sprintTitle: 'Choose Your Fast-Track Pace',
  sprintDesc: 'Consistency beats long irregular sessions. Pick a target sprint and check off today’s 4 high-impact habits.',
  dailyChecklistTitle: 'Today’s Fast-Mastery Routine',
  checklistDoneLabel: 'Completed today',
  resetChecklistBtn: 'Reset Checkboxes',
  plans: [
    {
      id: '7d',
      label: '7-Day Blitz (50 min/day)',
      dailyTarget: '3 lessons/day · Rapid recall',
      outcome: 'Best right before an exam: lock down all core structures and listening speed in 1 week.',
      steps: [
        '15 min: Shadow 6 audio sentences at 0.9x → 1.0x without looking at Pinyin.',
        '15 min: Drill 30 Unmastered words in Pre-Test Summary with Meanings Hidden.',
        '10 min: Trace & write 8 target Hanzi radicals in Tianzige grid below.',
        '10 min: Solve 10 Practice questions + 1 Hard listening check.',
      ],
    },
    {
      id: '14d',
      label: '14-Day Fluency Push (35 min/day)',
      dailyTarget: '1–2 lessons/day · Speaking focus',
      outcome: 'Build automatic speaking reflexes and finish an entire HSK course in 2 weeks.',
      steps: [
        '10 min: Repeat 4 tone pairs + substitute new words into 3 grammar frames aloud.',
        '10 min: Review 20 words in context sentences rather than isolated single words.',
        '10 min: Hand-write 5 core words by radical groups (氵, 讠, 心, 扌).',
        '5 min: Quiz yesterday’s starred words using flashcards before sleeping.',
      ],
    },
    {
      id: '30d',
      label: '30-Day Solid Mastery (20 min/day)',
      dailyTarget: '1 lesson every 1.5 days · Long-term memory',
      outcome: 'Steady, zero-burnout routine covering HSK 3 + HSK 4 vocabulary and writing in 1 month.',
      steps: [
        '7 min: Listen to today’s dialogue twice — first eyes closed, second shadowing aloud.',
        '6 min: Master 10–12 new words using radical logic + example phrases.',
        '4 min: Practice 4 Hanzi on the writing pad to lock stroke direction.',
        '3 min: Complete 5 rapid quiz items to trigger active recall.',
      ],
    },
  ],
  speakTitle: 'Speak Chinese Naturally Without Hesitation',
  speakDesc: 'Stop building sentences word-by-word in your head. Train tone muscle memory and swap words inside fixed Chinese patterns.',
  tonePairTitle: '1. Tone-Pair Muscle Memory (Tap & Repeat Out Loud)',
  tonePairDesc: 'Native clarity comes from tone transitions, not single syllables. Tap each pair, listen, and copy the melody right away.',
  shadowingTitle: '2. 3-Step Live Shadowing Drill (Real Course Sentences)',
  shadowingDesc: 'Pick any sentence from your active course. Speak right on top of the voice to train rhythm and mouth speed.',
  shadowStep1: '1. Listen Slow (0.75x)',
  shadowStep2: '2. Shadow Together (0.9x)',
  shadowStep3: '3. Speak Solo (1.0x)',
  substitutionTitle: '3. Speak 10× More Sentences With Pattern Frames',
  substitutionDesc: 'Memorize one skeleton frame and swap the middle word to speak fluently in real conversations.',
  speakTips: [
    {
      title: 'Speak in 3-Word Chunks',
      summary: 'Say “越来越好 / 差不多 / 没关系” as one connected rhythm instead of pausing between characters.',
      actionTip: 'Whenever you learn a new word, repeat its full phrase 3 times out loud.',
    },
    {
      title: 'Echo Immediately (No Translating)',
      summary: 'Waiting to translate every word into your native language cuts speed in half.',
      actionTip: 'Keep Pinyin hidden on your 2nd listen so your ear connects directly to meaning.',
    },
  ],
  writeTitle: 'Write & Remember Hanzi 3× Faster',
  writeDesc: 'Never copy a character 50 times blindly. Learn 6 stroke-order rules + radical building blocks and practice directly on the grid.',
  padTitle: 'Interactive Tianzige (田字格) Writing Pad',
  padDesc: 'Pick a high-frequency character, listen to it, and trace or draw smoothly with your finger or mouse.',
  padUndo: 'Undo Stroke',
  padClear: 'Clear Grid',
  padGhostToggle: 'Guide',
  padListenBtn: 'Listen',
  strokeRulesTitle: '6 Golden Stroke-Order Rules',
  strokeRules: [
    'Top to bottom (从上到下): e.g., 三, 京, 思',
    'Left to right (从左到右): e.g., 说, 好, 地',
    'Horizontal before vertical (先横后竖): e.g., 十, 土, 王',
    'Center before left/right wings (先中间后两边): e.g., 小, 水, 办',
    'Outside frame before inside (先外后内): e.g., 月, 同, 问',
    'Fill inside first, then close bottom (先里头后封口): e.g., 国, 回, 园',
  ],
  radicalsTitle: 'Top 8 Radical Shortcuts (Decode Meanings Instantly)',
  radicalsDesc: 'Most HSK 3 & 4 characters pair a meaning radical on the left with a sound hint on the right.',
  studyTitle: 'Fast-Learning Method: Learn in Weeks, Not Months',
  studyDesc: 'Why some students finish HSK 3 & 4 in weeks instead of a year comes down to Active Recall + Spaced Timing.',
  studyMethods: [
    {
      title: '1-3-7 Spaced Repetition Rule',
      summary: 'Review new words after 1 day, 3 days, and 7 days — right before your brain forgets them.',
      actionTip: 'Star (★) tricky words and clear only Starred items every morning in Pre-Test Review.',
    },
    {
      title: 'Always Learn Inside a Sentence',
      summary: 'Single isolated words vanish quickly; sentences teach grammar, tone flow, and usage together.',
      actionTip: 'Use the All-Grammar Summary to spot patterns like 把, 被, 虽然…但是, and 越来越.',
    },
    {
      title: 'Test Early, Don’t Wait Until “Perfect”',
      summary: 'Taking a short quiz immediately doubles retention compared to re-reading notes passively.',
      actionTip: 'Turn on Self-Test Mode (Hide Meanings) in Pre-Test Review, then challenge Hard Mode.',
    },
  ],
  ctaReviewAll: 'Open Pre-Test All-Lesson Summary',
  ctaStartMock: 'Launch Mock Exam Now',
};

const FASTTRACK_KM: FastTrackUiCopy = {
  badge: 'ជំនួយការរៀនភាសាចិនឆាប់ចេះ',
  title: 'របៀបរៀន របៀបសរសេរ និងរបៀបចេះនិយាយឲ្យលឿន ឆាប់ចេះ មិនយូខែ',
  subtitle: 'វិធីសាស្ត្ររៀនប្រចាំថ្ងៃដែលជួយឲ្យអ្នកចាំអក្សរចិនលឿន និយាយច្បាស់ដូចម្ចាស់ភាសា និងត្រៀមប្រឡង HSK 3 & HSK 4 បានឆាប់រហ័ស។',
  tabSprint: 'ផែនការរៀនលឿន',
  tabSpeak: 'របៀបចេះនិយាយ',
  tabWrite: 'របៀបរៀនសរសេរ',
  tabStudy: 'គន្លឹះរៀនឆាប់ចេះ',
  sprintTitle: 'ជ្រើសរើសល្បឿនរៀនឆាប់ចេះរបស់អ្នក',
  sprintDesc: 'រៀនតិចតែទៀងទាត់រាល់ថ្ងៃ ឈ្នះការរៀនម្តងយូរៗ! ជ្រើសផែនការខាងក្រោម ហើយគូសធីកទម្លាប់ប្រចាំថ្ងៃ។',
  dailyChecklistTitle: 'ទម្លាប់អនុវត្តប្រចាំថ្ងៃដើម្បីចេះលឿន',
  checklistDoneLabel: 'បានអនុវត្តថ្ងៃនេះ',
  resetChecklistBtn: 'កំណត់ឡើងវិញ',
  plans: [
    {
      id: '7d',
      label: 'ផែនការ ៧ ថ្ងៃរហ័ស (៥០ នាទី/ថ្ងៃ)',
      dailyTarget: '៣ មេរៀន/ថ្ងៃ · រំលឹករហ័ស',
      outcome: 'ល្អបំផុតមុនប្រឡង៖ ប្រមូលផ្តុំពាក្យ និងវេយ្យាករណ៍សំខាន់ៗឲ្យចប់ក្នុង ១ សប្តាហ៍។',
      steps: [
        '១៥ នាទី៖ ស្តាប់ និងនិយាយតាមសំឡេង AI ៦ ប្រយោគ (0.9x → 1.0x) ដោយបិទភីងអ៊ីង។',
        '១៥ នាទី៖ បើកមើលពាក្យមិនទាន់ចេះ ៣០ ពាក្យ ក្នុងផ្ទាំងសង្ខេបដោយលាក់អត្ថន័យ។',
        '១០ នាទី៖ ហាត់សរសេរអក្សរចិន ៨ តួតាមលំដាប់គំនូសលើក្រឡា 田字格។',
        '១០ នាទី៖ ធ្វើលំហាត់ ១០ សំណួរ និងសាកល្បងស្តាប់កម្រិតពិបាក។',
      ],
    },
    {
      id: '14d',
      label: 'ផែនការ ១៤ ថ្ងៃចេះនិយាយ (៣៥ នាទី/ថ្ងៃ)',
      dailyTarget: '១–២ មេរៀន/ថ្ងៃ · ផ្តោតលើការនិយាយ',
      outcome: 'ហ្វឹកហាត់មាត់ឲ្យនិយាយចេញភ្លាមៗដោយមិនបាច់គិតបកប្រែយូរ ក្នុងរយៈពេល ២ សប្តាហ៍។',
      steps: [
        '១០ នាទី៖ អានសំឡេងគូសំឡេង ៤ បែប និងដូរពាក្យក្នុងប្រយោគគំរូនិយាយឮៗ។',
        '១០ នាទី៖ រៀនពាក្យថ្មី ២០ ពាក្យជាមួយប្រយោគឧទាហរណ៍ (កុំទន្ទេញពាក្យទទេ)។',
        '១០ នាទី៖ ហាត់សរសេរពាក្យ ៥ ពាក្យតាមក្រុមឫសពាក្យ (氵, 讠, 心, 扌)។',
        '៥ នាទី៖ ត្រួតពិនិត្យពាក្យដាក់ផ្កាយ ★ ឡើងវិញមុនពេលចូលគេង។',
      ],
    },
    {
      id: '30d',
      label: 'ផែនការ ៣០ ថ្ងៃស្ទាត់ជំនាញ (២០ នាទី/ថ្ងៃ)',
      dailyTarget: '១ មេរៀនរាល់ ១–២ ថ្ងៃ · ចាំបានយូរ',
      outcome: 'រៀនស្រួល មិនតានតឹង តែចប់ HSK 3 ឬ 4 ទាំងពាក្យ និយាយ និងសរសេរក្នុង ១ ខែ។',
      steps: [
        '៧ នាទី៖ ស្តាប់អត្ថបទសន្ទនា ២ ដង — លើកទី១ ស្តាប់ឲ្យយល់ លើកទី២ អានតាម។',
        '៦ នាទី៖ ចាំពាក្យថ្មី ១០–១២ ពាក្យដោយយល់ឫសពាក្យ និងឃ្លាប្រើប្រាស់។',
        '៤ នាទី៖ សរសេរអក្សរចិន ៤ តួលើផ្ទាំងហាត់សរសេរដើម្បីចាំទិសដៅគំនូស។',
        '៣ នាទី៖ ធ្វើតេស្តខ្លី ៥ សំណួរភ្លាមៗដើម្បីជួយខួរក្បាលចងចាំ។',
      ],
    },
  ],
  speakTitle: 'របៀបចេះនិយាយភាសាចិនឲ្យច្បាស់ និងលឿន',
  speakDesc: 'កុំព្យាយាមបកប្រែម្តងមួយពាក្យក្នុងក្បាល! ចូរហ្វឹកហាត់គូសំឡេង និងជំនួសពាក្យក្នុងទម្រង់ប្រយោគថេរ។',
  tonePairTitle: '១. ហ្វឹកហាត់គូសំឡេង (ចុចស្តាប់ ហើយនិយាយតាមភ្លាម)',
  tonePairDesc: 'ការនិយាយច្បាស់អាស្រ័យលើការប្តូរសំឡេងរវាង ២ ពាក្យជាប់គ្នា។ ចុចស្តាប់រួចធ្វើតាមភ្លាមៗ។',
  shadowingTitle: '២. ហាត់និយាយតាមសំឡេង AI ៣ ជំហាន (Shadowing)',
  shadowingDesc: 'ជ្រើសរើសប្រយោគពិតពីមេរៀន ហើយនិយាយតាមព្រមគ្នាជាមួយសំឡេង AI ដើម្បីឲ្យមាត់រលូន។',
  shadowStep1: '១. ស្តាប់យឺត (0.75x)',
  shadowStep2: '២. និយាយតាមព្រមគ្នា (0.9x)',
  shadowStep3: '៣. និយាយខ្លួនឯង (1.0x)',
  substitutionTitle: '៣. និយាយបាន ១០ ដងច្រើនជាងមុនដោយដូរពាក្យក្នុងទម្រង់',
  substitutionDesc: 'ចាំតែទម្រង់ប្រយោគ ១ រួចប្តូរពាក្យកណ្តាល គឺអាចនិយាយបានច្រើនស្ថានការណ៍ភ្លាម។',
  speakTips: [
    {
      title: 'និយាយជាដុំឃ្លា មិនមែនម្តងមួយតួ',
      summary: 'និយាយឃ្លាដូចជា “越来越好 / 差不多 / 没关系” ឲ្យជាប់គ្នាដូចភ្លេងមួយ មិនបាច់ឈប់ចន្លោះតួទេ។',
      actionTip: 'រាល់ពេលរៀនពាក្យថ្មី សូមនិយាយឃ្លាពេញឮៗ ៣ ដងជាប់គ្នា។',
    },
    {
      title: 'ស្តាប់ហើយឆ្លើយតាម ដោយមិនបកប្រែក្នុងចិត្ត',
      summary: 'បើរវល់បកប្រែទៅភាសាខ្មែររាល់ពាក្យ អ្នកនឹងនិយាយយឺត។ ចូរចំណាំអត្ថន័យជាមួយរូបភាព ឬសកម្មភាពផ្ទាល់។',
      actionTip: 'សាកល្បងបិទភីងអ៊ីងពេលស្តាប់លើកទី ២ ដើម្បីឲ្យត្រចៀកចាប់សំឡេងចិនផ្ទាល់។',
    },
  ],
  writeTitle: 'របៀបរៀនសរសេរ និងចាំអក្សរចិនលឿនជាងមុន ៣ ដង',
  writeDesc: 'កុំសរសេរចម្លងដដែលៗ ៥០ ដងដោយអត់យល់! ស្គាល់ច្បាប់គំនូស ៦ និងឫសអក្សរ ៨ ជាមុន រួចហាត់សរសេរលើក្រឡាខាងក្រោម។',
  padTitle: 'ក្តារហាត់សរសេរអក្សរចិន (田字格)',
  padDesc: 'ជ្រើសរើសអក្សរចិនសំខាន់ៗ ចុចស្តាប់សំឡេង រួចយកម្រាមដៃ ឬ Mouse គូសតាមទម្រង់ក្រឡា។',
  padUndo: 'ថយក្រោយ ១ គំនូស',
  padClear: 'សម្អាតក្រឡា',
  padGhostToggle: 'បង្ហាញពុម្ពអក្សរ',
  padListenBtn: 'ស្តាប់សំឡេង',
  strokeRulesTitle: 'ច្បាប់មាស ៦ យ៉ាងសម្រាប់លំដាប់គំនូសអក្សរចិន',
  strokeRules: [
    'ពីលើចុះក្រោម (从上到下)៖ ឧ. 三, 京, 思',
    'ពីឆ្វេងទៅស្តាំ (从左到右)៖ ឧ. 说, 好, 地',
    'គំនូសដេកមុន គំនូសឈរក្រោយ (先横后竖)៖ ឧ. 十, 土, 王',
    'កណ្តាលមុន សងខាងក្រោយ (先中间后两边)៖ ឧ. 小, 水, 办',
    'ស៊ុមក្រៅមុន ខាងក្នុងក្រោយ (先外后内)៖ ឧ. 月, 同, 问',
    'បំពេញខាងក្នុងសិន រួចបិទបាតក្រោមក្រោយ (先里头后封口)៖ ឧ. 国, 回, 园',
  ],
  radicalsTitle: 'ឫសអក្សរចិនសំខាន់ ៨ ដែលជួយទាយន័យអក្សរភ្លាមៗ',
  radicalsDesc: 'អក្សរចិន HSK 3 & 4 ភាគច្រើនផ្សំពីឫសប្រាប់អត្ថន័យនៅខាងឆ្វេង បូកនឹងផ្នែកប្រាប់សំឡេងនៅខាងស្តាំ។',
  studyTitle: 'វិធីសាស្ត្ររៀនឆាប់ចេះ លឿន មិនចំណាយពេលច្រើនខែ',
  studyDesc: 'អាថ៌កំបាំងដែលជួយឲ្យសិស្សពូកែបញ្ចប់ HSK 3 & 4 ក្នុងរយៈពេលប៉ុន្មានសប្តាហ៍ គឺការរំលឹកឆ្លាតវៃ និងរៀនជាឃ្លា។',
  studyMethods: [
    {
      title: 'ក្បួនរំលឹក 1-3-7 (Spaced Repetition)',
      summary: 'រំលឹកពាក្យថ្មីនៅថ្ងៃទី ១ ថ្ងៃទី ៣ និងថ្ងៃទី ៧ — ចំពេលមុនខួរក្បាលភ្លេចបន្តិច ដើម្បីចាក់សោការចងចាំយូរអង្វែង។',
      actionTip: 'ដាក់ផ្កាយ (★) លើពាក្យពិបាក ហើយរំលឹកតែពាក្យមានផ្កាយរៀងរាល់ព្រឹកក្នុងផ្ទាំងសង្ខេប។',
    },
    {
      title: 'រៀនពាក្យនៅក្នុងប្រយោគ មិនមែនពាក្យទទេ',
      summary: 'ទន្ទេញពាក្យតែឯងងាយភ្លេចណាស់។ រៀនជាប្រយោគជួយចេះទាំងវេយ្យាករណ៍ សំឡេង និងរបៀបប្រើជាក់ស្តែង។',
      actionTip: 'ប្រើផ្ទាំងសង្ខេបវេយ្យាករណ៍ដើម្បីចាប់គោលការណ៍ 把, 被, 虽然…但是 និង 越来越។',
    },
    {
      title: 'ធ្វើតេស្តខ្លីៗភ្លាម កុំរង់ចាំទាល់តែចេះគ្រប់',
      summary: 'ការសាកល្បងសួរ-ឆ្លើយខ្លួនឯងជួយឲ្យចាំលឿនជាងការអានសៀវភៅស្ងៀមៗដល់ទៅ ២ ដង។',
      actionTip: 'បើកមុខងារលាក់អត្ថន័យក្នុងផ្ទាំងសង្ខេបមុនប្រឡង រួចសាកល្បងវិញ្ញាសា Hard Mode។',
    },
  ],
  ctaReviewAll: 'បើកមើលសង្ខេបមេរៀនទាំងអស់មុនប្រឡង',
  ctaStartMock: 'ទៅប្រឡងសាកល្បងឥឡូវនេះ',
};

const FASTTRACK_ZH: FastTrackUiCopy = {
  badge: '高效速成学习教练',
  title: '如何高效学、写、说中文 —— 几周突破，不拖数月',
  subtitle: '科学每日训练法：用词根记汉字、用固定句型开口说、用 1-3-7 记忆法冲刺 HSK 3 & 4。',
  tabSprint: '速成冲刺计划',
  tabSpeak: '高效开口说',
  tabWrite: '汉字速写记忆',
  tabStudy: '学霸提速秘诀',
  sprintTitle: '选择你的速成冲刺节奏',
  sprintDesc: '每天坚持 20–50 分钟高效输入输出，远胜过断断续续拖几个月。勾选今日任务吧！',
  dailyChecklistTitle: '今日高效打卡清单',
  checklistDoneLabel: '今日已完成',
  resetChecklistBtn: '重置打卡',
  plans: [
    {
      id: '7d',
      label: '7 天考前冲刺（每天 50 分钟）',
      dailyTarget: '每天 3 课 · 快速回忆',
      outcome: '考前最稳方案：1 周内把核心词汇、高频语法与听力语速全部锁定。',
      steps: [
        '15 分钟：关闭拼音，跟读 6 句真题语音（0.9x → 1.0x）。',
        '15 分钟：在「考前总览」中开启隐藏释义，自测 30 个未掌握生词。',
        '10 分钟：在下方田字格临摹 8 个高频核心汉字，巩固偏旁笔顺。',
        '10 分钟：完成 10 道课后练习 + 1 次高难听力测试。',
      ],
    },
    {
      id: '14d',
      label: '14 天口语突破（每天 35 分钟）',
      dailyTarget: '每天 1–2 课 · 听说强化',
      outcome: '两周建立汉语语感，告别脑内逐字翻译，开口更自然流利。',
      steps: [
        '10 分钟：大声跟读 4 组声调搭配，并用句型框架替换词汇造句。',
        '10 分钟：结合课文例句记忆 20 个生词（拒绝孤立背单词）。',
        '10 分钟：按部首分组（氵, 讠, 心, 扌）手写 5 个核心汉字。',
        '5 分钟：睡前用闪卡复习已收藏 ★ 难点词汇。',
      ],
    },
    {
      id: '30d',
      label: '30 天扎实通关（每天 20 分钟）',
      dailyTarget: '每 1–2 天一课 · 长效记忆',
      outcome: '轻松不累、一个月系统掌握整本 HSK 3 或 HSK 4 听说读写。',
      steps: [
        '7 分钟：听两遍课文对话——第一遍盲听抓大意，第二遍影子跟读。',
        '6 分钟：利用形声/意旁规律掌握 10–12 个新词与常用搭配。',
        '4 分钟：在田字格手写 4 个核心汉字，强化笔顺手感。',
        '3 分钟：做 5 道快速测验，及时触发主动回忆。',
      ],
    },
  ],
  speakTitle: '怎样更快开口说流利中文',
  speakDesc: '别在脑子里一个个词翻译！通过声调组合肌肉记忆 + 句型骨架替换法，立刻多说 10 倍句子。',
  tonePairTitle: '1. 声调组合肌肉记忆（点击听读并立刻模仿）',
  tonePairDesc: '地道发音的关键在于双音节连读时的声调起伏，点击词卡马上跟读。',
  shadowingTitle: '2. 实战三步影子跟读训练（课程真句）',
  shadowingDesc: '从当前课程挑选句子，紧跟 AI 语音开口同步跟读，练出自然语速与语感。',
  shadowStep1: '1. 慢速听清 (0.75x)',
  shadowStep2: '2. 同步跟读 (0.9x)',
  shadowStep3: '3. 脱稿流利说 (1.0x)',
  substitutionTitle: '3. 万能句型骨架替换（一招说出十句话）',
  substitutionDesc: '记住一个固定框架，只要替换中间的词，就能在真实交流中脱口而出。',
  speakTips: [
    {
      title: '按“意群词块”开口，别逐字停顿',
      summary: '把“越来越好 / 差不多 / 没关系”当成一个整体语音块说出来，流利度立刻翻倍。',
      actionTip: '每学一个新词，就把它所在的三字/四字常用搭配大声连读 3 遍。',
    },
    {
      title: '直接回声模仿，跳过母语翻译',
      summary: '一边说一边在脑中翻回母语会拖慢一半语速，让耳朵直接把中文声音和场景画面连起来。',
      actionTip: '第二遍听录音时把拼音关掉，强迫大脑直接捕捉汉语语音。',
    },
  ],
  writeTitle: '汉字速记与手写效率翻 3 倍',
  writeDesc: '不要机械抄写 50 遍！掌握 6 条黄金笔顺口诀与 8 个高频意旁，像搭积木一样认写汉字。',
  padTitle: '田字格互动手写练习板',
  padDesc: '选择一个常用高频汉字，先听读音，再用手指或鼠标在田字格中按笔顺书写。',
  padUndo: '撤销一笔',
  padClear: '清空重画',
  padGhostToggle: '字帖描红',
  padListenBtn: '听发音',
  strokeRulesTitle: '汉字 6 条黄金笔顺规则',
  strokeRules: [
    '从上到下：如 三, 京, 思',
    '从左到右：如 说, 好, 地',
    '先横后竖：如 十, 土, 王',
    '先中间后两边：如 小, 水, 办',
    '先外后内：如 月, 同, 问',
    '先里头后封口：如 国, 回, 园',
  ],
  radicalsTitle: '8 个万能偏旁规律（见字猜义）',
  radicalsDesc: 'HSK 3 与 4 级绝大部分汉字都是“左形右声”，记住偏旁就能瞬间猜出词义类别。',
  studyTitle: '快速掌握方法：几周通关，不耗半年',
  studyDesc: '学得快的核心不是死记硬背，而是“主动回忆 + 间隔复习 + 语境成块”。',
  studyMethods: [
    {
      title: '1-3-7 艾宾浩斯间隔复习',
      summary: '新词在第 1 天、第 3 天、第 7 天快要忘记前复习一遍，记忆留存率瞬间翻倍。',
      actionTip: '把易错词点亮 ★ 收藏，每天早起只在「考前总览」筛出收藏词快速过一遍。',
    },
    {
      title: '词不离句，语法带词汇',
      summary: '孤立背词第二天就忘；在句子中记词能同时掌握语序、搭配与情感语气。',
      actionTip: '善用「全部语法汇总」把 把/被/虽然…但是/越来越 一次性串起来。',
    },
    {
      title: '先自测再补漏，别等“全背完”再做题',
      summary: '主动做题回忆的效果比反复默读笔记高出两倍以上。',
      actionTip: '打开「隐藏释义」模式刷完生词表，立刻去挑战模拟考！',
    },
  ],
  ctaReviewAll: '打开考前全课总复习',
  ctaStartMock: '立即进入模拟考场',
};

const FASTTRACK_VI: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'Huấn luyện viên Học Nhanh Tiếng Trung',
  title: 'Cách Học, Viết Chữ Hán & Nói Trôi Chảy Nhanh — Chỉ Trong Vài Tuần',
  subtitle: 'Lộ trình hằng ngày giúp nhớ chữ nhanh gấp 3 lần, bật nói tự nhiên không dịch từng chữ và chinh phục HSK 3 & 4 sớm.',
  tabSprint: 'Lộ trình tăng tốc',
  tabSpeak: 'Nói trôi chảy',
  tabWrite: 'Viết Hán tự nhanh',
  tabStudy: 'Mẹo học thông minh',
  sprintTitle: 'Chọn tốc độ bứt phá của bạn',
  sprintDesc: 'Học đều mỗi ngày 20–50 phút hiệu quả hơn học dồn. Chọn kế hoạch và đánh dấu thói quen hôm nay.',
  dailyChecklistTitle: 'Thói quen tăng tốc hôm nay',
  checklistDoneLabel: 'Hoàn thành hôm nay',
  resetChecklistBtn: 'Đặt lại dấu chọn',
  speakTitle: 'Cách luyện nói tiếng Trung tự nhiên không ngập ngừng',
  writeTitle: 'Cách viết & nhớ chữ Hán nhanh gấp 3 lần',
  studyTitle: 'Bí quyết học nhanh thuộc — không mất hàng tháng trời',
  ctaReviewAll: 'Mở Tổng hợp Bài học trước khi thi',
  ctaStartMock: 'Vào phòng Thi thử ngay',
};

const FASTTRACK_RU: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'Ускоренный тренер по китайскому',
  title: 'Как учить, писать и говорить бегло за недели, а не месяцы',
  subtitle: 'Чёткая ежедневная система: ключи иероглифов, связки тонов, шаблоны речи и интервальное повторение для HSK 3 и 4.',
  tabSprint: 'Быстрый план',
  tabSpeak: 'Беглая речь',
  tabWrite: 'Письмо иероглифов',
  tabStudy: 'Умные приёмы',
  sprintTitle: 'Выберите темп ускоренного курса',
  dailyChecklistTitle: 'Ежедневный чек-лист прогресса',
  checklistDoneLabel: 'Выполнено сегодня',
  resetChecklistBtn: 'Сбросить отметки',
  speakTitle: 'Как заговорить по-китайски свободно без пауз',
  writeTitle: 'Как запоминать и писать иероглифы в 3 раза быстрее',
  studyTitle: 'Секрет быстрого результата за недели вместо месяцев',
  ctaReviewAll: 'Открыть сводный обзор перед тестом',
  ctaStartMock: 'Перейти к пробному экзамену',
};

const FASTTRACK_KO: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: '단기 완성 중국어 코치',
  title: '몇 달이 아닌 몇 주 만에 빠르게 읽고·쓰고·말하는 비법',
  subtitle: '매일 20~50분 집중 루틴으로 한자 암기, 성조 감각, 회화 패턴, HSK 3·4급 실력을 단기간에 끌어올리세요.',
  tabSprint: '단기 스퍼트 플랜',
  tabSpeak: '유창하게 말하기',
  tabWrite: '한자 빠르게 쓰기',
  tabStudy: '초고속 학습법',
  sprintTitle: '나에게 맞는 단기 완성 속도를 선택하세요',
  dailyChecklistTitle: '오늘의 빠른 마스터 체크리스트',
  checklistDoneLabel: '오늘 완료',
  resetChecklistBtn: '체크 초기화',
  speakTitle: '머리로 번역하지 않고 자연스럽게 중국어 말하기',
  writeTitle: '필순과 부수로 한자를 3배 빠르게 쓰고 외우기',
  studyTitle: '몇 달씩 걸리지 않고 빠르게 끝내는 스마트 학습법',
  ctaReviewAll: '시험 전 전체 복습 요약 열기',
  ctaStartMock: '지금 모의고사 시작하기',
};

const FASTTRACK_LO: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'ຄູຝຶກຮຽນພາສາຈີນໄວ',
  title: 'ວິທີຮຽນ, ຂຽນ ແລະ ເວົ້າພາສາຈີນໃຫ້ເກັ່ງໄວ — ບໍ່ຕ້ອງໃຊ້ເວລາຫຼາຍເດືອນ',
  subtitle: 'ແຜນຝຶກປະຈຳວັນທີ່ຊ່ວຍຈື່ຕົວອັກສອນຈີນໄວ, ເວົ້າຄ່ອງແຄ້ວ ແລະ ຜ່ານ HSK 3 & 4 ໄດ້ໄວຂຶ້ນ.',
  tabSprint: 'ແຜນຮຽນໄວ',
  tabSpeak: 'ວິທີເວົ້າໃຫ້ຄ່ອງ',
  tabWrite: 'ວິທີຂຽນຕົວອັກສອນຈີນ',
  tabStudy: 'ເຄັດລັບຮຽນໄວ',
  sprintTitle: 'ເລືອກຈັງຫວະການຮຽນໄວຂອງທ່ານ',
  dailyChecklistTitle: 'ລາຍການຝຶກປະຈຳວັນມື້ນີ້',
  checklistDoneLabel: 'ສຳເລັດມື້ນີ້',
  resetChecklistBtn: 'ລ້າງໝາຍຕິກ',
  speakTitle: 'ວິທີເວົ້າພາສາຈີນໃຫ້ເປັນທຳມະຊາດບໍ່ຕິດຂັດ',
  writeTitle: 'ວິທີຂຽນ ແລະ ຈື່ຕົວອັກສອນຈີນໄວຂຶ້ນ 3 ເທົ່າ',
  studyTitle: 'ເຄັດລັບຮຽນໃຫ້ເກັ່ງໄວໃນບໍ່ເທົ່າໃດອາທິດ',
  ctaReviewAll: 'ເປີດສະຫຼຸບບົດຮຽນທັງໝົດກ່ອນສອບ',
  ctaStartMock: 'ໄປສອບເສັງຈຳລອງດຽວນີ້',
};

const FASTTRACK_AR: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'مدرب الإتقان السريع للصينية',
  title: 'كيف تدرس وتكتب وتتحدث الصينية بسرعة — في أسابيع لا شهور',
  subtitle: 'نظام يومي عملي لحفظ الرموز بسرعة، والتحدث بطلاقة دون ترجمة حرفية، واجتياز HSK 3 و 4 بسرعة.',
  tabSprint: 'خطة التسريع',
  tabSpeak: 'التحدث بطلاقة',
  tabWrite: 'كتابة الرموز بسرعة',
  tabStudy: 'أسرار الدراسة الذكية',
  sprintTitle: 'اختر سرعة خطتك المكثفة',
  dailyChecklistTitle: 'مهام الإتقان اليومية',
  checklistDoneLabel: 'مكتمل اليوم',
  resetChecklistBtn: 'إعادة ضبط القائمة',
  speakTitle: 'كيف تتحدث الصينية بطلاقة وثقة',
  writeTitle: 'كيف تكتب وتحفظ الرموز الصينية أسرع 3 مرات',
  studyTitle: 'منهجية التعلم السريع في أسابيع بدلاً من شهور',
  ctaReviewAll: 'فتح ملخص جميع الدروس قبل الاختبار',
  ctaStartMock: 'بدء الاختبار التجريبي الآن',
};

const FASTTRACK_HA: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'Mai Taimakon Koyo Da Sauri',
  title: 'Yadda Ake Koyo, Rubutu da Magana da Sinanci Da Sauri — Cikin Makonni',
  subtitle: 'Tsarin yau da kullum don haddace Hanzi da sauri, yin magana ba tare da tsaiko ba, da cin HSK 3 & 4.',
  tabSprint: 'Tsarin Koyo Da Sauri',
  tabSpeak: 'Yadda Ake Magana',
  tabWrite: 'Rubuta Hanzi Da Sauri',
  tabStudy: 'Dabarun Karatu',
  sprintTitle: 'Zaɓi Gudun Koyonka',
  dailyChecklistTitle: 'Ayyukan Yau na Koyo Da Sauri',
  checklistDoneLabel: 'An kammala yau',
  resetChecklistBtn: 'Sake saita',
  speakTitle: 'Yi Maganar Sinanci Cikin Sauƙi da Sauri',
  writeTitle: 'Koyi Rubutu da Haddar Hanzi Sau 3 Da Sauri',
  studyTitle: 'Hanyar Koyo Da Sauri Cikin Makonni Ba Watanni Ba',
  ctaReviewAll: 'Buɗe Taƙaitaccen Darussa Kafin Gwaji',
  ctaStartMock: 'Fara Gwajin HSK Yanzu',
};

const FASTTRACK_UR: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'تیز رفتار چینی لرننگ کوچ',
  title: 'مہینوں کے بجائے ہفتوں میں تیزی سے پڑھنا، لکھنا اور بولنا سیکھیں',
  subtitle: 'روزانہ کا عملی نظام جو چینی حروف یاد رکھنے، روانی سے بولنے اور HSK 3 اور 4 جلدی پاس کرنے میں مدد کرتا ہے۔',
  tabSprint: 'فاسٹ ٹریک پلان',
  tabSpeak: 'روانی سے بولنا',
  tabWrite: 'تیز ہانزی تحریر',
  tabStudy: 'سمارٹ مطالعہ کے طریقے',
  sprintTitle: 'اپنی تیز رفتار رفتار کا انتخاب کریں',
  dailyChecklistTitle: 'آج کی تیز مہارت کی چیک لسٹ',
  checklistDoneLabel: 'آج مکمل ہوا',
  resetChecklistBtn: 'دوبارہ سیٹ کریں',
  speakTitle: 'بغیر ہچکچاہٹ کے قدرتی چینی بولنے کا طریقہ',
  writeTitle: 'چینی حروف 3 گنا تیزی سے لکھنے اور یاد کرنے کا طریقہ',
  studyTitle: 'مہینوں کے بجائے ہفتوں میں سیکھنے کا سمارٹ طریقہ',
  ctaReviewAll: 'ٹیسٹ سے پہلے تمام اسباق کا خلاصہ کھولیں',
  ctaStartMock: 'ابھی ماک امتحان شروع کریں',
};

const FASTTRACK_FR: FastTrackUiCopy = {
  ...FASTTRACK_EN,
  badge: 'Coach d’Apprentissage Accéléré',
  title: 'Apprendre, Écrire et Parler Vite — En Quelques Semaines',
  subtitle: 'Méthode quotidienne efficace pour mémoriser les sinogrammes 3× plus vite, parler avec fluidité et réussir le HSK 3 & 4.',
  tabSprint: 'Plan Accéléré',
  tabSpeak: 'Parler Couramment',
  tabWrite: 'Écrire les Hanzi Vite',
  tabStudy: 'Méthodes Efficaces',
  sprintTitle: 'Choisissez votre rythme express',
  dailyChecklistTitle: 'Routine quotidienne rapide',
  checklistDoneLabel: 'Accompli aujourd’hui',
  resetChecklistBtn: 'Réinitialiser',
  speakTitle: 'Parler chinois naturellement sans hésiter',
  writeTitle: 'Écrire et retenir les sinogrammes 3× plus vite',
  studyTitle: 'Apprendre en quelques semaines plutôt qu’en plusieurs mois',
  ctaReviewAll: 'Ouvrir le Résumé Avant Examen',
  ctaStartMock: 'Lancer l’Examen Blanc',
};

export const FASTTRACK_UI_BY_LOCALE: Record<LocaleCode, FastTrackUiCopy> = {
  en: FASTTRACK_EN,
  'en-NG': FASTTRACK_EN,
  zh: FASTTRACK_ZH,
  km: FASTTRACK_KM,
  vi: FASTTRACK_VI,
  ru: FASTTRACK_RU,
  ko: FASTTRACK_KO,
  lo: FASTTRACK_LO,
  'ar-DZ': FASTTRACK_AR,
  'ha-NG': FASTTRACK_HA,
  'ur-PK': FASTTRACK_UR,
  'fr-TD': FASTTRACK_FR,
};

export interface TonePairItem {
  pair: string;
  cn: string;
  py: string;
  en: string;
  km: string;
  zh: string;
}

export const TONE_PAIR_DRILLS: TonePairItem[] = [
  { pair: '1 + 1', cn: '应该', py: 'yīnggāi', en: 'should', km: 'គួរតែ', zh: '应该' },
  { pair: '1 + 4', cn: '变化', py: 'biànhuà', en: 'change', km: 'ការផ្លាស់ប្តូរ', zh: '变化' },
  { pair: '2 + 4', cn: '习惯', py: 'xíguàn', en: 'habit / be used to', km: 'ទម្លាប់', zh: '习惯' },
  { pair: '2 + 2', cn: '流行', py: 'liúxíng', en: 'popular', km: 'ពេញនិយម', zh: '流行' },
  { pair: '3 + 2', cn: '旅游', py: 'lǚyóu', en: 'travel', km: 'ធ្វើដំណើរកម្សាន្ត', zh: '旅游' },
  { pair: '3 + 4', cn: '准备', py: 'zhǔnbèi', en: 'prepare', km: 'រៀបចំ', zh: '准备' },
  { pair: '4 + 2', cn: '问题', py: 'wèntí', en: 'problem / question', km: 'បញ្ហា / សំណួរ', zh: '问题' },
  { pair: '4 + 4', cn: '决定', py: 'juédìng', en: 'decide', km: 'សម្រេចចិត្ត', zh: '决定' },
];

export interface PatternFrameItem {
  formula: string;
  exampleCn: string;
  examplePy: string;
  en: string;
  km: string;
  zh: string;
}

export const SPEAK_PATTERN_FRAMES: PatternFrameItem[] = [
  {
    formula: '只要 [condition]，就 [result]',
    exampleCn: '只要每天练习十五分钟，中文就会越说越流利。',
    examplePy: 'Zhǐyào měitiān liànxí shíwǔ fēnzhōng, Zhōngwén jiù huì yuè shuō yuè liúlì.',
    en: 'As long as you practice 15 minutes a day, your Chinese will become more fluent.',
    km: 'ឱ្យតែហាត់រៀន ១៥ នាទីរាល់ថ្ងៃ ភាសាចិននឹងនិយាយកាន់តែរលូន។',
    zh: '只要每天练习15分钟，中文就会越说越流利。',
  },
  {
    formula: '虽然 [A]，但是 [B]',
    exampleCn: '虽然汉字有点儿难，但是掌握偏旁以后就很好记。',
    examplePy: 'Suīrán Hànzì yǒudiǎnr nán, dànshì zhǎngwò piānpáng yǐhòu jiù hěn hǎo jì.',
    en: 'Although Chinese characters are a bit hard, once you learn radicals they are easy to remember.',
    km: 'ទោះបីអក្សរចិនពិបាកបន្តិចមែន តែពេលស្គាល់ឫសអក្សរហើយ គឺងាយចាំណាស់។',
    zh: '虽然汉字有点难，但是掌握偏旁后很好记。',
  },
  {
    formula: '除了 [X] 以外，还 [Y]',
    exampleCn: '除了多听录音以外，我还每天写五个常用汉字。',
    examplePy: 'Chúle duō tīng lùyīn yǐwài, wǒ hái měitiān xiě wǔ gè chángyòng Hànzì.',
    en: 'Besides listening to recordings more, I also write 5 common Hanzi every day.',
    km: 'ក្រៅពីស្តាប់សំឡេងឲ្យបានច្រើន ខ្ញុំក៏សរសេរអក្សរចិន ៥ តួរាល់ថ្ងៃដែរ។',
    zh: '除了多听录音，我每天还练五个汉字。',
  },
  {
    formula: '越 [A] 越 [B]',
    exampleCn: '你跟读得越多，发音就会越来越自然。',
    examplePy: 'Nǐ gēndú de yuè duō, fāyīn jiù huì yuèláiyuè zìrán.',
    en: 'The more you shadow out loud, the more natural your pronunciation becomes.',
    km: 'អ្នកនិយាយតាមកាន់តែច្រើន ការបញ្ចេញសំឡេងនឹងកាន់តែធម្មជាតិ។',
    zh: '跟读越多，发音就越自然。',
  },
];

export interface RadicalShortcutItem {
  radical: string;
  namePy: string;
  en: string;
  km: string;
  zh: string;
  samples: string[];
}

export const RADICAL_SHORTCUTS: RadicalShortcutItem[] = [
  { radical: '讠', namePy: 'yán (speech)', en: 'Language, speaking, asking', km: 'ទាក់ទងនឹងការនិយាយ ភាសា', zh: '语言、说话（说、话、请、认）', samples: ['说', '话', '请', '谢'] },
  { radical: '氵', namePy: 'shuǐ (water)', en: 'Water, liquids, washing, rivers', km: 'ទាក់ទងនឹងទឹក សារធាតុរាវ', zh: '水、液体（洗、游、渴、汤）', samples: ['洗', '游', '渴', '汤'] },
  { radical: '心 / 忄', namePy: 'xīn (heart/mind)', en: 'Feelings, thoughts, emotions', km: 'ទាក់ទងនឹងចិត្ត អារម្មណ៍ គំនិត', zh: '心理、感情（想、快、懂、感）', samples: ['想', '快', '懂', '感'] },
  { radical: '扌', namePy: 'shǒu (hand)', en: 'Hand actions, taking, hitting', km: 'សកម្មភាពប្រើដៃ ចាប់ កាន់', zh: '手部动作（打、找、把、拿）', samples: ['打', '找', '把', '换'] },
  { radical: '口', namePy: 'kǒu (mouth)', en: 'Eating, drinking, calling, sound', km: 'មាត់ ការហូប សំឡេង ហៅ', zh: '嘴部动作与声音（吃、喝、叫、听）', samples: ['吃', '喝', '听', '问'] },
  { radical: '足 / ⻊', namePy: 'zú (foot)', en: 'Walking, running, jumping, distance', km: 'ជើង ការដើរ រត់ លោត', zh: '脚部运动（跑、踢、跟、路）', samples: ['跑', '踢', '跟', '路'] },
  { radical: '日', namePy: 'rì (sun/time)', en: 'Sun, time, days, brightness', km: 'ថ្ងៃ ពេលវេលា ពន្លឺ', zh: '太阳与时间（明、早、晴、时）', samples: ['明', '早', '晴', '时'] },
  { radical: '木', namePy: 'mù (tree/wood)', en: 'Trees, wood, furniture, nature', km: 'ដើមឈើ ឈើ គ្រឿងសង្ហារិម', zh: '树木与木制品（树、桌、椅、杯）', samples: ['树', '桌', '椅', '极'] },
];

export const WRITING_PAD_CHARS: { char: string; py: string; en: string; km: string }[] = [
  { char: '学', py: 'xué', en: 'study / learn', km: 'រៀន' },
  { char: '说', py: 'shuō', en: 'speak', km: 'និយាយ' },
  { char: '写', py: 'xiě', en: 'write', km: 'សរសេរ' },
  { char: '听', py: 'tīng', en: 'listen', km: 'ស្តាប់' },
  { char: '读', py: 'dú', en: 'read aloud', km: 'អាន' },
  { char: '懂', py: 'dǒng', en: 'understand', km: 'យល់' },
  { char: '帮', py: 'bāng', en: 'help', km: 'ជួយ' },
  { char: '快', py: 'kuài', en: 'fast / happy', km: 'លឿន / រីករាយ' },
  { char: '把', py: 'bǎ', en: 'disposal marker', km: 'យក / កាន់ (把)' },
  { char: '被', py: 'bèi', en: 'passive marker', km: 'ត្រូវបាន (被)' },
  { char: '适', py: 'shì', en: 'suitable / adapt', km: 'សមស្រប / សម្រប' },
  { char: '感', py: 'gǎn', en: 'feel / emotion', km: 'មានអារម្មណ៍' },
];
