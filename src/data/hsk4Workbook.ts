import type { LocaleCode } from '../types/hsk';

export type Hsk4BookSection = 'upper' | 'lower';

export interface Hsk4WorkbookCurriculumItem {
  id: number;
  book: Hsk4BookSection;
  num: string;
  title: string;
  pinyin: string;
  en: string;
}

export interface Hsk4ListeningQuestion {
  qNum: number;
  type: 'tf' | 'mc';
  script: string;
  statement?: string;
  options?: string[];
  answer: boolean | number;
  explanation: string;
}

export interface Hsk4Reading1BankItem {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  word: string;
  pinyin: string;
  en: string;
}

export interface Hsk4Reading1Question {
  qNum: number;
  sentence: string;
  answer: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
}

export interface Hsk4Reading2Question {
  qNum: number;
  items: {
    A: string;
    B: string;
    C: string;
  };
  answer: ('A' | 'B' | 'C')[];
  explanation: string;
}

export interface Hsk4Reading3Question {
  qNum: number;
  passage: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Hsk4Writing1Question {
  qNum: number;
  words: string[];
  answer: string;
  grammar: string;
}

export interface Hsk4Writing2Question {
  qNum: number;
  keyword: string;
  pinyin: string;
  scene: string;
  sample: string;
  tip: string;
}

export interface Hsk4WorkbookLessonData {
  listening: Hsk4ListeningQuestion[];
  reading1: {
    bank: Hsk4Reading1BankItem[];
    questions: Hsk4Reading1Question[];
  };
  reading2: Hsk4Reading2Question[];
  reading3: Hsk4Reading3Question[];
  writing1: Hsk4Writing1Question[];
  writing2: Hsk4Writing2Question[];
}

export interface Hsk30VocabCard {
  hanzi: string;
  pinyin: string;
  pos: string;
  en: string;
  lesson: string;
  band: string;
  example: string;
  exEn: string;
}

export interface Hsk30TranslationDrill {
  id: string;
  pattern: string;
  enPrompt: string;
  cnAnswer: string;
  keyChunks: string[];
  note: string;
}

export const HSK4_WORKBOOK_CURRICULUM: Hsk4WorkbookCurriculumItem[] = [
  { id: 1, book: 'upper', num: '第1课', title: '简单的爱情', pinyin: 'Jiǎndān de àiqíng', en: 'Simple Love' },
  { id: 2, book: 'upper', num: '第2课', title: '真正的朋友', pinyin: 'Zhēnzhèng de péngyou', en: 'True Friends' },
  { id: 3, book: 'upper', num: '第3课', title: '经理对我印象不错', pinyin: 'Jīnglǐ duì wǒ yìnxiàng búcuò', en: 'The Manager Has a Good Impression of Me' },
  { id: 4, book: 'upper', num: '第4课', title: '不要太着急赚钱', pinyin: 'Búyào tài zháojí zhuànqián', en: "Don't Be in Too Much of a Hurry to Make Money" },
  { id: 5, book: 'upper', num: '第5课', title: '只买对的，不买贵的', pinyin: 'Zhǐ mǎi duì de, bù mǎi guì de', en: 'Buy Only the Right Things, Not the Expensive Ones' },
  { id: 6, book: 'upper', num: '第6课', title: '一分钱一分货', pinyin: 'Yì fēn qián yì fēn huò', en: 'You Get What You Pay For' },
  { id: 7, book: 'upper', num: '第7课', title: '最好的医生是自己', pinyin: 'Zuì hǎo de yīshēng shì zìjǐ', en: 'The Best Doctor Is Yourself' },
  { id: 8, book: 'upper', num: '第8课', title: '生活中不缺少美', pinyin: 'Shēnghuó zhōng bù quēshǎo měi', en: 'Life Does Not Lack Beauty' },
  { id: 9, book: 'upper', num: '第9课', title: '阳光总在风雨后', pinyin: 'Yángguāng zǒng zài fēngyǔ hòu', en: 'Sunshine Always Comes After the Storm' },
  { id: 10, book: 'upper', num: '第10课', title: '幸福的标准', pinyin: 'Xìngfú de biāozhǔn', en: 'The Standard of Happiness' },
  { id: 11, book: 'lower', num: '第11课', title: '读书好，读好书，好读书', pinyin: 'Dúshū hǎo, dú hǎoshū, hào dúshū', en: 'Reading Is Good, Read Good Books, Love Reading' },
  { id: 12, book: 'lower', num: '第12课', title: '用心发现世界', pinyin: 'Yòngxīn fāxiàn shìjiè', en: 'Discover the World with Your Heart' },
  { id: 13, book: 'lower', num: '第13课', title: '喝着茶看京剧', pinyin: 'Hēzhe chá kàn Jīngjù', en: 'Watching Peking Opera While Drinking Tea' },
  { id: 14, book: 'lower', num: '第14课', title: '保护地球母亲', pinyin: 'Bǎohù dìqiú mǔqīn', en: 'Protect Mother Earth' },
  { id: 15, book: 'lower', num: '第15课', title: '教育孩子的艺术', pinyin: 'Jiàoyù háizi de yìshù', en: 'The Art of Educating Children' },
  { id: 16, book: 'lower', num: '第16课', title: '生活可以更美好', pinyin: 'Shēnghuó kěyǐ gèng měihǎo', en: 'Life Can Be Even Better' },
  { id: 17, book: 'lower', num: '第17课', title: '人与自然', pinyin: 'Rén yǔ zìrán', en: 'Humans and Nature' },
  { id: 18, book: 'lower', num: '第18课', title: '科技与世界', pinyin: 'Kējì yǔ shìjiè', en: 'Technology and the World' },
  { id: 19, book: 'lower', num: '第19课', title: '生活的味道', pinyin: 'Shēnghuó de wèidao', en: 'The Taste of Life' },
  { id: 20, book: 'lower', num: '第20课', title: '路上的风景', pinyin: 'Lùshang de fēngjǐng', en: 'Scenery Along the Way' },
  { id: 21, book: 'lower', num: '模拟试卷', title: 'HSK（四级）模拟试卷', pinyin: 'HSK (Sìjí) Mónǐ Shìjuàn', en: 'Full HSK Level 4 Mock Exam' },
];

export const HSK4_WORKBOOK_DATA: Record<number, Hsk4WorkbookLessonData> = {
  1: {
    listening: [
      {
        qNum: 1,
        type: 'tf',
        script: '昨天是情人节，本来我想带女朋友去一家很浪漫的西餐厅吃饭，没想到她却说更喜欢在家一起做饭，觉得那样更温暖。',
        statement: '他们昨天去西餐厅吃饭了。',
        answer: false,
        explanation: '录音中说女朋友“更喜欢在家一起做饭”，所以没有去西餐厅。',
      },
      {
        qNum: 6,
        type: 'mc',
        script: '女：你和王静认识多长时间了？男：我们大学一年级就认识了，毕业后又在同一家公司工作，下个月就要结婚了。问：关于男的，下列哪项正确？',
        options: ['A 刚认识王静', 'B 大学时就认识王静', 'C 已经结婚很多年了'],
        answer: 1,
        explanation: '男的提到“我们大学一年级就认识了”，故选 B。',
      },
      {
        qNum: 15,
        type: 'mc',
        script: '男：你觉得什么样的爱情才是最好的？女：我觉得两个人在一起，共同的兴趣爱好很重要，更重要的是能互相理解、互相支持。问：女的认为爱情中最重要的是什么？',
        options: ['A 有相同的性格', 'B 互相理解和支持', 'C 经常一起去旅游'],
        answer: 1,
        explanation: '女的明确表示“更重要的是能互相理解、互相支持”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '共同', pinyin: 'gòngtóng', en: 'common / shared' },
        { key: 'B', word: '浪漫', pinyin: 'làngmàn', en: 'romantic' },
        { key: 'C', word: '优点', pinyin: 'yōudiǎn', en: 'merit / strong point' },
        { key: 'D', word: '接受', pinyin: 'jiēshòu', en: 'to accept' },
        { key: 'E', word: '适合', pinyin: 'shìhé', en: 'to suit / fit' },
      ],
      questions: [
        { qNum: 23, sentence: '每个人都有优点和缺点，爱一个人就要学会（  ）他的全部。', answer: 'D', explanation: '“接受他的全部”表示接纳对方的优点和缺点。' },
        { qNum: 24, sentence: '虽然他们性格不同，但是有很多（  ）的兴趣和爱好。', answer: 'A', explanation: '“共同的兴趣和爱好”是固定搭配。' },
        { qNum: 25, sentence: '很多女孩子都喜欢（  ）的爱情，希望男朋友能给自己制造惊喜。', answer: 'B', explanation: '“浪漫的爱情”符合语境。' },
        { qNum: 26, sentence: '找对象的时候，不要只看外表，最重要的是看两个人是否（  ）。', answer: 'E', explanation: '“两个人是否适合”表示彼此合得来。' },
        { qNum: 27, sentence: '他不仅工作认真，而且非常热情，这是他最大的（  ）。', answer: 'C', explanation: '工作认真、热情属于一个人的“优点”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '其实，真正的幸福往往就藏在这些平平淡淡的小事里',
          B: '很多人总以为爱情需要轰轰烈烈、非常浪漫',
          C: '比如生病时的一杯热水，或者下班回家时的一句问候',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 先提出常见误区，A 用“其实”转折指出真谛，C 用“比如”举例说明“平平淡淡的小事”。',
      },
      {
        qNum: 32,
        items: {
          A: '因此，在结婚之前，两个人最好先多花点儿时间互相了解',
          B: '恋爱时，人们往往只看到对方的优点',
          C: '可是结婚以后，生活中的各种小问题就会慢慢出现',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 讲恋爱时，C 用“可是”转折讲结婚后，A 用“因此”得出结论。',
      },
    ],
    reading3: [
      {
        qNum: 35,
        passage: '有人说，爱情就像穿鞋子，好不好看只有别人知道，舒不舒服只有自己清楚。一双鞋再漂亮，如果不合脚，走起路来也会觉得疼；相反，一双普通的鞋，只要合脚，就能陪你走很远的路。',
        question: '这段话主要想告诉我们什么？',
        options: ['A 买鞋要买最漂亮的', 'B 爱情最重要的是适合自己', 'C 走路穿普通鞋更好', 'D 别人对爱情的看法很重要'],
        answer: 1,
        explanation: '作者用“穿鞋子”比喻爱情，强调“合脚（适合自己）”才能走得长远。',
      },
      {
        qNum: 40,
        passage: '我和妻子结婚已经二十年了。很多人问我，为什么我们从来不吵架？其实，我们并不是没有矛盾，而是每次遇到问题时，我们都会站在对方的角度想一想。另外，我们也从不把工作中的坏情绪带回家。',
        question: '他们夫妻俩遇到矛盾时怎么做？',
        options: ['A 谁也不说话', 'B 站在对方的角度考虑', 'C 马上找朋友帮忙', 'D 大声吵一架'],
        answer: 1,
        explanation: '文中明确提到“每次遇到问题时，我们都会站在对方的角度想一想”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['印象', '给', '他', '留下了', '深刻的', '我'],
        answer: '他给我留下了深刻的印象。',
        grammar: 'A 给 B 留下（了）……的印象 (A leaves a ... impression on B)',
      },
      {
        qNum: 45,
        words: ['浪漫', '的', '电影', '喜欢', '女孩子', '都', '看'],
        answer: '女孩子都喜欢看浪漫的电影。',
        grammar: '主语 + 都 + 喜欢 + 动词短语',
      },
      {
        qNum: 46,
        words: ['幸福', '非常', '过得', '他们', '婚后', '生活'],
        answer: '他们婚后生活过得非常幸福。',
        grammar: '动词 + 得 + 程度补语（过得非常幸福）',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '羡慕',
        pinyin: 'xiànmù',
        scene: '一对老夫妻手拉手在公园里散步，脸上带着微笑。',
        sample: '看到那对老夫妻手拉手散步，我非常羡慕他们的爱情。',
        tip: '“羡慕”作谓语动词，常接名词或小句作宾语，如“羡慕某人/某事”。',
      },
    ],
  },
  2: {
    listening: [
      {
        qNum: 2,
        type: 'tf',
        script: '真正的朋友不是只在你成功的时候祝贺你，而是在你遇到困难、最需要帮助的时候，愿意伸出援手陪你一起度过难关。',
        statement: '真正的朋友会在你困难时帮助你。',
        answer: true,
        explanation: '与录音内容完全一致。',
      },
      {
        qNum: 7,
        type: 'mc',
        script: '女：小李，周末我们一起去爬山吧，听说香山的红叶特别美。男：真不巧，我大学室友从上海来看我，我得去机场接他。问：男的周末打算做什么？',
        options: ['A 去香山看红叶', 'B 去机场接朋友', 'C 回上海看室友'],
        answer: 1,
        explanation: '男的说大学室友从上海来看他，他要去机场接他。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '联系', pinyin: 'liánxì', en: 'to contact / connection' },
        { key: 'B', word: '幽默', pinyin: 'yōumò', en: 'humorous' },
        { key: 'C', word: '脾气', pinyin: 'píqi', en: 'temper' },
        { key: 'D', word: '理解', pinyin: 'lǐjiě', en: 'to understand' },
        { key: 'E', word: '陪', pinyin: 'péi', en: 'to accompany' },
      ],
      questions: [
        { qNum: 23, sentence: '虽然我们毕业后在不同城市工作，但是一直保持着（  ）。', answer: 'A', explanation: '“保持联系”是常用搭配。' },
        { qNum: 24, sentence: '王老师说话非常（  ），他的课总是充满笑声。', answer: 'B', explanation: '“充满笑声”说明说话“幽默”。' },
        { qNum: 25, sentence: '他（  ）很好，从来不轻易对别人发火。', answer: 'C', explanation: '不轻易发火说明“脾气”很好。' },
        { qNum: 26, sentence: '谢谢你一直（  ）在我身边，给我鼓励和支持。', answer: 'E', explanation: '“陪在……身边”是固定结构。' },
        { qNum: 27, sentence: '好朋友之间应该互相（  ），不要因为一点小事就生气。', answer: 'D', explanation: '“互相理解”符合语境。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '可是真正能走进你心里、懂你的朋友却很少',
          B: '随着年龄的增长，我们认识的人越来越多',
          C: '所以，如果你有这样的知己，一定要好好珍惜',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 提出背景，A 用“可是”转折，C 用“所以”总结。',
      },
    ],
    reading3: [
      {
        qNum: 36,
        passage: '每个人一生中都会遇到很多朋友。有的朋友只是在一起吃吃饭、聊聊天；而有的朋友，即使平时很少见面，只要你需要，他就会立刻出现在你面前。后者才是真正的朋友。',
        question: '根据这段话，真正的朋友是什么样的？',
        options: ['A 每天都见面吃饭', 'B 需要时一定会出现', 'C 喜欢一起聊天', 'D 认识的时间最长'],
        answer: 1,
        explanation: '文中指出“只要你需要，他就会立刻出现在你面前。后者才是真正的朋友”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['保持', '我们', '联系', '着', '一直', '毕业后'],
        answer: '毕业后我们一直保持着联系。',
        grammar: '时间状语 + 主语 + 一直 + 动词 + 着 + 宾语',
      },
      {
        qNum: 45,
        words: ['脾气', '虽然', '很', '他', '心肠', '急', '但是', '特别好'],
        answer: '虽然他脾气很急，但是心肠特别好。',
        grammar: '虽然……，但是…… 转折复句',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '无聊',
        pinyin: 'wúliáo',
        scene: '一个人周末独自坐在沙发上看电视，不停地打哈欠。',
        sample: '周末一个人在家看电视，他觉得非常无聊。',
        tip: '“无聊”是形容词，可作谓语（“很无聊”）或定语（“无聊的时候”）。',
      },
    ],
  },
  3: {
    listening: [
      {
        qNum: 3,
        type: 'tf',
        script: '去参加面试的时候，除了要准备好简历以外，准时到达也非常重要，最好能提前十分钟左右到公司，这样能给面试官留下好印象。',
        statement: '面试时最好提前十分钟左右到。',
        answer: true,
        explanation: '录音中明确建议“最好能提前十分钟左右到公司”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '紧张', pinyin: 'jǐnzhāng', en: 'nervous' },
        { key: 'B', word: '经验', pinyin: 'jīngyàn', en: 'experience' },
        { key: 'C', word: '诚实', pinyin: 'chéngshí', en: 'honest' },
        { key: 'D', word: '信心', pinyin: 'xìnxīn', en: 'confidence' },
        { key: 'E', word: '应聘', pinyin: 'yìngpìn', en: 'to apply for a job' },
      ],
      questions: [
        { qNum: 23, sentence: '第一次参加工作面试，他心里觉得有点儿（  ）。', answer: 'A', explanation: '第一次面试感到“紧张”最自然。' },
        { qNum: 24, sentence: '她在这家外企工作了五年，积累了丰富的工作（  ）。', answer: 'B', explanation: '“积累丰富的工作经验”是固定搭配。' },
        { qNum: 25, sentence: '做人一定要（  ），千万不要为了利益而说假话。', answer: 'C', explanation: '不说假话即“诚实”。' },
        { qNum: 26, sentence: '只要你认真准备，就一定能成功，要对自己有（  ）。', answer: 'D', explanation: '“对自己有信心”是固定表达。' },
        { qNum: 27, sentence: '昨天有三十多位大学生来我们公司（  ）这个职位。', answer: 'E', explanation: '“应聘职位”符合招聘语境。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，在面试中保持微笑、自信地回答问题非常关键',
          B: '心理学研究表明，人们往往在见面后的几秒钟内就形成第一印象',
          C: '而且这种第一印象在很长时间内都不容易改变',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 提出研究发现，C 递进说明其持久性，A 得出面试建议。',
      },
    ],
    reading3: [
      {
        qNum: 37,
        passage: '很多人以为，公司招聘时只看学历和专业成绩。其实，很多经理更看重应聘者的工作态度和沟通能力。因为专业知识可以慢慢学，但一个人的责任心和团队精神却很难在短时间内培养出来。',
        question: '这段话中，经理更看重应聘者的什么？',
        options: ['A 大学毕业成绩', 'B 工作态度和沟通能力', 'C 家庭背景', 'D 外语水平'],
        answer: 1,
        explanation: '第二句明确指出“很多经理更看重应聘者的工作态度和沟通能力”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['按照', '的', '公司', '规定', '办', '请', '大家'],
        answer: '请大家按照公司的规定办。',
        grammar: '按照 + 依据/标准 + 动词（按照规定办）',
      },
      {
        qNum: 45,
        words: ['对', '印象', '经理', '不错', '新来的', '小王'],
        answer: '经理对新来的小王印象不错。',
        grammar: 'A 对 B 印象不错',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '加班',
        pinyin: 'jiābān',
        scene: '晚上九点，办公室里只剩下一位年轻人在电脑前认真整理材料。',
        sample: '为了按时完成这个项目，他今天晚上又在办公室加班。',
        tip: '“加班”是离合词，中间可加时间，如“加了两个小时班”。',
      },
    ],
  },
  4: {
    listening: [
      {
        qNum: 4,
        type: 'tf',
        script: '刚毕业的年轻人不要太着急赚钱，前三年最重要的是多学习、多积累经验，把基础打好，以后自然会有更好的收入。',
        statement: '年轻人刚毕业时应该把赚钱放在第一位。',
        answer: false,
        explanation: '录音强调“不要太着急赚钱，前三年最重要的是多学习、多积累经验”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '收入', pinyin: 'shōurù', en: 'income' },
        { key: 'B', word: '积累', pinyin: 'jīlěi', en: 'to accumulate' },
        { key: 'C', word: '符合', pinyin: 'fúhé', en: 'to conform to / match' },
        { key: 'D', word: '调查', pinyin: 'diàochá', en: 'to survey / investigate' },
        { key: 'E', word: '安排', pinyin: 'ānpái', en: 'to arrange' },
      ],
      questions: [
        { qNum: 23, sentence: '这份工作的条件完全（  ）我的要求，我决定接受。', answer: 'C', explanation: '“符合要求”是固定搭配。' },
        { qNum: 24, sentence: '随着经济的发展，老百姓的（  ）也越来越高了。', answer: 'A', explanation: '经济发展带动“收入”提高。' },
        { qNum: 25, sentence: '成功需要一步一步地（  ），不可能一夜之间实现。', answer: 'B', explanation: '“一步一步地积累”符合逻辑。' },
        { qNum: 26, sentence: '明天的会议时间已经（  ）好了，上午九点在三楼会议室。', answer: 'E', explanation: '“安排好了”表示事先计划妥当。' },
        { qNum: 27, sentence: '根据最新的社会（  ），越来越多的毕业生选择自己创业。', answer: 'D', explanation: '“社会调查”符合语境。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '相反，如果只盯着眼前的工资，可能会错过更好的发展机会',
          B: '年轻人刚参加工作时，应该选择能让自己快速成长的平台',
          C: '因为能力和经验才是决定你未来价值的关键',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 提出正面建议，C 解释原因，A 从反面对比说明。',
      },
    ],
    reading3: [
      {
        qNum: 38,
        passage: '有一位老人，每天都在家门口的草地上散步。一天，他发现草地上有一只蝴蝶正努力想从茧里钻出来，但似乎遇到了困难。老人好心用剪刀剪开了茧，蝴蝶很快出来了，可是它的翅膀却很小，怎么也飞不起来。原来，正是钻出茧的挣扎过程，才让蝴蝶的翅膀变得强壮。',
        question: '为什么那只蝴蝶最后飞不起来？',
        options: ['A 天气太冷了', 'B 老人剪开了茧，它缺少了锻炼', 'C 它生病了', 'D 它的年龄太大了'],
        answer: 1,
        explanation: '老人提前剪开了茧，蝴蝶没有经历挣扎过程，翅膀不够强壮。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['提醒', '经常', '不要', '父母', '太着急', '我', '赚钱'],
        answer: '父母经常提醒我不要太着急赚钱。',
        grammar: '主语 + 提醒 + 宾语 + 动词短语',
      },
      {
        qNum: 45,
        words: ['把', '桌子', '整理', '文件', '上的', '一下', '你'],
        answer: '你把桌子上的文件整理一下。',
        grammar: '“把”字句：主语 + 把 + 宾语 + 动词 + 一下',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '后悔',
        pinyin: 'hòuhuǐ',
        scene: '一位年轻人看着手里成绩单，低着头叹气，桌子上放着游戏机。',
        sample: '因为考试前只顾着玩游戏，他现在非常后悔。',
        tip: '“后悔”可接动词短语或小句，如“后悔没听妈妈的话”。',
      },
    ],
  },
  5: {
    listening: [
      {
        qNum: 5,
        type: 'tf',
        script: '打折的时候，很多商场里的东西看起来特别便宜，但如果你买回家的东西根本用不上，那其实也是一种浪费。',
        statement: '打折时买用不上的东西也是一种浪费。',
        answer: true,
        explanation: '与录音结尾句完全一致。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '打折', pinyin: 'dǎzhé', en: 'to give a discount' },
        { key: 'B', word: '质量', pinyin: 'zhìliàng', en: 'quality' },
        { key: 'C', word: '流行', pinyin: 'liúxíng', en: 'popular / fashionable' },
        { key: 'D', word: '挑选', pinyin: 'tiāoxuǎn', en: 'to select / pick' },
        { key: 'E', word: '考虑', pinyin: 'kǎolǜ', en: 'to consider' },
      ],
      questions: [
        { qNum: 23, sentence: '这家商店的衣服不仅款式（  ），而且价格也很合理。', answer: 'C', explanation: '“款式流行”是常用搭配。' },
        { qNum: 24, sentence: '买东西不能只图便宜，更要注意产品的（  ）。', answer: 'B', explanation: '买东西注重“质量”。' },
        { qNum: 25, sentence: '每年双十一，很多网上商店都会搞（  ）活动。', answer: 'A', explanation: '双十一促销即“打折活动”。' },
        { qNum: 26, sentence: '这件事关系到以后的发展，你一定要仔细（  ）清楚。', answer: 'E', explanation: '“仔细考虑清楚”符合语境。' },
        { qNum: 27, sentence: '她正在超市里认真地（  ）新鲜的水果和蔬菜。', answer: 'D', explanation: '“挑选水果”搭配恰当。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，我们在购物前最好先列一张购物清单',
          B: '走进超市，琳琅满目的商品很容易让人产生购买欲望',
          C: '这样可以避免买回很多不必要的东西',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 描述现象，A 提出解决办法，C 说明效果。',
      },
    ],
    reading3: [
      {
        qNum: 39,
        passage: '现代人越来越喜欢网上购物，因为足不出户就能买到世界各地的商品，而且还能看到其他买家的评价。不过，网购也有缺点，比如看不见实物，有时候收到的衣服大小不合适，或者颜色和图片上不一样。',
        question: '关于网上购物，这段话没有提到哪一点？',
        options: ['A 在家就能买东西', 'B 可以看买家评价', 'C 衣服大小可能不合适', 'D 退货非常麻烦'],
        answer: 3,
        explanation: '文中提到了足不出户、看评价、大小不合适及颜色差异，未提到“退货非常麻烦”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['只买', '买东西', '不买', '对的', '应该', '贵的'],
        answer: '买东西应该只买对的，不买贵的。',
        grammar: '只 + 动词 + A，不 + 动词 + B',
      },
      {
        qNum: 45,
        words: ['吸引', '漂亮的', '被', '那件', '她', '裙子', '了'],
        answer: '她被那件漂亮的裙子吸引了。',
        grammar: '“被”字句：受事 + 被 + 施事 + 动词 + 了',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '打折',
        pinyin: 'dǎzhé',
        scene: '商场门口挂着“全场五折”的红色牌子，很多顾客正在挑选衣服。',
        sample: '因为商场今天打折，所以来买衣服的顾客特别多。',
        tip: '“打折”可说“打八折”（20% off）、“打五折”（50% off）。',
      },
    ],
  },
  6: {
    listening: [
      {
        qNum: 6,
        type: 'mc',
        script: '女：这双皮鞋虽然贵了点儿，但穿了三年还跟新的一样。男：是啊，俗话说“一分钱一分货”，质量好的东西用得更久。问：男的是什么意思？',
        options: ['A 这双鞋太贵了', 'B 质量好的东西值得买', 'C 应该买一双新鞋'],
        answer: 1,
        explanation: '男的认同“一分钱一分货，质量好的东西用得更久”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '竟然', pinyin: 'jìngrán', en: 'unexpectedly' },
        { key: 'B', word: '讲价', pinyin: 'jiǎngjià', en: 'to bargain' },
        { key: 'C', word: '品牌', pinyin: 'pǐnpái', en: 'brand' },
        { key: 'D', word: '保证', pinyin: 'bǎozhèng', en: 'to guarantee' },
        { key: 'E', word: '普通', pinyin: 'pǔtōng', en: 'ordinary / common' },
      ],
      questions: [
        { qNum: 23, sentence: '真没想到，这么大的一家商店（  ）没有我们要找的那种电池。', answer: 'A', explanation: '“竟然”表示出乎意料。' },
        { qNum: 24, sentence: '在大型超市里买东西一般不能（  ），都是明码标价的。', answer: 'B', explanation: '超市明码标价，不能“讲价”。' },
        { qNum: 25, sentence: '这家公司非常重视产品信誉，向顾客（  ）七天内无条件退换。', answer: 'D', explanation: '“向顾客保证……”符合句意。' },
        { qNum: 26, sentence: '虽然他穿得很（  ），但其实是一位非常著名的科学家。', answer: 'E', explanation: '“穿得很普通”与后面“著名科学家”形成对比。' },
        { qNum: 27, sentence: '很多消费者买电子产品时更愿意选择知名（  ）。', answer: 'C', explanation: '“知名品牌”是常见搭配。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '结果没穿几次就坏了，只好再去买一双',
          B: '上周我在小摊上花三十块钱买了一双运动鞋',
          C: '看来“一分钱一分货”这句话还是很有道理的',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 交代买便宜鞋，A 说明很快坏了，C 感叹“一分钱一分货”。',
      },
    ],
    reading3: [
      {
        qNum: 40,
        passage: '去市场买东西时，很多人喜欢跟老板讲价。其实，讲价也是一门学问。如果你一开口就把价格压得太低，老板可能会觉得你不是真心想买；相反，如果你先夸夸商品的质量，再礼貌地问能不能便宜一点儿，往往更容易成功。',
        question: '作者认为讲价时应该怎么做？',
        options: ['A 把价格压得越低越好', 'B 态度礼貌，先肯定商品', 'C 直接转身离开', 'D 一次买很多东西'],
        answer: 1,
        explanation: '文中提到“先夸夸商品的质量，再礼貌地问能不能便宜一点儿”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['竟然', '他', '这件事', '不知道', '还'],
        answer: '他竟然还不知道这件事。',
        grammar: '主语 + 竟然 + 副词（还） + 动词 + 宾语',
      },
      {
        qNum: 45,
        words: ['一分钱', '道理', '的', '是有', '一分货'],
        answer: '一分钱一分货是有道理的。',
        grammar: '“是……的”强调判断',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '热闹',
        pinyin: 'rènao',
        scene: '周末的夜市上灯火通明，人们在各个小吃摊和服装摊前逛街购物。',
        sample: '周末的夜市人来人往，非常热闹。',
        tip: '“热闹”既可作形容词（“很热闹”），也可作动词（“大家一起热闹热闹”）。',
      },
    ],
  },
  7: {
    listening: [
      {
        qNum: 7,
        type: 'mc',
        script: '男：我最近总是觉得头疼，晚上也睡不好觉。女：你每天对着电脑工作十几个小时，又不运动，身体当然会出问题。问：男的为什么身体不舒服？',
        options: ['A 吃坏了肚子', 'B 工作时间太长且缺乏运动', 'C 感冒发烧了'],
        answer: 1,
        explanation: '女的指出他“每天对着电脑工作十几个小时，又不运动”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '锻炼', pinyin: 'duànliàn', en: 'to exercise' },
        { key: 'B', word: '健康', pinyin: 'jiànkāng', en: 'healthy / health' },
        { key: 'C', word: '减肥', pinyin: 'jiǎnféi', en: 'to lose weight' },
        { key: 'D', word: '肚子', pinyin: 'dùzi', en: 'stomach / belly' },
        { key: 'E', word: '抽烟', pinyin: 'chōuyān', en: 'to smoke' },
      ],
      questions: [
        { qNum: 23, sentence: '为了身体（  ），他决定把烟戒掉，每天坚持跑步。', answer: 'B', explanation: '“为了身体健康”是固定表达。' },
        { qNum: 24, sentence: '公共场所禁止（  ），请大家自觉遵守。', answer: 'E', explanation: '“禁止抽烟”是常见标语。' },
        { qNum: 25, sentence: '她最近正在（  ），晚饭只吃一点儿水果和蔬菜。', answer: 'C', explanation: '少吃晚饭是为了“减肥”。' },
        { qNum: 26, sentence: '今天早上喝了冰牛奶，我的（  ）一直有点儿疼。', answer: 'D', explanation: '喝冰牛奶引起“肚子疼”。' },
        { qNum: 27, sentence: '爷爷虽然七十多岁了，但每天早上都去公园（  ）身体。', answer: 'A', explanation: '“锻炼身体”是固定动宾搭配。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '其实，最好的医生就是我们自己',
          B: '很多人一觉得身体不舒服，就习惯马上去医院打针吃药',
          C: '只要平时养成良好的生活习惯，很多疾病都是可以预防的',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 讲常见做法，A 用“其实”引出课文主题，C 解释原因。',
      },
    ],
    reading3: [
      {
        qNum: 41,
        passage: '科学研究发现，经常大笑对身体健康非常有益。笑不仅能让人心情放松、减轻压力，还能促进血液循环。有人甚至把大笑称为“不用花钱的良药”。所以，无论工作多忙，每天都别忘了给自己一个微笑。',
        question: '为什么说大笑是“不用花钱的良药”？',
        options: ['A 因为笑能让人变漂亮', 'B 因为笑能减轻压力、促进血液循环', 'C 因为医院里不卖这种药', 'D 因为笑能让人吃得更多'],
        answer: 1,
        explanation: '第二句直接说明笑的好处：“心情放松、减轻压力，还能促进血液循环”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['散步', '晚饭', '习惯', '以后', '去公园', '爷爷'],
        answer: '爷爷习惯晚饭以后去公园散步。',
        grammar: '主语 + 习惯 + 时间 + 地点 + 动词',
      },
      {
        qNum: 45,
        words: ['对', '抽烟', '非常', '身体', '有害'],
        answer: '抽烟对身体非常有害。',
        grammar: 'A 对 B 有害/有益',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '锻炼',
        pinyin: 'duànliàn',
        scene: '清晨的操场上，几个年轻人正在跑道上慢跑。',
        sample: '每天早上坚持锻炼，对我们的身体健康很有好处。',
        tip: '“锻炼”可带宾语（“锻炼身体”、“锻炼能力”），也可单独作谓语。',
      },
    ],
  },
  8: {
    listening: [
      {
        qNum: 8,
        type: 'mc',
        script: '女：你拍的这些照片真美，这是去哪儿旅游拍的？男：哪儿也没去，就是每天上下班路上拍的。其实生活中不缺少美，只是缺少发现美的眼睛。问：男的照片是在哪儿拍的？',
        options: ['A 著名的风景区', 'B 上下班的路上', 'C 学校的图书馆'],
        answer: 1,
        explanation: '男的明确说是“每天上下班路上拍的”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '阳光', pinyin: 'yángguāng', en: 'sunshine' },
        { key: 'B', word: '心情', pinyin: 'xīnqíng', en: 'mood' },
        { key: 'C', word: '发现', pinyin: 'fāxiàn', en: 'to discover' },
        { key: 'D', word: '巧克力', pinyin: 'qiǎokèlì', en: 'chocolate' },
        { key: 'E', word: '变化', pinyin: 'biànhuà', en: 'change' },
      ],
      questions: [
        { qNum: 23, sentence: '今天天气真好，温暖的（  ）照在身上，让人觉得特别舒服。', answer: 'A', explanation: '“温暖的阳光”符合句意。' },
        { qNum: 24, sentence: '几年没见，这座城市发生了翻天覆地的（  ）。', answer: 'E', explanation: '“发生变化”是固定搭配。' },
        { qNum: 25, sentence: '考试成绩出来了，她考了第一名，（  ）格外激动。', answer: 'B', explanation: '“心情激动”符合语境。' },
        { qNum: 26, sentence: '只要你细心观察，就会（  ）大自然中有很多有趣的现象。', answer: 'C', explanation: '“细心观察……发现现象”逻辑顺畅。' },
        { qNum: 27, sentence: '小朋友们过生日时，最喜欢吃蛋糕和（  ）。', answer: 'D', explanation: '“蛋糕和巧克力”均为甜食。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '只要我们放慢脚步，用心去感受',
          B: '其实，美就在我们身边的每一个角落',
          C: '就能看到许多平时忽略的风景',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 提出观点，A 用“只要”引出条件，C 用“就”承接结果。',
      },
    ],
    reading3: [
      {
        qNum: 35,
        passage: '在一次心理实验中，研究人员请两组人每天记录生活中的三件事。第一组记录遇到的烦恼，第二组记录值得感谢的小事。一个月后，第二组人不仅心情更快乐，睡眠质量也明显提高了。',
        question: '第二组人每天记录什么？',
        options: ['A 工作中的错误', 'B 遇到的烦恼', 'C 值得感谢的小事', 'D 每天的睡眠时间'],
        answer: 2,
        explanation: '文中明确说“第二组记录值得感谢的小事”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['缺少', '美', '生活中', '不', '眼睛', '只是', '缺少', '发现美的'],
        answer: '生活中不缺少美，只是缺少发现美的眼睛。',
        grammar: '名言结构：不……，只是……',
      },
      {
        qNum: 45,
        words: ['心情', '音乐', '听听', '放松', '能让', '轻音乐'],
        answer: '听听轻音乐能让心情放松。',
        grammar: '兼语句：主语 + 让 + 宾语 + 动词',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '积极',
        pinyin: 'jījí',
        scene: '课堂上，同学们都高高举起手，争着回答老师的问题。',
        sample: '课堂上，同学们都非常积极地举手回答问题。',
        tip: '“积极”作状语修饰动词时，常加结构助词“地”（积极地参加/回答）。',
      },
    ],
  },
  9: {
    listening: [
      {
        qNum: 9,
        type: 'mc',
        script: '女：这次比赛没拿到名次，我真有点儿灰心。男：别难过，失败是成功之母，阳光总在风雨后，总结经验下次一定行！问：男的在做什么？',
        options: ['A 批评女的', 'B 鼓励女的', 'C 向女的道歉'],
        answer: 1,
        explanation: '男的用“失败是成功之母，阳光总在风雨后”来安慰和鼓励女的。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '放弃', pinyin: 'fàngqì', en: 'to give up' },
        { key: 'B', word: '坚持', pinyin: 'jiānchí', en: 'to persist' },
        { key: 'C', word: '困难', pinyin: 'kùnnan', en: 'difficulty' },
        { key: 'D', word: '成功', pinyin: 'chénggōng', en: 'success' },
        { key: 'E', word: '勇敢', pinyin: 'yǒnggǎn', en: 'brave' },
      ],
      questions: [
        { qNum: 23, sentence: '无论遇到多大的（  ），我们都不应该失去希望。', answer: 'C', explanation: '“遇到困难”是固定动宾搭配。' },
        { qNum: 24, sentence: '他非常（  ），一个人救出了掉进河里的小孩。', answer: 'E', explanation: '救落水小孩体现“勇敢”。' },
        { qNum: 25, sentence: '学外语没有捷径，只有每天（  ）练习才能说得流利。', answer: 'B', explanation: '“坚持练习”符合句意。' },
        { qNum: 26, sentence: '离山顶只有一百米了，千万不要在这个时候（  ）！', answer: 'A', explanation: '快到山顶时不要“放弃”。' },
        { qNum: 27, sentence: '经过三年的努力，他们的实验终于取得了（  ）。', answer: 'D', explanation: '“取得成功”是固定搭配。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '但是，如果你能咬牙坚持下去，就会发现自己比想象中更强大',
          B: '人生的道路上，不可能总是一帆风顺',
          C: '每个人都会遇到挫折和失败',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 总说人生不会一帆风顺，C 具体说明会遇挫折，A 用“但是”转折鼓励坚持。',
      },
    ],
    reading3: [
      {
        qNum: 36,
        passage: '著名的科学家爱迪生在发明电灯的过程中，经历了上千次失败。有人嘲笑他：“你已经失败了一千多次，还是放弃吧。”爱迪生却笑着回答：“我没有失败，我只是成功地发现了一千多种不适合做灯丝的材料。”',
        question: '爱迪生对失败持什么态度？',
        options: ['A 觉得非常丢脸', 'B 打算立刻放弃', 'C 乐观积极，把失败看作经验', 'D 生气地批评了别人'],
        answer: 2,
        explanation: '爱迪生笑着说自己发现了不适合的材料，体现了乐观积极的态度。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['既然', '决定', '你', '了', '就', '不要', '轻易', '放弃'],
        answer: '既然你决定了，就不要轻易放弃。',
        grammar: '既然……，就…… 因果推论复句',
      },
      {
        qNum: 45,
        words: ['风雨', '阳光', '总在', '出现', '之后'],
        answer: '阳光总在风雨之后出现。',
        grammar: '主语 + 总 + 在……之后 + 动词',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '坚持',
        pinyin: 'jiānchí',
        scene: '下着小雨，一位运动员仍然在跑道上认真训练。',
        sample: '虽然下着雨，但是他仍然坚持在操场上跑步训练。',
        tip: '“坚持”后常接动词短语，如“坚持学习”、“坚持锻炼”。',
      },
    ],
  },
  10: {
    listening: [
      {
        qNum: 10,
        type: 'mc',
        script: '女：你觉得什么是幸福？男：对我来说，每天下班回家能吃到热腾腾的饭菜，和家人聊聊天，就是最大的幸福。问：男的认为什么是幸福？',
        options: ['A 赚很多钱', 'B 和家人一起吃饭聊天', 'C 每天不用上班'],
        answer: 1,
        explanation: '男的认为“吃到热腾腾的饭菜，和家人聊聊天”就是最大的幸福。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '标准', pinyin: 'biāozhǔn', en: 'standard' },
        { key: 'B', word: '满足', pinyin: 'mǎnzú', en: 'satisfied' },
        { key: 'C', word: '羡慕', pinyin: 'xiànmù', en: 'to envy / admire' },
        { key: 'D', word: '比较', pinyin: 'bǐjiào', en: 'to compare' },
        { key: 'E', word: '烦恼', pinyin: 'fánnǎo', en: 'worry / annoyance' },
      ],
      questions: [
        { qNum: 23, sentence: '每个人对幸福的（  ）都不一样，没必要拿自己和别人比。', answer: 'A', explanation: '“幸福的标准”符合课文主题。' },
        { qNum: 24, sentence: '知足常乐，懂得（  ）的人更容易感受到生活的快乐。', answer: 'B', explanation: '“知足”即懂得“满足”。' },
        { qNum: 25, sentence: '最近他工作压力很大，心里有很多（  ）。', answer: 'E', explanation: '压力大所以有很多“烦恼”。' },
        { qNum: 26, sentence: '不要总是拿自己的缺点去和别人的优点（  ）。', answer: 'D', explanation: '“拿 A 和 B 比较”是固定结构。' },
        { qNum: 27, sentence: '她有一份喜欢的工作，还有一个幸福的家庭，真让人（  ）。', answer: 'C', explanation: '美好的生活让人“羡慕”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，幸福其实是一种内心的感受，而不是外在的物质条件',
          B: '有的人虽然很有钱，却每天担心这担心那，过得并不快乐',
          C: '而有的人虽然生活普通，却因为家庭和睦而感到非常幸福',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B、C 对比两种人，A 用“因此”总结幸福的本质。',
      },
    ],
    reading3: [
      {
        qNum: 37,
        passage: '有一项调查显示，当人们的收入达到一定水平后，再增加收入并不会明显提升幸福感。真正决定一个人幸福感的，往往是良好的人际关系、健康的身体以及对生活的热爱。',
        question: '根据这项调查，什么真正决定一个人的幸福感？',
        options: ['A 银行里的存款', 'B 良好的人际关系和健康等', 'C 房子的大小', 'D 工作的职位高低'],
        answer: 1,
        explanation: '末句明确指出“良好的人际关系、健康的身体以及对生活的热爱”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['标准', '幸福的', '不相同', '每个人', '对', '都'],
        answer: '每个人对幸福的标准都不相同。',
        grammar: '主语 + 对 + 对象 + 的 + 看法/标准 + 都……',
      },
      {
        qNum: 45,
        words: ['容易', '满足的', '人', '更', '懂得', '快乐', '感到'],
        answer: '懂得满足的人更容易感到快乐。',
        grammar: '“的”字短语作主语 + 更 + 容易 + 动词',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '幸福',
        pinyin: 'xìngfú',
        scene: '一家三口围坐在餐桌前一起包饺子，大家有说有笑。',
        sample: '周末一家人聚在一起包饺子，他们感到非常幸福。',
        tip: '“幸福”可作形容词（“生活很幸福”），也可作名词（“追求幸福”）。',
      },
    ],
  },
  11: {
    listening: [
      {
        qNum: 11,
        type: 'mc',
        script: '女：你书架上怎么有这么多历史书？男：我从小就喜欢读历史，通过读历史书，可以了解过去发生的事情，还能学会很多做人的道理。问：男的为什么喜欢读历史书？',
        options: ['A 工作需要', 'B 可以了解过去并学会做人道理', 'C 朋友送了很多'],
        answer: 1,
        explanation: '男的提到“可以了解过去发生的事情，还能学会很多做人的道理”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '丰富', pinyin: 'fēngfù', en: 'rich / abundant' },
        { key: 'B', word: '知识', pinyin: 'zhīshi', en: 'knowledge' },
        { key: 'C', word: '习惯', pinyin: 'xíguàn', en: 'habit' },
        { key: 'D', word: '提高', pinyin: 'tígāo', en: 'to improve' },
        { key: 'E', word: '内容', pinyin: 'nèiróng', en: 'content' },
      ],
      questions: [
        { qNum: 23, sentence: '多读书不仅可以开阔眼界，还能（  ）我们的知识。', answer: 'A', explanation: '“丰富知识”是标准动宾搭配。' },
        { qNum: 24, sentence: '这本书虽然不厚，但是（  ）非常精彩，值得一读。', answer: 'E', explanation: '“内容精彩”符合语境。' },
        { qNum: 25, sentence: '每天晚上睡前看半个小时书，是他坚持了十年的好（  ）。', answer: 'C', explanation: '“坚持了十年的好习惯”。' },
        { qNum: 26, sentence: '通过大量阅读中文报纸，他的阅读水平（  ）得很快。', answer: 'D', explanation: '“水平提高得很快”。' },
        { qNum: 27, sentence: '书本是人类（  ）的宝库，我们要学会从中吸收营养。', answer: 'B', explanation: '“知识的宝库”是常见比喻。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，选择适合自己的“好书”比盲目多读书更重要',
          B: '现代社会每年出版的新书成千上万，质量却有好有坏',
          C: '如果读了内容不健康的书，反而会对思想产生不良影响',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 说明新书数量多但质量不一，C 讲坏书的危害，A 用“因此”建议选好书。',
      },
    ],
    reading3: [
      {
        qNum: 38,
        passage: '著名作家冰心曾说过九个字：“读书好，读好书，好读书。”这句话虽然简短，却包含了三层意思：首先，读书对人有好处；其次，要选择优秀的书籍来读；最后，要培养喜欢读书的兴趣和习惯。',
        question: '“好读书”中的“好”是什么意思？',
        options: ['A 很好', 'B 喜欢、爱好', 'C 容易', 'D 完成'],
        answer: 1,
        explanation: '文中最后解释：“要培养喜欢读书的兴趣和习惯”，此处“好(hào)”意为喜欢。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['不仅', '开阔', '读书', '眼界', '而且', '能', '能丰富知识'],
        answer: '读书不仅能开阔眼界，而且能丰富知识。',
        grammar: '不仅……，而且…… 递进复句',
      },
      {
        qNum: 45,
        words: ['把', '书架', '整齐地', '他', '摆在', '书', '上'],
        answer: '他把书整齐地摆在书架上。',
        grammar: '主语 + 把 + 宾语 + 状语（整齐地）+ 动词 + 在 + 处所',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '阅读',
        pinyin: 'yuèdú',
        scene: '安静的图书馆里，一位女生坐在靠窗的桌子旁认真地看书做笔记。',
        sample: '她每天下午都会去图书馆安静地阅读一个小时。',
        tip: '“阅读”比“看书”更书面，常搭配“阅读习惯”、“阅读能力”。',
      },
    ],
  },
  12: {
    listening: [
      {
        qNum: 12,
        type: 'mc',
        script: '男：你平时喜欢听音乐吗？女：非常喜欢，特别是工作累了的时候，听听轻音乐能让我很快安静下来。问：女的什么时候喜欢听轻音乐？',
        options: ['A 早上起床时', 'B 工作累了的时候', 'C 吃饭的时候'],
        answer: 1,
        explanation: '女的说“特别是工作累了的时候，听听轻音乐”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '著名', pinyin: 'zhùmíng', en: 'famous' },
        { key: 'B', word: '感动', pinyin: 'gǎndòng', en: 'moved / touched' },
        { key: 'C', word: '耐心', pinyin: 'nàixīn', en: 'patient / patience' },
        { key: 'D', word: '交流', pinyin: 'jiāoliú', en: 'to communicate' },
        { key: 'E', word: '尊重', pinyin: 'zūnzhòng', en: 'to respect' },
      ],
      questions: [
        { qNum: 23, sentence: '贝多芬是世界上最（  ）的音乐家之一。', answer: 'A', explanation: '“著名的音乐家”是固定搭配。' },
        { qNum: 24, sentence: '听了这个真实的故事，在场的观众都深受（  ）。', answer: 'B', explanation: '“深受感动”符合语境。' },
        { qNum: 25, sentence: '教小孩子学东西需要足够的（  ），不能随便发脾气。', answer: 'C', explanation: '教育孩子需要“耐心”。' },
        { qNum: 26, sentence: '每个人都有自己的生活方式，我们应该学会（  ）别人。', answer: 'E', explanation: '“尊重别人”符合礼貌和价值观。' },
        { qNum: 27, sentence: '语言是人们进行思想和感情（  ）的重要工具。', answer: 'D', explanation: '“思想和感情交流”搭配准确。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '然而，他并没有向命运低头，而是用心去感受音乐的节奏',
          B: '贝多芬在二十多岁时听力就开始逐渐下降，后来甚至完全失聪',
          C: '最终创作出了许多举世闻名的伟大作品',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 交代失聪背景，A 用“然而”转折写他的努力，C 用“最终”写成就。',
      },
    ],
    reading3: [
      {
        qNum: 39,
        passage: '很多人认为观察世界只能靠眼睛，其实，当我们闭上眼睛，用耳朵去听风吹树叶的声音，用鼻子去闻花草的香气，用心去感受身边人的温暖时，我们会发现一个更加丰富多彩的世界。',
        question: '这段话主要想表达什么？',
        options: ['A 眼睛看到的东西都是假的', 'B 应该用多种感官和心去感受世界', 'C 大自然里的花草很香', 'D 闭上眼睛走路更安全'],
        answer: 1,
        explanation: '文中强调除了眼睛，更要听、闻、用心去感受世界。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['感动', '被', '深深地', '观众们', '的', '演技', '他', '了'],
        answer: '观众们被他的演技深深地感动了。',
        grammar: '“被”字句 + 状语（深深地）+ 动词 + 了',
      },
      {
        qNum: 45,
        words: ['用心', '去', '世界的', '发现', '我们要', '美好'],
        answer: '我们要用心去发现世界的美好。',
        grammar: '方式状语（用心）+ 去 + 动词 + 宾语',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '尊重',
        pinyin: 'zūnzhòng',
        scene: '公交车上，一位年轻人站起来把座位让给旁边一位白发苍苍的老人。',
        sample: '尊重和照顾老人是中华民族的传统美德。',
        tip: '“尊重”常用搭配：尊重老人、尊重别人的意见、互相尊重。',
      },
    ],
  },
  13: {
    listening: [
      {
        qNum: 13,
        type: 'mc',
        script: '女：周末我打算带外国朋友去老舍茶馆看看京剧、喝喝茶。男：这个主意真不错，京剧是中国传统文化的重要代表，他们一定会喜欢的。问：女的周末打算带外国朋友去哪儿？',
        options: ['A 故宫博物院', 'B 老舍茶馆', 'C 长城'],
        answer: 1,
        explanation: '女的说打算带外国朋友“去老舍茶馆看看京剧、喝喝茶”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '京剧', pinyin: 'Jīngjù', en: 'Peking Opera' },
        { key: 'B', word: '表演', pinyin: 'biǎoyǎn', en: 'performance / to perform' },
        { key: 'C', word: '文化', pinyin: 'wénhuà', en: 'culture' },
        { key: 'D', word: '观众', pinyin: 'guānzhòng', en: 'audience' },
        { key: 'E', word: '传统', pinyin: 'chuántǒng', en: 'traditional / tradition' },
      ],
      questions: [
        { qNum: 23, sentence: '（  ）有两百多年的历史，是中国的国粹之一。', answer: 'A', explanation: '“京剧”有两百多年历史，是中国国粹。' },
        { qNum: 24, sentence: '演员们的（  ）非常精彩，赢得了全场热烈的掌声。', answer: 'B', explanation: '“表演非常精彩”符合语境。' },
        { qNum: 25, sentence: '春节是中国最重要的（  ）节日，家家户户都要团圆。', answer: 'E', explanation: '“传统节日”是固定搭配。' },
        { qNum: 26, sentence: '随着中国的开放，越来越多的外国人对中国（  ）产生了浓厚的兴趣。', answer: 'C', explanation: '“对中国文化产生兴趣”搭配恰当。' },
        { qNum: 27, sentence: '演出还没开始，剧场里就已经坐满了（  ）。', answer: 'D', explanation: '剧场里看演出的人是“观众”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，看京剧不仅能欣赏到优美的唱腔，还能了解到很多历史故事',
          B: '京剧的脸谱非常有特色，不同的颜色代表人物不同的性格',
          C: '比如红色通常表示忠勇，白色则往往代表奸诈',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 介绍脸谱颜色代表性格，C 举例说明红白脸谱，A 总结看京剧的收获。',
      },
    ],
    reading3: [
      {
        qNum: 40,
        passage: '中国人喝茶有几千年的历史了。茶不仅是一种健康的饮料，更形成了一种独特的茶文化。在老北京的茶馆里，人们常常一边喝着热茶，一边欣赏京剧或相声，既放松了身心，又增进了朋友之间的感情。',
        question: '在老北京茶馆里，人们通常做什么？',
        options: ['A 打篮球和跑步', 'B 喝茶、看京剧或相声', 'C 练习写毛笔字', 'D 买茶叶和茶具'],
        answer: 1,
        explanation: '文中明确提到“一边喝着热茶，一边欣赏京剧或相声”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['喝着', '爷爷', '京剧', '茶', '喜欢', '看'],
        answer: '爷爷喜欢喝着茶看京剧。',
        grammar: '动词1 + 着 + 宾语1 + 动词2 + 宾语2（伴随状态）',
      },
      {
        qNum: 45,
        words: ['对', '感兴趣', '中国', '他', '传统文化', '非常'],
        answer: '他对中国传统文化非常感兴趣。',
        grammar: 'A 对 B（非常）感兴趣',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '精彩',
        pinyin: 'jīngcǎi',
        scene: '舞台上几位京剧演员正在表演，台下的观众都在用力鼓掌。',
        sample: '演员们的京剧表演非常精彩，观众们都热烈地鼓掌。',
        tip: '“精彩”常用来形容表演、比赛、演讲、电影、内容等。',
      },
    ],
  },
  14: {
    listening: [
      {
        qNum: 14,
        type: 'mc',
        script: '女：去超市买东西最好自己带布袋子，少用塑料袋。男：你说得对，塑料袋很难自然分解，对环境污染特别严重。问：他们为什么建议少用塑料袋？',
        options: ['A 塑料袋太贵了', 'B 塑料袋容易破', 'C 塑料袋严重污染环境'],
        answer: 2,
        explanation: '男的指出“塑料袋很难自然分解，对环境污染特别严重”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '污染', pinyin: 'wūrǎn', en: 'pollution' },
        { key: 'B', word: '节约', pinyin: 'jiéyuē', en: 'to save / economize' },
        { key: 'C', word: '塑料袋', pinyin: 'sùliàodài', en: 'plastic bag' },
        { key: 'D', word: '保护', pinyin: 'bǎohù', en: 'to protect' },
        { key: 'E', word: '垃圾', pinyin: 'lājī', en: 'garbage / trash' },
      ],
      questions: [
        { qNum: 23, sentence: '地球是我们共同的家园，每个人都应该（  ）环境。', answer: 'D', explanation: '“保护环境”是固定搭配。' },
        { qNum: 24, sentence: '随手关灯、关水龙头，从小事做起（  ）能源。', answer: 'B', explanation: '“节约能源”符合句意。' },
        { qNum: 25, sentence: '请把（  ）分类放进不同的桶里，不要乱扔。', answer: 'E', explanation: '“垃圾分类”是环保常用语。' },
        { qNum: 26, sentence: '工厂排放的废水严重（  ）了附近的河流。', answer: 'A', explanation: '废水“污染河流”符合逻辑。' },
        { qNum: 27, sentence: '现在很多超市不再免费提供（  ），鼓励大家自带购物袋。', answer: 'C', explanation: '超市不再免费提供“塑料袋”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，低碳出行已经成为越来越多现代人的选择',
          B: '随着私家车数量的不断增加，城市空气污染和交通堵塞问题越来越严重',
          C: '如果短距离出行能多骑自行车或乘坐公交车，就能大大减少废气排放',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 提出汽车增多带来的问题，C 提出绿色出行方案，A 总结趋势。',
      },
    ],
    reading3: [
      {
        qNum: 41,
        passage: '水是生命之源。虽然地球表面有百分之七十左右被水覆盖，但其中可以直接饮用的淡水资源却非常有限。近年来，随着人口增长和工业发展，许多地区出现了严重的缺水问题。因此，节约用水不仅是个人美德，更是全人类的责任。',
        question: '根据这段话，下列哪项正确？',
        options: ['A 地球上所有的水都能直接喝', 'B 可直接饮用的淡水资源很有限', 'C 工业发展解决了缺水问题', 'D 地球表面只有百分之三十是水'],
        answer: 1,
        explanation: '文中明确提到“可以直接饮用的淡水资源却非常有限”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['把', '扔进', '请', '垃圾桶', '垃圾', '里'],
        answer: '请把垃圾扔进垃圾桶里。',
        grammar: '祈使句 + 把 + 宾语 + 动词 + 趋向补语',
      },
      {
        qNum: 45,
        words: ['地球', '责任', '保护', '每个人的', '是', '环境'],
        answer: '保护地球环境是每个人的责任。',
        grammar: '动宾短语作主语 + 是 + 名词短语',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '节约',
        pinyin: 'jiéyuē',
        scene: '洗手池上方贴着“节约用水”的标语，小朋友洗完手正仔细关紧水龙头。',
        sample: '洗完手后及时关紧水龙头，这是节约用水的好习惯。',
        tip: '“节约”常接名词宾语：节约用水、节约时间、节约用电、节约粮食。',
      },
    ],
  },
  15: {
    listening: [
      {
        qNum: 15,
        type: 'mc',
        script: '女：我们家孩子特别不爱写作业，每天都得我催好几遍。男：教育孩子不能光靠催，要多鼓励、多表扬，帮他找到学习的乐趣。问：男的认为应该怎么教育孩子？',
        options: ['A 每天多催几遍', 'B 多鼓励和表扬孩子', 'C 不让孩子写作业'],
        answer: 1,
        explanation: '男的建议“要多鼓励、多表扬，帮他找到学习的乐趣”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '鼓励', pinyin: 'gǔlì', en: 'to encourage' },
        { key: 'B', word: '表扬', pinyin: 'biǎoyáng', en: 'to praise' },
        { key: 'C', word: '批评', pinyin: 'pīpíng', en: 'to criticize' },
        { key: 'D', word: '独立', pinyin: 'dúlì', en: 'independent' },
        { key: 'E', word: '骄傲', pinyin: 'jiāo’ào', en: 'proud / arrogant' },
      ],
      questions: [
        { qNum: 23, sentence: '父母应该多（  ）孩子自己解决问题，培养他们的独立能力。', answer: 'A', explanation: '“鼓励孩子自己解决问题”符合句意。' },
        { qNum: 24, sentence: '他因为拾金不昧，受到了学校老师的公开（  ）。', answer: 'B', explanation: '拾金不昧应该受到“表扬”。' },
        { qNum: 25, sentence: '取得一点成绩就（  ）自满，是很难继续进步的。', answer: 'E', explanation: '“骄傲自满”是固定成语搭配。' },
        { qNum: 26, sentence: '上大学以后，他学会了（  ）生活，不再事事依赖父母。', answer: 'D', explanation: '“独立生活”符合语境。' },
        { qNum: 27, sentence: '孩子做错了事，家长应该耐心讲道理，而不是一味地（  ）。', answer: 'C', explanation: '“耐心讲道理”与“一味地批评”形成对比。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '其实，父母才是孩子最好的老师',
          B: '很多家长总希望孩子能养成爱读书、讲礼貌的好习惯',
          C: '如果父母自己每天都在玩手机，孩子又怎么可能安心看书呢',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 提出家长的期望，A 点明父母榜样作用，C 用反问举例说明。',
      },
    ],
    reading3: [
      {
        qNum: 35,
        passage: '在教育孩子的过程中，表扬和批评都是一门艺术。当孩子取得进步时，及时的表扬能增强他们的自信心；但表扬也要具体，比如夸他“这次写字比上次工整多了”，而不是笼统地说“你真聪明”。',
        question: '作者认为表扬孩子时应该注意什么？',
        options: ['A 越笼统越好', 'B 尽量少表扬孩子', 'C 要及时并且具体', 'D 只能夸孩子聪明'],
        answer: 2,
        explanation: '文中指出“及时的表扬……但表扬也要具体”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['骄傲', '成绩', '不要', '有点儿', '就', '取得了'],
        answer: '取得了有点儿成绩就不要骄傲。',
        grammar: '条件/承接句：动词短语 + 就 + 不要……',
      },
      {
        qNum: 45,
        words: ['独立', '培养', '父母', '应该', '孩子的', '能力'],
        answer: '父母应该培养孩子的独立能力。',
        grammar: '主语 + 应该 + 动词 + 定语 + 宾语',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '表扬',
        pinyin: 'biǎoyáng',
        scene: '老师微笑着把奖状递给一位小学生，同学们在旁边鼓掌。',
        sample: '因为这次考试进步很大，老师在班里表扬了他。',
        tip: '“表扬”是及物动词，可直接带人作宾语（“表扬他”）。',
      },
    ],
  },
  16: {
    listening: [
      {
        qNum: 16,
        type: 'mc',
        script: '男：你每天下班后都去健身房吗？女：一周去三次吧。我觉得运动不仅能锻炼身体，还能让人忘掉工作中的烦恼，生活变得更有活力。问：女的认为运动有什么好处？',
        options: ['A 可以多认识新朋友', 'B 锻炼身体并让人更有活力', 'C 能省下不少钱'],
        answer: 1,
        explanation: '女的说运动“不仅能锻炼身体，还能让人忘掉工作中的烦恼，生活变得更有活力”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '安排', pinyin: 'ānpái', en: 'to arrange' },
        { key: 'B', word: '幽默', pinyin: 'yōumò', en: 'humorous' },
        { key: 'C', word: '改善', pinyin: 'gǎishàn', en: 'to improve' },
        { key: 'D', word: '态度', pinyin: 'tàidu', en: 'attitude' },
        { key: 'E', word: '丰富', pinyin: 'fēngfù', en: 'to enrich / rich' },
      ],
      questions: [
        { qNum: 23, sentence: '面对生活中的挫折，乐观的（  ）往往能帮我们渡过难关。', answer: 'D', explanation: '“乐观的态度”是固定搭配。' },
        { qNum: 24, sentence: '合理（  ）时间，能让我们在工作和生活之间找到平衡。', answer: 'A', explanation: '“合理安排时间”符合语境。' },
        { qNum: 25, sentence: '多参加一些社区活动，可以（  ）我们的业余生活。', answer: 'E', explanation: '“丰富业余生活”是标准搭配。' },
        { qNum: 26, sentence: '这几年，村里的交通和住房条件都得到了极大的（  ）。', answer: 'C', explanation: '“条件得到改善”是固定搭配。' },
        { qNum: 27, sentence: '生活中有一点儿（  ）感，能化解很多尴尬和矛盾。', answer: 'B', explanation: '“幽默感”是固定名词短语。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，学会放下过去的不愉快，才能更好地享受眼前的生活',
          B: '生活中难免会遇到一些不如意的事情',
          C: '如果总是反复去想那些不开心的事，只会让自己更加痛苦',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 提出生活会有不如意，C 讲沉溺于不开心的后果，A 得出豁达生活的结论。',
      },
    ],
    reading3: [
      {
        qNum: 36,
        passage: '有人说，生活就像一面镜子，你对它笑，它就对你笑；你对它哭，它也对你哭。虽然我们无法改变生活中发生的所有事情，但我们可以选择用什么样的心情去面对它们。保持积极的心态，生活就会变得越来越美好。',
        question: '作者为什么把生活比作一面镜子？',
        options: ['A 因为生活很透明', 'B 因为你的态度决定了生活的样子', 'C 因为镜子能照出人的缺点', 'D 因为每天都要照镜子'],
        answer: 1,
        explanation: '“你对它笑，它就对你笑；你对它哭，它也对你哭”，说明人的心态决定生活的反馈。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['越来越', '我们的', '会', '美好', '生活', '变得'],
        answer: '我们的生活会变得越来越美好。',
        grammar: '主语 + 会 + 变得 + 越来越 + 形容词',
      },
      {
        qNum: 45,
        words: ['关系', '改善', '夫妻', '了', '彼此的', '通过沟通'],
        answer: '夫妻通过沟通改善了彼此的关系。',
        grammar: '主语 + 通过 + 方式 + 动词 + 了 + 宾语',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '丰富',
        pinyin: 'fēngfù',
        scene: '周末社区活动中心里，有人在写书法，有人在打乒乓球，还有人在下象棋。',
        sample: '周末社区里的活动非常丰富，大家玩得很开心。',
        tip: '“丰富”既可作形容词（“活动很丰富”），也可作动词（“丰富生活”）。',
      },
    ],
  },
  17: {
    listening: [
      {
        qNum: 17,
        type: 'mc',
        script: '女：听说这个周末动物园有大熊猫宝宝见面会，我们带孩子去看看吧！男：太好了，顺便还可以给孩子讲讲保护野生动物的重要性。问：他们周末打算带孩子去哪儿？',
        options: ['A 植物园', 'B 动物园', 'C 科技馆'],
        answer: 1,
        explanation: '女的提议去“动物园”看大熊猫宝宝。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '森林', pinyin: 'sēnlín', en: 'forest' },
        { key: 'B', word: '动物', pinyin: 'dòngwù', en: 'animal' },
        { key: 'C', word: '植物', pinyin: 'zhíwù', en: 'plant' },
        { key: 'D', word: '自然', pinyin: 'zìrán', en: 'nature' },
        { key: 'E', word: '海洋', pinyin: 'hǎiyáng', en: 'ocean' },
      ],
      questions: [
        { qNum: 23, sentence: '人类应该学会与大（  ）和谐相处，而不是一味地索取。', answer: 'D', explanation: '“与大自然和谐相处”是固定表达。' },
        { qNum: 24, sentence: '（  ）被称为“地球之肺”，对调节气候起着重要作用。', answer: 'A', explanation: '“森林”被称为地球之肺。' },
        { qNum: 25, sentence: '地球上约百分之七十一的面积被（  ）覆盖着。', answer: 'E', explanation: '地球表面71%被“海洋”覆盖。' },
        { qNum: 26, sentence: '春天到了，公园里的各种（  ）都发出了嫩绿的新芽。', answer: 'C', explanation: '发出新芽的是“植物”。' },
        { qNum: 27, sentence: '由于生态环境遭到破坏，许多珍稀野生（  ）的数量正在减少。', answer: 'B', explanation: '“珍稀野生动物”是固定名词短语。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '然而，随着城市化进程的加快，人们离大自然越来越远',
          B: '其实，多去户外走走，呼吸新鲜空气，对身心健康非常有好处',
          C: '人类本来就是大自然的一部分',
        },
        answer: ['C', 'A', 'B'],
        explanation: 'C 说明人与自然的关系，A 用“然而”转折写现实距离，B 用“其实”提出回归自然的建议。',
      },
    ],
    reading3: [
      {
        qNum: 37,
        passage: '大熊猫是中国的国宝，它们主要生活在中国四川、陕西和甘肃的山区竹林里。大熊猫虽然看起来胖胖的、走起路来慢悠悠的，但其实它们非常擅长爬树和游泳。为了保护大熊猫，中国建立了许多自然保护区。',
        question: '关于大熊猫，下列哪项正确？',
        options: ['A 它们不会游泳', 'B 它们主要生活在北方草原', 'C 它们擅长爬树和游泳', 'D 它们走起路来非常快'],
        answer: 2,
        explanation: '文中明确提到“其实它们非常擅长爬树和游泳”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['和谐', '应该', '自然', '人类', '与', '相处'],
        answer: '人类应该与自然和谐相处。',
        grammar: 'A 与 B 和谐相处',
      },
      {
        qNum: 45,
        words: ['被', '面积', '覆盖着', '海洋', '地球的大部分'],
        answer: '地球的大部分面积被海洋覆盖着。',
        grammar: '“被”字句：受事 + 被 + 施事 + 动词 + 着',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '森林',
        pinyin: 'sēnlín',
        scene: '阳光穿过高大的树木照进绿色的树林里，几只小鸟停在树枝上。',
        sample: '这片森林里有很多高大的树木，空气非常新鲜。',
        tip: '“森林”常用搭配：原始森林、保护森林、森林公园。',
      },
    ],
  },
  18: {
    listening: [
      {
        qNum: 18,
        type: 'mc',
        script: '女：现在出门真方便，不用带钱包，只要带一部手机，坐地铁、买东西、吃饭全都能解决。男：是啊，科技的发展确实极大地改变了我们的生活方式。问：他们主要在谈论什么？',
        options: ['A 手机的价格', 'B 科技给生活带来的便利', 'C 坐地铁的路线'],
        answer: 1,
        explanation: '对话围绕手机支付方便和“科技的发展改变了生活方式”展开。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '科技', pinyin: 'kējì', en: 'science & technology' },
        { key: 'B', word: '方便', pinyin: 'fāngbiàn', en: 'convenient' },
        { key: 'C', word: '网络', pinyin: 'wǎngluò', en: 'internet / network' },
        { key: 'D', word: '信息', pinyin: 'xìnxī', en: 'information' },
        { key: 'E', word: '速度', pinyin: 'sùdù', en: 'speed' },
      ],
      questions: [
        { qNum: 23, sentence: '随着（  ）的进步，人工智能已经走进了普通人的生活。', answer: 'A', explanation: '“科技的进步”是固定搭配。' },
        { qNum: 24, sentence: '中国高铁的（  ）非常快，从北京到上海只需要四个多小时。', answer: 'E', explanation: '高铁运行“速度非常快”。' },
        { qNum: 25, sentence: '现在通过（  ），我们在家里就能上世界各地名校的公开课。', answer: 'C', explanation: '“通过网络”符合线上学习语境。' },
        { qNum: 26, sentence: '互联网时代，我们每天都能接收到大量的新鲜（  ）。', answer: 'D', explanation: '“接收信息”是固定动宾搭配。' },
        { qNum: 27, sentence: '附近新开了一家大型超市，以后买东西就（  ）多了。', answer: 'B', explanation: '家门口有超市购物“方便多了”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '但是，过度依赖手机也会减少人与人之间面对面的交流',
          B: '智能手机和互联网让我们的工作和生活效率大大提高',
          C: '因此，在享受科技便利的同时，我们也要学会合理使用电子产品',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 讲科技的好处，A 用“但是”转折讲弊端，C 得出合理使用的结论。',
      },
    ],
    reading3: [
      {
        qNum: 38,
        passage: '移动支付在中国已经非常普及。无论是大型商场，还是路边的早点摊，甚至菜市场里卖菜的老人，都会在摊位前放一张二维码。顾客只要用手机扫一扫，几秒钟就能完成付款，既不用担心找零钱，也不用害怕收到假钞。',
        question: '移动支付有什么优点？',
        options: ['A 买东西全部免费', 'B 不用找零钱，也不怕假钞', 'C 只能在大型商场使用', 'D 不需要连接网络'],
        answer: 1,
        explanation: '文中末句明确说“既不用担心找零钱，也不用害怕收到假钞”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['改变了', '人们的', '互联网', '生活方式', '极大地'],
        answer: '互联网极大地改变了人们的生活方式。',
        grammar: '主语 + 状语（极大地）+ 动词 + 了 + 宾语',
      },
      {
        qNum: 45,
        words: ['速度', '发展', '快', '得', '科技', '现代', '非常'],
        answer: '现代科技发展得非常快。',
        grammar: '主语 + 动词 + 得 + 程度补语',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '联系',
        pinyin: 'liánxì',
        scene: '一位留学生正在用笔记本电脑和远方的父母进行视频通话，双方都在挥手微笑。',
        sample: '现在网络非常方便，她经常通过视频电话和父母联系。',
        tip: '“联系”可用作动词（“跟朋友联系”）或名词（“保持联系”）。',
      },
    ],
  },
  19: {
    listening: [
      {
        qNum: 19,
        type: 'mc',
        script: '女：妈，您做的红烧肉真香，还是小时候的味道！男：你喜欢就多吃点儿，在外地工作平时吃不到家里的饭菜。问：说话人最可能是什么关系？',
        options: ['A 老师和学生', 'B 母亲和女儿', 'C 医生和病人'],
        answer: 1,
        explanation: '女的叫“妈”，长辈说“在外地工作平时吃不到家里的饭菜”，是母女关系。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '味道', pinyin: 'wèidao', en: 'taste / flavor' },
        { key: 'B', word: '酸', pinyin: 'suān', en: 'sour' },
        { key: 'C', word: '辣', pinyin: 'là', en: 'spicy' },
        { key: 'D', word: '咸', pinyin: 'xián', en: 'salty' },
        { key: 'E', word: '尝', pinyin: 'cháng', en: 'to taste' },
      ],
      questions: [
        { qNum: 23, sentence: '这道菜刚做好，你快来（  ）一尝怎么样。', answer: 'E', explanation: '“尝一尝”是动词重叠表示尝试。' },
        { qNum: 24, sentence: '四川菜和湖南菜最大的特点就是又麻又（  ）。', answer: 'C', explanation: '川菜、湘菜以“辣”闻名。' },
        { qNum: 25, sentence: '这个汤里盐放得太多了，喝起来有点儿（  ）。', answer: 'D', explanation: '盐放多了味道“咸”。' },
        { qNum: 26, sentence: '人生就像一杯茶，有苦也有甜，每一种（  ）都值得细细体会。', answer: 'A', explanation: '苦、甜属于不同的“味道”。' },
        { qNum: 27, sentence: '这几个橘子还没熟透，吃起来特别（  ）。', answer: 'B', explanation: '没熟透的橘子味道“酸”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '其实，人生也是如此，酸甜苦辣样样都有，才算完整',
          B: '做菜的时候，如果只放糖或者只放盐，味道肯定不好吃',
          C: '只有把各种调料搭配在一起，才能做出美味的佳肴',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B、C 讲做菜调味，A 由做菜引申到人生的“酸甜苦辣”。',
      },
    ],
    reading3: [
      {
        qNum: 39,
        passage: '中国有句俗语叫“民以食为天”，可见饮食在中国文化中的重要地位。由于中国地域辽阔，不同地方的饮食习惯也有很大差异，比如“南甜北咸，东辣西酸”。无论你走到哪里，品尝当地的特色小吃都是了解当地文化最好的方式之一。',
        question: '根据这段话，了解当地文化最好的方式之一是什么？',
        options: ['A 学习当地方言', 'B 品尝当地特色小吃', 'C 参观当地博物馆', 'D 买当地的衣服'],
        answer: 1,
        explanation: '末句明确指出“品尝当地的特色小吃都是了解当地文化最好的方式之一”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['放得', '这道菜', '咸了', '盐', '有点儿', '太多'],
        answer: '这道菜盐放得太多，有点儿咸了。',
        grammar: '主语 + 宾语 + 动词 + 得 + 程度补语',
      },
      {
        qNum: 45,
        words: ['人生', '有甜', '就像', '有苦', '一杯茶'],
        answer: '人生就像一杯茶，有苦有甜。',
        grammar: '比喻句：A 就像 B',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '味道',
        pinyin: 'wèidao',
        scene: '妈妈刚端出一盘热气腾腾的饺子，孩子夹起一个放进嘴里，竖起大拇指。',
        sample: '妈妈包的饺子味道好极了，我一口气吃了二十个。',
        tip: '“味道”既可指食物的滋味，也可比喻生活的感受（“生活的味道”）。',
      },
    ],
  },
  20: {
    listening: [
      {
        qNum: 20,
        type: 'mc',
        script: '女：这次去云南旅游，本来打算去玉龙雪山，结果遇到大雨没去成，真遗憾。男：旅行中难免会有小遗憾，其实沿途的古城和风景也很美啊！问：男的认为旅行中最重要的是什么？',
        options: ['A 必须去所有计划的景点', 'B 享受沿途的风景', 'C 天气一定要晴朗'],
        answer: 1,
        explanation: '男的安慰她“其实沿途的古城和风景也很美”，呼应本课“路上的风景”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '风景', pinyin: 'fēngjǐng', en: 'scenery / landscape' },
        { key: 'B', word: '出发', pinyin: 'chūfā', en: 'to set off / depart' },
        { key: 'C', word: '导游', pinyin: 'dǎoyóu', en: 'tour guide' },
        { key: 'D', word: '目的地', pinyin: 'mùdìdì', en: 'destination' },
        { key: 'E', word: '顺利', pinyin: 'shùnlì', en: 'smooth / successful' },
      ],
      questions: [
        { qNum: 23, sentence: '明天早上六点我们在学校门口集合，准时（  ）。', answer: 'B', explanation: '集合后“准时出发”。' },
        { qNum: 24, sentence: '桂林山水甲天下，那里的自然（  ）美得像一幅画。', answer: 'A', explanation: '“自然风景”是固定搭配。' },
        { qNum: 25, sentence: '这次旅行非常（  ），飞机没有晚点，天气也特别好。', answer: 'E', explanation: '没有晚点、天气好说明旅行“顺利”。' },
        { qNum: 26, sentence: '经过五个小时的车程，我们终于到达了（  ）。', answer: 'D', explanation: '“到达目的地”是固定搭配。' },
        { qNum: 27, sentence: '那位（  ）不仅知识丰富，而且非常热情，一路上给我们讲了很多故事。', answer: 'C', explanation: '带团讲解的人是“导游”。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，不要只顾着赶路，记得停下来欣赏身边的美景',
          B: '人生就像一场长途旅行',
          C: '在乎的不是目的地，而是沿途的风景以及看风景的心情',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 提出人生如旅行，C 点明名言核心，A 得出欣赏身边美景的建议。',
      },
    ],
    reading3: [
      {
        qNum: 42,
        passage: '很多人旅游喜欢“赶景点”，一天之内要跑五六个地方，每到一个地方就匆匆忙忙拍几张照片，然后立刻赶往下一个地方。这样的旅行虽然去的地方多，但往往让人觉得非常累，根本没有时间真正体会当地的风土人情。',
        question: '作者对“赶景点”式的旅游有什么看法？',
        options: ['A 非常值得推荐', 'B 既省钱又轻松', 'C 让人很累且无法真正体会当地文化', 'D 能拍出最美的照片'],
        answer: 2,
        explanation: '末句指出“让人觉得非常累，根本没有时间真正体会当地的风土人情”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['风景', '沿途的', '美丽的', '吸引', '被', '我们', '深深地', '了'],
        answer: '我们被沿途美丽的风景深深地吸引了。',
        grammar: '“被”字句：受事 + 被 + 施事 + 状语 + 动词 + 了',
      },
      {
        qNum: 45,
        words: ['目的地', '终于', '三个小时的', '飞行', '到达了', '经过'],
        answer: '经过三个小时的飞行，终于到达了目的地。',
        grammar: '介词短语（经过……）+ 副词（终于）+ 动词 + 宾语',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '出发',
        pinyin: 'chūfā',
        scene: '清晨，背着登山包的一家人站在家门口，精神饱满地准备去郊外旅游。',
        sample: '周末一大早，全家人就高高兴兴地背着包出发去爬山了。',
        tip: '“出发”是不及物动词，不能直接带地点宾语（应说“出发去北京”，不说“出发北京”）。',
      },
    ],
  },
  21: {
    listening: [
      {
        qNum: 1,
        type: 'tf',
        script: '不管做什么事情，光有热情是不够的，还需要有科学的方法和坚持不懈的努力，这样才能取得最后的成功。',
        statement: '只要有热情就一定能成功。',
        answer: false,
        explanation: '录音说“光有热情是不够的，还需要有科学的方法和坚持不懈的努力”。',
      },
      {
        qNum: 2,
        type: 'tf',
        script: '随着人们生活水平的提高，越来越多的人开始注重健康饮食，平时尽量少吃油炸食品，多吃新鲜的蔬菜和水果。',
        statement: '现在人们越来越重视健康饮食了。',
        answer: true,
        explanation: '与录音内容一致。',
      },
      {
        qNum: 10,
        type: 'mc',
        script: '女：请问去国家图书馆怎么走？男：您沿着这条路一直往前走，到第二个红绿灯路口往右转，走两百米就能看见了，就在马路对面。问：去国家图书馆应该怎么走？',
        options: ['A 第一个路口左转', 'B 第二个红绿灯右转', 'C 一直往左走两百米'],
        answer: 1,
        explanation: '男的指路说“到第二个红绿灯路口往右转”。',
      },
      {
        qNum: 21,
        type: 'mc',
        script: '男：你这件毛衣颜色真好看，在哪儿买的？女：不是买的，是我妈妈亲手给我织的。虽然款式不是最流行的，但我觉得特别温暖。问：关于这件毛衣，下列哪项正确？',
        options: ['A 在网上打折时买的', 'B 是女的妈妈织的', 'C 款式非常流行'],
        answer: 1,
        explanation: '女的明确说“是我妈妈亲手给我织的”。',
      },
    ],
    reading1: {
      bank: [
        { key: 'A', word: '究竟', pinyin: 'jiūjìng', en: 'actually / on earth' },
        { key: 'B', word: '遗憾', pinyin: 'yíhàn', en: 'regret / pity' },
        { key: 'C', word: '按照', pinyin: 'ànzhào', en: 'according to' },
        { key: 'D', word: '适应', pinyin: 'shìyìng', en: 'to adapt to' },
        { key: 'E', word: '不仅', pinyin: 'bùjǐn', en: 'not only' },
      ],
      questions: [
        { qNum: 23, sentence: '刚到北京留学时，他对这里的气候和饮食还不太（  ）。', answer: 'D', explanation: '“适应气候和饮食”是固定搭配。' },
        { qNum: 24, sentence: '请大家（  ）表格上的要求填写个人信息。', answer: 'C', explanation: '“按照要求填写”符合语境。' },
        { qNum: 25, sentence: '这次比赛因为生病没能参加，他心里感到非常（  ）。', answer: 'B', explanation: '错过比赛感到“遗憾”。' },
        { qNum: 26, sentence: '大家都很好奇，这件事（  ）是怎么发生的。', answer: 'A', explanation: '“究竟”用于疑问句中加强语气。' },
        { qNum: 27, sentence: '学习汉语（  ）要多听多说，而且要多读多写。', answer: 'E', explanation: '“不仅……而且……”递进关联词。' },
      ],
    },
    reading2: [
      {
        qNum: 31,
        items: {
          A: '因此，遇到问题时先冷静下来分析原因，往往能找到更好的解决办法',
          B: '人在生气或着急的时候，很容易做出错误的决定',
          C: '等情绪平静以后，又会为自己的冲动感到后悔',
        },
        answer: ['B', 'C', 'A'],
        explanation: 'B 提出生气易做错决定，C 承接说明事后会后悔，A 得出冷静分析的结论。',
      },
      {
        qNum: 32,
        items: {
          A: '它不仅能帮我们记录生活中的点点滴滴',
          B: '写日记是一种非常好的习惯',
          C: '还能在无形中提高我们的语言表达和写作能力',
        },
        answer: ['B', 'A', 'C'],
        explanation: 'B 提出中心句“写日记是好习惯”，A、C 用“不仅……还能……”展开说明好处。',
      },
    ],
    reading3: [
      {
        qNum: 35,
        passage: '很多人喜欢在睡前看手机，觉得这样可以放松一下。但科学研究表明，手机屏幕发出的蓝光会抑制人体褪黑素的分泌，让人更难进入深度睡眠。因此，为了保证第二天的精力，睡前半小时最好把手机放在一边。',
        question: '睡前看手机会带来什么影响？',
        options: ['A 让人更快睡着', 'B 影响深度睡眠质量', 'C 提高第二天的工作效率', 'D 保护眼睛视力'],
        answer: 1,
        explanation: '文中指出蓝光会“让人更难进入深度睡眠”。',
      },
      {
        qNum: 42,
        passage: '“读万卷书，行万里路”是中国人常说的一句话。读书让我们在有限的时间里学习前人的智慧，而旅行则让我们亲眼去看世界的多样与广阔。把读书和旅行结合起来，一个人就能拥有更加开阔的胸怀和更加深刻的人生体验。',
        question: '这段话主要想告诉我们什么？',
        options: ['A 旅行比读书更重要', 'B 读书和旅行相结合对人很有益', 'C 每个人必须走一万里路', 'D 读书太浪费时间了'],
        answer: 1,
        explanation: '末句总结“把读书和旅行结合起来，一个人就能拥有更加开阔的胸怀和更加深刻的人生体验”。',
      },
    ],
    writing1: [
      {
        qNum: 44,
        words: ['把', '护照', '放进', '他', '包里', '小心翼翼地', '了'],
        answer: '他小心翼翼地把护照放进了包里。',
        grammar: '主语 + 状语 + 把 + 宾语 + 动词 + 进 + 处所',
      },
      {
        qNum: 45,
        words: ['适应', '新环境', '很快就', '她', '的', '了', '这里'],
        answer: '她很快就适应了这里的新环境。',
        grammar: '主语 + 副词（很快）+ 就 + 动词 + 了 + 宾语',
      },
      {
        qNum: 46,
        words: ['是否', '取决于', '努力', '成功', '你', '坚持'],
        answer: '成功取决于你是否坚持努力。',
        grammar: 'A 取决于 B（A depends on B）',
      },
    ],
    writing2: [
      {
        qNum: 49,
        keyword: '顺利',
        pinyin: 'shùnlì',
        scene: '会议室里，两位商务人士面带微笑正在握手签约。',
        sample: '经过双方的共同努力，这次合作谈得非常顺利。',
        tip: '“顺利”可作谓语（“工作很顺利”）或状语（“顺利地完成了任务”）。',
      },
      {
        qNum: 50,
        keyword: '遗憾',
        pinyin: 'yíhàn',
        scene: '火车站台上，火车刚刚开走，一位背着包跑来的旅客停下脚步看着远去的列车。',
        sample: '他晚到了两分钟，没赶上这趟火车，感到非常遗憾。',
        tip: '“遗憾”既可作形容词（“很遗憾”），也可作名词（“留下遗憾”）。',
      },
    ],
  },
};

export const HSK30_VOCAB_CARDS: Hsk30VocabCard[] = [
  { hanzi: '浪漫', pinyin: 'làngmàn', pos: '形容词 Adj.', en: 'romantic', lesson: 'L1', band: 'Band 4', example: '他们俩在海边度过了一个浪漫的周末。', exEn: 'The two of them spent a romantic weekend by the sea.' },
  { hanzi: '幽默', pinyin: 'yōumò', pos: '形容词 Adj.', en: 'humorous', lesson: 'L2', band: 'Band 4', example: '张老师说话很幽默，大家都喜欢上他的课。', exEn: 'Teacher Zhang speaks humorously; everyone likes his class.' },
  { hanzi: '印象', pinyin: 'yìnxiàng', pos: '名词 Noun', en: 'impression', lesson: 'L3', band: 'Band 4', example: '北京的胡同给我留下了非常深刻的印象。', exEn: 'Beijing’s hutongs left a very deep impression on me.' },
  { hanzi: '积累', pinyin: 'jīlěi', pos: '动词 Verb', en: 'to accumulate', lesson: 'L4', band: 'Band 4', example: '学习语言需要每天一点一滴地积累词汇。', exEn: 'Learning a language requires accumulating vocabulary bit by bit every day.' },
  { hanzi: '打折', pinyin: 'dǎzhé', pos: '离合词 V-O', en: 'to give a discount', lesson: 'L5', band: 'Band 4', example: '这家商场周末打八折，我们一起去逛逛吧。', exEn: 'This mall has a 20% discount on weekends; let’s go browse.' },
  { hanzi: '竟然', pinyin: 'jìngrán', pos: '副词 Adv.', en: 'unexpectedly', lesson: 'L6', band: 'Band 4', example: '他学汉语才半年，竟然能看懂中文报纸了！', exEn: 'He has studied Chinese for only half a year, yet he can read Chinese newspapers!' },
  { hanzi: '锻炼', pinyin: 'duànliàn', pos: '动词 Verb', en: 'to exercise / temper', lesson: 'L7', band: 'Band 4', example: '不管天气多冷，爷爷每天早上都坚持去公园锻炼。', exEn: 'No matter how cold it is, Grandpa insists on exercising in the park every morning.' },
  { hanzi: '积极', pinyin: 'jījí', pos: '形容词 Adj.', en: 'positive / active', lesson: 'L8', band: 'Band 4', example: '保持积极乐观的心态，生活中处处都能发现美。', exEn: 'Maintain a positive and optimistic mindset, and you can discover beauty everywhere.' },
  { hanzi: '坚持', pinyin: 'jiānchí', pos: '动词 Verb', en: 'to persist / insist on', lesson: 'L9', band: 'Band 4', example: '只要你坚持下去，阳光总会在风雨后出现。', exEn: 'As long as you keep going, sunshine will always appear after the storm.' },
  { hanzi: '羡慕', pinyin: 'xiànmù', pos: '动词 Verb', en: 'to envy / admire', lesson: 'L10', band: 'Band 4', example: '他们一家人每天都过得那么开心，真让人羡慕。', exEn: 'Their whole family lives so happily every day; it is truly enviable.' },
  { hanzi: '丰富', pinyin: 'fēngfù', pos: '形容词/动词', en: 'rich / to enrich', lesson: 'L11', band: 'Band 4', example: '阅读优秀的作品可以丰富我们的精神世界。', exEn: 'Reading outstanding works can enrich our spiritual world.' },
  { hanzi: '尊重', pinyin: 'zūnzhòng', pos: '动词 Verb', en: 'to respect', lesson: 'L12', band: 'Band 4', example: '学会尊重不同的文化习惯，是跨文化交流的基础。', exEn: 'Learning to respect different cultural habits is the foundation of cross-cultural communication.' },
  { hanzi: '传统', pinyin: 'chuántǒng', pos: '名词/形容词', en: 'tradition / traditional', lesson: 'L13', band: 'Band 4', example: '京剧和茶文化都是中国传统文化的重要组成部分。', exEn: 'Peking Opera and tea culture are important parts of traditional Chinese culture.' },
  { hanzi: '节约', pinyin: 'jiéyuē', pos: '动词 Verb', en: 'to save / economize', lesson: 'L14', band: 'Band 4', example: '节约用水用电，保护地球母亲，人人有责。', exEn: 'Saving water and electricity to protect Mother Earth is everyone’s responsibility.' },
  { hanzi: '独立', pinyin: 'dúlì', pos: '形容词/动词', en: 'independent', lesson: 'L15', band: 'Band 4', example: '父母应该从小培养孩子独立思考和解决问题的能力。', exEn: 'Parents should cultivate children’s ability to think and solve problems independently from an early age.' },
  { hanzi: '改善', pinyin: 'gǎishàn', pos: '动词 Verb', en: 'to improve', lesson: 'L16', band: 'Band 5', example: '多运动和早睡早起能有效改善我们的睡眠质量。', exEn: 'Exercising more and going to bed early can effectively improve our sleep quality.' },
  { hanzi: '和谐', pinyin: 'héxié', pos: '形容词 Adj.', en: 'harmonious', lesson: 'L17', band: 'Band 5', example: '人类只有与大自然和谐相处，才能实现可持续发展。', exEn: 'Only when humans live in harmony with nature can sustainable development be achieved.' },
  { hanzi: '效率', pinyin: 'xiàolǜ', pos: '名词 Noun', en: 'efficiency', lesson: 'L18', band: 'Band 5', example: '合理利用现代科技工具可以大大提高工作效率。', exEn: 'Rational use of modern tech tools can greatly improve work efficiency.' },
  { hanzi: '滋味', pinyin: 'zīwèi', pos: '名词 Noun', en: 'taste / flavor / feeling', lesson: 'L19', band: 'Band 5', example: '经历了生活中的酸甜苦辣，才懂得幸福的真正滋味。', exEn: 'Having experienced life’s ups and downs, one understands the true taste of happiness.' },
  { hanzi: '沿途', pinyin: 'yántú', pos: '名词 Noun', en: 'along the way', lesson: 'L20', band: 'Band 5', example: '旅行中不仅要关注目的地，更要欣赏沿途的风景。', exEn: 'During travel, focus not only on the destination, but also enjoy the scenery along the way.' },
];

export const HSK30_TRANSLATION_DRILLS: Hsk30TranslationDrill[] = [
  {
    id: 'tr1',
    pattern: '既然……，就…… (Since..., then...)',
    enPrompt: 'Since you have already decided to study in China, then you should prepare well.',
    cnAnswer: '既然你已经决定去中国留学了，就应该好好准备。',
    keyChunks: ['既然', '已经决定', '就应该', '好好准备'],
    note: 'New HSK 3.0 Band 4 Translation/Writing assesses accurate logical connectors. “既然” introduces an accepted premise, paired with “就” in the main clause.',
  },
  {
    id: 'tr2',
    pattern: '不仅……，而且…… (Not only..., but also...)',
    enPrompt: 'Reading good books not only broadens our horizons, but also enriches our knowledge.',
    cnAnswer: '读好书不仅能开阔眼界，而且能丰富我们的知识。',
    keyChunks: ['不仅能', '开阔眼界', '而且能', '丰富我们的知识'],
    note: 'When both clauses share the same subject (“读好书”), “不仅” goes after the subject.',
  },
  {
    id: 'tr3',
    pattern: '……对……印象很深 (leave a deep impression on)',
    enPrompt: 'The Peking Opera performance at Lao She Teahouse left a very deep impression on me.',
    cnAnswer: '老舍茶馆的京剧表演给我留下了非常深刻的印象。',
    keyChunks: ['老舍茶馆', '给我留下了', '非常深刻的印象'],
    note: 'Classic HSK 4 structure: [Source] + 给 + [Person] + 留下(了) + 深刻的印象。',
  },
  {
    id: 'tr4',
    pattern: '把字句 + 趋向补语 (Disposal construction)',
    enPrompt: 'Please sort the garbage and put it into different trash bins.',
    cnAnswer: '请把垃圾分类放进不同的垃圾桶里。',
    keyChunks: ['请把垃圾', '分类', '放进', '不同的垃圾桶里'],
    note: 'New HSK 3.0 emphasizes accurate 把-sentences with directional/resultative complements (“放进……里”).',
  },
  {
    id: 'tr5',
    pattern: '无论……，都…… (No matter..., all...)',
    enPrompt: 'No matter how big the difficulty we encounter, we should not give up easily.',
    cnAnswer: '无论遇到多大的困难，我们都不应该轻易放弃。',
    keyChunks: ['无论遇到', '多大的困难', '都不应该', '轻易放弃'],
    note: '“无论” must be paired with an interrogative pronoun (多么/多大/什么/怎么) and “都” in the second clause.',
  },
];

export interface Hsk4WorkbookUiCopy {
  navLabelShort: string;
  badge: string;
  title: string;
  subtitle: string;
  modeWorkbook: string;
  modeHsk30: string;
  modeMistakes: string;
  filterAll: string;
  filterUpper: string;
  filterLower: string;
  lessonsDoneLabel: string;
  accuracyLabel: string;
  mistakesLabel: string;
  hintsLabel: string;
  allSectionsTab: string;
  secListening: string;
  secReading1: string;
  secReading2: string;
  secReading3: string;
  secWriting1: string;
  secWriting2: string;
  playAudioBtn: string;
  showScriptBtn: string;
  hideScriptBtn: string;
  trueBtn: string;
  falseBtn: string;
  checkBtn: string;
  resetBtn: string;
  revealSampleBtn: string;
  hideSampleBtn: string;
  hsk30TabCards: string;
  hsk30TabTranslation: string;
  hsk30TabGuide: string;
  flipBtn: string;
  hideMeaningBtn: string;
  prevBtn: string;
  nextBtn: string;
  mistakeEmptyTitle: string;
  mistakeEmptyDesc: string;
  clearMistakesBtn: string;
  jumpToQuestionBtn: string;
  studyTextbookBtn: string;
  openMockExamBtn: string;
  markDoneBtn: string;
  doneBadge: string;
}

const EN_HSK4_WB: Hsk4WorkbookUiCopy = {
  navLabelShort: 'HSK 4 & 3.0 Workbook',
  badge: 'HSK 4 Standard Course (上 & 下) · New HSK 3.0',
  title: 'HSK 4 Standard Course & New HSK 3.0 Practice Hub',
  subtitle:
    'Complete 20-lesson HSK 4 Upper/Lower workbook + Full Mock Exam, New HSK 3.0 Band 4–5 flashcards & translation drills, and automatic Mistake Notebook.',
  modeWorkbook: 'Workbook (21)',
  modeHsk30: 'New HSK 3.0',
  modeMistakes: 'Mistakes',
  filterAll: 'All (21)',
  filterUpper: 'HSK 4上 (1–10)',
  filterLower: 'HSK 4下 (11–20 & Mock)',
  lessonsDoneLabel: 'Lessons Done',
  accuracyLabel: 'Accuracy',
  mistakesLabel: 'Mistakes',
  hintsLabel: 'Hints & Pinyin',
  allSectionsTab: 'All Sections',
  secListening: 'Listening Q1–22',
  secReading1: 'Reading I · Cloze',
  secReading2: 'Reading II · Order',
  secReading3: 'Reading III · Passages',
  secWriting1: 'Writing I · Tiles',
  secWriting2: 'Writing II · Sentences',
  playAudioBtn: 'Play Audio',
  showScriptBtn: 'Transcript',
  hideScriptBtn: 'Hide Transcript',
  trueBtn: 'True (对)',
  falseBtn: 'False (错)',
  checkBtn: 'Check Answer',
  resetBtn: 'Reset',
  revealSampleBtn: 'Model Answer & Tip',
  hideSampleBtn: 'Hide Model',
  hsk30TabCards: 'Band 4–5 Flashcards',
  hsk30TabTranslation: 'Translation Drills',
  hsk30TabGuide: 'HSK 3.0 Guide',
  flipBtn: 'Flip Card',
  hideMeaningBtn: 'Hide Meaning',
  prevBtn: 'Prev',
  nextBtn: 'Next',
  mistakeEmptyTitle: 'No Mistakes Yet!',
  mistakeEmptyDesc: 'Practice in Workbook mode — any missed questions appear here for focused review.',
  clearMistakesBtn: 'Clear Mistakes',
  jumpToQuestionBtn: 'Retry Lesson',
  studyTextbookBtn: 'Study Textbook Lesson',
  openMockExamBtn: 'Open HSK 4 Mock Exam',
  markDoneBtn: 'Mark Completed',
  doneBadge: 'Completed',
};

const ZH_HSK4_WB: Hsk4WorkbookUiCopy = {
  navLabelShort: 'HSK4 & 3.0 练习册',
  badge: 'HSK 4 标准教程（上&下）· 新HSK 3.0',
  title: 'HSK 4 标准教程练习册 & 新 HSK 3.0 强化中心',
  subtitle:
    '涵盖 HSK 4 上下册全部 20 课及全真模拟试卷，搭配新 HSK 3.0 四至五级核心词卡、汉英互译训练与自动错题本。',
  modeWorkbook: '练习册 (21)',
  modeHsk30: '新 HSK 3.0',
  modeMistakes: '错题本',
  filterAll: '全部 (21)',
  filterUpper: 'HSK 4上 (1–10)',
  filterLower: 'HSK 4下 (11–20 & 模拟)',
  lessonsDoneLabel: '已完成课程',
  accuracyLabel: '练习正确率',
  mistakesLabel: '待复习错题',
  hintsLabel: '拼音与提示',
  allSectionsTab: '全部题型',
  secListening: '听力 Q1–22',
  secReading1: '阅读一·选词填空',
  secReading2: '阅读二·排列顺序',
  secReading3: '阅读三·阅读理解',
  secWriting1: '书写一·连词成句',
  secWriting2: '书写二·用词造句',
  playAudioBtn: '播放听力录音',
  showScriptBtn: '查看听力原文',
  hideScriptBtn: '隐藏原文',
  trueBtn: '对 (True)',
  falseBtn: '错 (False)',
  checkBtn: '检查答案',
  resetBtn: '重置',
  revealSampleBtn: '查看范文与解析',
  hideSampleBtn: '隐藏范文',
  hsk30TabCards: '核心词汇卡',
  hsk30TabTranslation: '汉英互译训练',
  hsk30TabGuide: '3.0 考纲对比',
  flipBtn: '翻转卡片',
  hideMeaningBtn: '隐藏释义',
  prevBtn: '上一个',
  nextBtn: '下一个',
  mistakeEmptyTitle: '太棒了！目前没有错题',
  mistakeEmptyDesc: '在练习册模式作答，答错的题目会自动保存在这里方便复习。',
  clearMistakesBtn: '清空错题',
  jumpToQuestionBtn: '去原题重做',
  studyTextbookBtn: '查看课文与生词',
  openMockExamBtn: '进入 HSK 4 模拟测试',
  markDoneBtn: '标记完成',
  doneBadge: '已完成',
};

const KM_HSK4_WB: Hsk4WorkbookUiCopy = {
  navLabelShort: 'សៀវភៅលំហាត់ HSK 4 & 3.0',
  badge: 'HSK 4 标准教程 (上 & 下) · 新 HSK 3.0',
  title: 'សៀវភៅលំហាត់ HSK 4 និងមជ្ឈមណ្ឌលអនុវត្ត HSK 3.0 ថ្មី',
  subtitle:
    'គ្របដណ្តប់ទាំង ២០ មេរៀន (HSK 4 上 & 下) + វិញ្ញាសាសាកល្បង កាតពាក្យ HSK 3.0 លំហាត់បកប្រែ និងសៀវភៅកត់ត្រាកំហុសស្វ័យប្រវត្តិ។',
  modeWorkbook: 'លំហាត់ (21)',
  modeHsk30: 'HSK 3.0 ថ្មី',
  modeMistakes: 'កំណត់ត្រាកំហុស',
  filterAll: 'ទាំងអស់ (21)',
  filterUpper: 'HSK 4上 (1–10)',
  filterLower: 'HSK 4下 (11–20 & ប្រឡង)',
  lessonsDoneLabel: 'មេរៀនបានបញ្ចប់',
  accuracyLabel: 'អត្រាត្រឹមត្រូវ',
  mistakesLabel: 'សំណួរត្រូវរំលឹក',
  hintsLabel: 'ភីងអ៊ីង & ជំនួយ',
  allSectionsTab: 'គ្រប់ផ្នែក',
  secListening: 'ស្តាប់ Q1–22',
  secReading1: 'អាន ១ · បំពេញពាក្យ',
  secReading2: 'អាន ២ · រៀបលំដាប់',
  secReading3: 'អាន ៣ · អានអត្ថបទ',
  secWriting1: 'សរសេរ ១ · តម្រៀបប្រយោគ',
  secWriting2: 'សរសេរ ២ · តែងប្រយោគ',
  playAudioBtn: 'ស្តាប់សំឡេង',
  showScriptBtn: 'មើលអត្ថបទ',
  hideScriptBtn: 'លាក់អត្ថបទ',
  trueBtn: 'ត្រូវ (对)',
  falseBtn: 'ខុស (错)',
  checkBtn: 'ពិនិត្យចម្លើយ',
  resetBtn: 'សម្អាត',
  revealSampleBtn: 'មើលប្រយោគគំរូ និងគន្លឹះ',
  hideSampleBtn: 'លាក់គំរូ',
  hsk30TabCards: 'កាតពាក្យ HSK 3.0',
  hsk30TabTranslation: 'លំហាត់បកប្រែ',
  hsk30TabGuide: 'មគ្គុទ្ទេសក៍ HSK 3.0',
  flipBtn: 'ត្រឡប់កាត',
  hideMeaningBtn: 'លាក់អត្ថន័យ',
  prevBtn: 'មុន',
  nextBtn: 'បន្ទាប់',
  mistakeEmptyTitle: 'ល្អណាស់! មិនទាន់មានកំហុសទេ',
  mistakeEmptyDesc: 'ធ្វើលំហាត់ក្នុងសៀវភៅលំហាត់ សំណួរដែលឆ្លើយខុសនឹងរក្សាទុកនៅទីនេះដោយស្វ័យប្រវត្តិ។',
  clearMistakesBtn: 'សម្អាតកំណត់ត្រា',
  jumpToQuestionBtn: 'ទៅធ្វើម្ដងទៀត',
  studyTextbookBtn: 'រៀនមេរៀនក្នុងសៀវភៅពុម្ព',
  openMockExamBtn: 'ទៅប្រឡងសាកល្បង HSK 4',
  markDoneBtn: 'សម្គាល់ថារួចរាល់',
  doneBadge: 'រួចរាល់',
};

export function getHsk4WorkbookUi(locale: LocaleCode): Hsk4WorkbookUiCopy {
  if (locale === 'zh') return ZH_HSK4_WB;
  if (locale === 'km') return KM_HSK4_WB;
  return EN_HSK4_WB;
}
