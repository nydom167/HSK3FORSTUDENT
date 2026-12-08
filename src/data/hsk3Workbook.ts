export interface WorkbookSimilarCharExample {
  char: string;
  words: string[];
}

export interface WorkbookSimilarChar {
  pair: [string, string];
  pinyins: [string, string];
  radicals: string;
  tip: string;
  examples: WorkbookSimilarCharExample[];
}

export interface WorkbookPolyphoneReading {
  pinyin: string;
  meaning: string;
  sentence: string;
  sentencePy: string;
  sentenceEn: string;
}

export interface WorkbookPolyphone {
  char: string;
  readings: WorkbookPolyphoneReading[];
}

export interface WorkbookWordItem {
  zh: string;
  py: string;
  en: string;
  collocation: string;
}

export interface WorkbookWordGroup {
  theme: string;
  words: WorkbookWordItem[];
}

export interface WorkbookCollocationDrill {
  sentence: string;
  answer: string;
  options: string[];
  en: string;
}

export interface WorkbookListeningItem {
  part: string;
  script: string;
  question: string;
  options: string[];
  answer: number;
}

export interface WorkbookReadingPart1 {
  options: { key: string; text: string }[];
  items: { id: number; prompt: string; answer: string }[];
}

export interface WorkbookReadingPart2 {
  wordBank: { key: string; word: string; py: string }[];
  items: { id: number; before: string; after: string; answer: string }[];
}

export interface WorkbookReadingPart3Item {
  id: number;
  passage: string;
  question: string;
  options: string[];
  answer: number;
}

export interface WorkbookWritingPart1Item {
  id: number;
  pinyin: string;
  contextBefore: string;
  contextAfter: string;
  answer: string;
  hint: string;
}

export interface WorkbookWritingPart2Item {
  id: number;
  keyword: string;
  scenario: string;
  sample: string;
  tip: string;
}

export interface WorkbookLesson {
  id: number;
  title: string;
  pinyin: string;
  en: string;
  classroom: {
    similarChars: WorkbookSimilarChar[];
    polyphones: WorkbookPolyphone[];
    wordGroups: WorkbookWordGroup[];
    collocationDrill: WorkbookCollocationDrill[];
  };
  practice: {
    listening: WorkbookListeningItem[];
    readingPart1: WorkbookReadingPart1;
    readingPart2: WorkbookReadingPart2;
    readingPart3: WorkbookReadingPart3Item[];
    writingPart1: WorkbookWritingPart1Item[];
    writingPart2: WorkbookWritingPart2Item[];
  };
}

export const HSK3_WORKBOOK_LESSONS: WorkbookLesson[] = [
  {
    id: 1,
    title: "我们去机场接你们",
    pinyin: "Wǒmen qù jīchǎng jiē nǐmen",
    en: "We are going to the airport to pick you up",
    classroom: {
      similarChars: [
        {
          pair: ["问", "间"],
          pinyins: ["wèn", "jiān"],
          radicals: "门 (门字框) + 口 vs 日",
          tip: "“问”里面是“口”(用嘴问问题)；“间”里面是“日”(太阳照进门缝表示时间/空间)。",
          examples: [
            { char: "问", words: ["请问 (qǐngwèn · excuse me)", "问题 (wèntí · question)", "问好 (wènhǎo · send regards)"] },
            { char: "间", words: ["房间 (fángjiān · room)", "时间 (shíjiān · time)", "中间 (zhōngjiān · middle)"] }
          ]
        },
        {
          pair: ["接", "按"],
          pinyins: ["jiē", "àn"],
          radicals: "扌 (提手旁) + 妾 vs 安",
          tip: "“接”右边是“妾”，表示迎接、连接；“按”右边是“安”，表示用手按压、按照。",
          examples: [
            { char: "接", words: ["接人 (jiē rén · pick someone up)", "接电话 (jiē diànhuà · answer the phone)"] },
            { char: "按", words: ["按时 (ànshí · on time)", "按照 (ànzhào · according to)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "发",
          readings: [
            { pinyin: "fà", meaning: "hair (头发)", sentence: "她的头发又黑又长。", sentencePy: "Tā de tóufa yòu hēi yòu cháng.", sentenceEn: "Her hair is black and long." },
            { pinyin: "fā", meaning: "send / discover / develop", sentence: "我给你发了一封电子邮件。", sentencePy: "Wǒ gěi nǐ fāle yī fēng diànzǐ yóujiàn.", sentenceEn: "I sent you an email." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "机场与出行 · Airport & Travel",
          words: [
            { zh: "机场", py: "jīchǎng", en: "airport", collocation: "去机场 / 首都机场" },
            { zh: "航班", py: "hángbān", en: "flight", collocation: "赶航班 / 航班晚点" },
            { zh: "接", py: "jiē", en: "to pick up; receive", collocation: "去机场接人 / 接电话" },
            { zh: "行李箱", py: "xínglixiāng", en: "suitcase", collocation: "两个行李箱 / 拿行李箱" },
            { zh: "顺便", py: "shùnbiàn", en: "conveniently; in passing", collocation: "顺便买点儿水果" },
            { zh: "着", py: "zhe", en: "aspect particle (ongoing)", collocation: "拿着花 / 穿着新衣服" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "我们下午三点开车去______接王老师。", answer: "机场", options: ["机场", "航班", "顺便", "头发"], en: "We are driving to the airport at 3 PM to pick up Teacher Wang." },
        { sentence: "你去超市的时候，______帮我买一瓶牛奶吧。", answer: "顺便", options: ["顺便", "接", "发", "问题"], en: "When you go to the supermarket, buy a bottle of milk for me on the way." },
        { sentence: "门口站______一位穿红衣服的姑娘。", answer: "着", options: ["着", "发", "问", "间"], en: "At the entrance stands a young lady wearing red clothes." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分 · 听对话选图片/情景",
          script: "男：喂，我们已经到北京首都机场了，正在拿行李箱呢。女：太好了！我就在出口这儿拿着牌子等你们。",
          question: "女的现在在哪里？",
          options: ["A. 在家里做饭", "B. 在机场出口等人", "C. 在去火车站的路上"],
          answer: 1
        },
        {
          part: "第二部分 · 听对话判断或选择",
          script: "女：明天的航班是上午九点半的，我们七点就得从家出发。男：没问题，我已经让小李七点准时来接我们了。",
          question: "他们明天几点出发？",
          options: ["A. 七点", "B. 八点半", "C. 九点半"],
          answer: 0
        },
        {
          part: "第三部分 · 听长对话回答问题",
          script: "男：大卫，你认识王老师吗？他今天下午到北京，我们一起去接他吧。女：好啊，不过我没见过他，他长什么样子？男：他个子高高的，戴着眼镜，头发有点儿白。",
          question: "王老师长什么样子？",
          options: ["A. 个子矮矮的", "B. 戴眼镜，头发有点儿白", "C. 穿着黑色的西服"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "他个子高高的，戴着一副黑眼镜，很好认。" },
          { key: "B", text: "没关系，你顺便帮我把桌子上的书拿过来吧。" },
          { key: "C", text: "航班晚点了半个小时，大概四点才能到。" },
          { key: "D", text: "别着急，我已经把行李箱放到车里了。" },
          { key: "E", text: "请问，去国际机场是在这儿坐地铁吗？" },
          { key: "F", text: "是啊，她每天晚上都要发很多微信消息。" }
        ],
        items: [
          { id: 11, prompt: "爸爸什么时候到北京？", answer: "C" },
          { id: 12, prompt: "咱们快走吧，去晚了可能就赶不上飞机了。", answer: "D" },
          { id: 13, prompt: "我不认识你哥哥，一会儿到了机场怎么找他？", answer: "A" },
          { id: 14, prompt: "对不起，我刚才去洗手间了，让你久等了。", answer: "B" },
          { id: 15, prompt: "一直往前走，看到红绿灯往左拐就是地铁站。", answer: "E" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "顺便", py: "shùnbiàn" },
          { key: "B", word: "接", py: "jiē" },
          { key: "C", word: "行李箱", py: "xínglixiāng" },
          { key: "D", word: "头发", py: "tóufa" },
          { key: "E", word: "问", py: "wèn" },
          { key: "F", word: "房间", py: "fángjiān" }
        ],
        items: [
          { id: 16, before: "那个红色的", after: "是我的，里面装的全是书。", answer: "C" },
          { id: 17, before: "下午三点我要去火车站", after: "一个老朋友。", answer: "B" },
          { id: 18, before: "你去楼下买咖啡的时候，", after: "帮我买一份报纸。", answer: "A" },
          { id: 19, before: "妹妹的", after: "很长，妈妈每天早上都帮她梳头。", answer: "D" },
          { id: 20, before: "如果你不知道路，可以去", after: "一下旁边的警察。", answer: "E" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "今天是我好朋友玛丽来北京的日子。我和大卫早上七点就起床了，准备去机场接她。因为怕路上堵车，我们提前一个小时就出发了。到了机场以后，我们买了一束鲜花，站在出口处等她。",
          question: "他们为什么提前一个小时出发？",
          options: ["A. 因为买鲜花需要时间", "B. 因为怕路上堵车", "C. 因为航班提前到了"],
          answer: 1
        },
        {
          id: 22,
          passage: "王先生每天工作都很忙，经常要坐飞机去外地出差。每次出差前，他妻子都会帮他把衣服、电脑和常用的药放进行李箱里，然后开车送他去机场。",
          question: "关于王先生，下面哪项正确？",
          options: ["A. 他每天坐火车上班", "B. 他不喜欢去外地", "C. 他经常坐飞机出差"],
          answer: 2
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "jí", contextBefore: "别着", contextAfter: "，慢慢说。", answer: "急", hint: "anxious / hurried (心里着急)" },
        { id: 26, pinyin: "hù", contextBefore: "保", contextAfter: "环境很重要。", answer: "护", hint: "protect (保护)" },
        { id: 27, pinyin: "zhòng", contextBefore: "这个箱子太", contextAfter: "了。", answer: "重", hint: "heavy (沉重)" }
      ],
      writingPart2: [
        { id: 28, keyword: "以为", scenario: "看到一个人穿着红裙子，走近才发现不是小王。", sample: "我以为前面那个穿红裙子的人是小王呢。", tip: "“以为”表示原本认为（但事实并非如此）。" },
        { id: 29, keyword: "应该", scenario: "现在已经八点半了，飞机八点起飞的。", sample: "现在八点半了，他应该已经上飞机了。", tip: "“应该”表示情理上必然或推测。" },
        { id: 30, keyword: "好像", scenario: "天阴了，外面刮起了大风。", sample: "天阴了，好像要下雨了。", tip: "“好像”表示不确定的推测或比喻。" }
      ]
    }
  },
  {
    id: 2,
    title: "我想喝点儿绿茶",
    pinyin: "Wǒ xiǎng hē diǎnr lǜchá",
    en: "I would like to drink a little green tea",
    classroom: {
      similarChars: [
        {
          pair: ["喝", "渴"],
          pinyins: ["hē", "kě"],
          radicals: "口 (口字旁) vs 氵 (三点水)",
          tip: "“喝”用嘴喝，所以是“口”字旁；“渴”需要水，所以是“氵”三点水旁。",
          examples: [
            { char: "喝", words: ["喝茶 (hē chá · drink tea)", "喝水 (hē shuǐ · drink water)", "喝咖啡 (hē kāfēi · drink coffee)"] },
            { char: "渴", words: ["口渴 (kǒukě · thirsty)", "渴了 (kě le · got thirsty)"] }
          ]
        },
        {
          pair: ["茶", "草"],
          pinyins: ["chá", "cǎo"],
          radicals: "艹 (草字头) + 人 + 木 vs 早",
          tip: "“茶”字中间是“人”下面是“木”(人在草木间)；“草”字下面是“早”。",
          examples: [
            { char: "茶", words: ["绿茶 (lǜchá · green tea)", "红茶 (hóngchá · black tea)", "茶馆 (cháguǎn · teahouse)"] },
            { char: "草", words: ["草地 (cǎodì · lawn/grass)", "小草 (xiǎocǎo · grass)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "便",
          readings: [
            { pinyin: "pián", meaning: "cheap (便宜)", sentence: "这家店的衣服既好看又便宜。", sentencePy: "Zhè jiā diàn de yīfu jì hǎokàn yòu piányi.", sentenceEn: "The clothes in this shop are both good-looking and cheap." },
            { pinyin: "biàn", meaning: "convenient (方便)", sentence: "你什么时候方便，给我打个电话。", sentencePy: "Nǐ shénme shíhou fāngbiàn, gěi wǒ dǎ ge diànhuà.", sentenceEn: "Call me whenever it's convenient for you." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "饮食与待客 · Drinks & Hospitality",
          words: [
            { zh: "绿茶", py: "lǜchá", en: "green tea", collocation: "泡一杯绿茶 / 喝绿茶" },
            { zh: "饮料", py: "yǐnliào", en: "beverage / drink", collocation: "买饮料 / 冷饮料" },
            { zh: "菜单", py: "càidān", en: "menu", collocation: "看菜单 / 拿菜单" },
            { zh: "点菜", py: "diǎn cài", en: "order dishes", collocation: "服务员，点菜" },
            { zh: "热情", py: "rèqíng", en: "warm / enthusiastic", collocation: "非常热情 / 热情招待" },
            { zh: "马上", py: "mǎshàng", en: "immediately / right away", collocation: "马上就来 / 马上开始" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "跑了半个小时步，我现在觉得非常口______。", answer: "渴", options: ["渴", "喝", "茶", "便"], en: "After running for half an hour, I feel very thirsty now." },
        { sentence: "服务员，请把______拿过来，我们想点几个菜。", answer: "菜单", options: ["菜单", "绿茶", "饮料", "便宜"], en: "Waiter, please bring the menu over, we want to order a few dishes." },
        { sentence: "这家饭馆的服务员对客人都很______。", answer: "热情", options: ["热情", "马上", "方便", "口渴"], en: "The waiters in this restaurant are very warm and welcoming to guests." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：小姐，请问你们这儿有什么喝的？女：我们有绿茶、红茶、咖啡，还有各种果汁饮料。",
          question: "他们现在最可能在哪里？",
          options: ["A. 在医院", "B. 在饭馆或茶馆", "C. 在银行"],
          answer: 1
        },
        {
          part: "第二部分",
          script: "女：小王，你刚从外面回来，一定渴了吧？想喝点儿什么？男：谢谢阿姨，我喝杯白开水就行了。",
          question: "男的想喝什么？",
          options: ["A. 绿茶", "B. 咖啡", "C. 白开水"],
          answer: 2
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "好的，请稍等，您点的菜马上就做好。" },
          { key: "B", text: "我不太喜欢喝咖啡，给我来一杯绿茶吧。" },
          { key: "C", text: "因为那家超市的东西不仅新鲜，而且很便宜。" },
          { key: "D", text: "太好了，坐地铁去那儿既快又方便。" },
          { key: "E", text: "不用客气，就像在自己家一样。" },
          { key: "F", text: "先看看菜单吧，这儿的烤鸭特别有名。" }
        ],
        items: [
          { id: 11, prompt: "你想喝咖啡还是喝茶？", answer: "B" },
          { id: 12, prompt: "为什么大家都喜欢去那家超市买水果？", answer: "C" },
          { id: 13, prompt: "服务员，我们点的鱼怎么还没上来？", answer: "A" },
          { id: 14, prompt: "今天谢谢你们这么热情地招待我们。", answer: "E" },
          { id: 15, prompt: "从这儿坐地铁二号线可以直接到公司门口。", answer: "D" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "马上", py: "mǎshàng" },
          { key: "B", word: "饮料", py: "yǐnliào" },
          { key: "C", word: "便宜", py: "piányi" },
          { key: "D", word: "菜单", py: "càidān" },
          { key: "E", word: "渴", py: "kě" },
          { key: "F", word: "方便", py: "fāngbiàn" }
        ],
        items: [
          { id: 16, before: "天气太热了，我走得又累又", after: "。", answer: "E" },
          { id: 17, before: "冰箱里有很多果汁和", after: "，你自己拿吧。", answer: "B" },
          { id: 18, before: "电影", after: "就要开始了，我们快进去吧。", answer: "A" },
          { id: 19, before: "这件毛衣打折以后非常", after: "，只要一百块钱。", answer: "C" },
          { id: 20, before: "请你把", after: "递给我，我想看看有什么汤。", answer: "D" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "中国人很喜欢喝茶，客人来了，主人常常会泡一杯热茶。茶的种类很多，有绿茶、红茶、花茶等等。夏天喝绿茶让人觉得很凉快，冬天喝红茶对身体很好。",
          question: "根据这段话，中国人冬天喜欢喝什么茶？",
          options: ["A. 绿茶", "B. 红茶", "C. 冰茶"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "kě", contextBefore: "我有点儿口", contextAfter: "，想喝水。", answer: "渴", hint: "thirsty (三点水)" },
        { id: 26, pinyin: "yǐn", contextBefore: "你想喝什么", contextAfter: "料？", answer: "饮", hint: "drink / beverage (饮料)" },
        { id: 27, pinyin: "dān", contextBefore: "服务员，请给我菜", contextAfter: "。", answer: "单", hint: "list / bill (菜单)" }
      ],
      writingPart2: [
        { id: 28, keyword: "马上", scenario: "八点了，火车八点零五分开。", sample: "火车马上就要开了，我们快上车吧。", tip: "“马上”常与“就要……了”连用。" },
        { id: 29, keyword: "热情", scenario: "中国朋友请我吃饭，给我夹了很多菜。", sample: "中国朋友非常热情，请我吃了很多好吃的菜。", tip: "“热情”可作谓语或状语（热情地）。" },
        { id: 30, keyword: "选", scenario: "商场里有很多漂亮的裙子，她不知道买哪条。", sample: "裙子太多了，她不知道该选哪一条。", tip: "“选”表示挑选、选择。" }
      ]
    }
  },
  {
    id: 3,
    title: "桌子上放着很多饮料",
    pinyin: "Zhuōzi shàng fàngzhe hěn duō yǐnliào",
    en: "There are many drinks placed on the table",
    classroom: {
      similarChars: [
        {
          pair: ["坏", "环"],
          pinyins: ["huài", "huán"],
          radicals: "土 (提土旁) vs 王 (王字旁)",
          tip: "“坏”左边是“土”，表示破损、不好；“环”左边是“王”(玉)，表示环绕、环境。",
          examples: [
            { char: "坏", words: ["坏了 (huàile · broken)", "坏人 (huàirén · bad person)"] },
            { char: "环", words: ["环境 (huánjìng · environment)", "地铁二号线环线 (huánxiàn · loop line)"] }
          ]
        },
        {
          pair: ["灯", "打"],
          pinyins: ["dēng", "dǎ"],
          radicals: "火 (火字旁) vs 扌 (提手旁)",
          tip: "“灯”与火、光有关，用“火”字旁；“打”用手的动作，用“扌”提手旁。",
          examples: [
            { char: "灯", words: ["开灯 (kāidēng · turn on light)", "电灯 (diàndēng · electric lamp)"] },
            { char: "打", words: ["打扫 (dǎsǎo · clean up)", "打电话 (dǎ diànhuà · make a call)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "行",
          readings: [
            { pinyin: "xíng", meaning: "all right / walk / capable", sentence: "明天下午两点去银行，行吗？", sentencePy: "Míngtiān xiàwǔ liǎng diǎn qù yínháng, xíng ma?", sentenceEn: "Is it okay to go to the bank at 2 PM tomorrow?" },
            { pinyin: "háng", meaning: "row / profession / bank (银行)", sentence: "前面那家银行周末也开门。", sentencePy: "Qiánmiàn nà jiā yínháng zhōumò yě kāimén.", sentenceEn: "That bank ahead is also open on weekends." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "家居与状态 · Home & States",
          words: [
            { zh: "打扫", py: "dǎsǎo", en: "to clean / sweep", collocation: "打扫房间 / 打扫卫生" },
            { zh: "干净", py: "gānjìng", en: "clean", collocation: "打扫得很干净" },
            { zh: "搬", py: "bān", en: "to move (heavy things / house)", collocation: "搬家 / 搬桌子" },
            { zh: "关", py: "guān", en: "to close / turn off", collocation: "关门 / 关灯 / 关空调" },
            { zh: "银行卡", py: "yínhángkǎ", en: "bank card", collocation: "刷银行卡 / 办银行卡" },
            { zh: "层", py: "céng", en: "floor / story", collocation: "三层 / 第五层" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "离开房间的时候，别忘了______灯和空调。", answer: "关", options: ["关", "搬", "坏", "行"], en: "When leaving the room, don't forget to turn off the lights and AC." },
        { sentence: "我们上个月刚______到新家，周围的______非常安静。", answer: "搬 / 环境", options: ["搬 / 环境", "关 / 银行", "扫 / 坏了", "开 / 饮料"], en: "We just moved to our new home last month; the surrounding environment is very quiet." },
        { sentence: "妈妈把客厅______得干干净净的。", answer: "打扫", options: ["打扫", "搬家", "银行", "层"], en: "Mom cleaned the living room spotless." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：小刚，你看见我的银行卡了吗？男：就在书桌上的那个小盒子里放着呢。",
          question: "银行卡在哪里？",
          options: ["A. 在书桌上的盒子里", "B. 在行李箱里", "C. 在钱包里"],
          answer: 0
        },
        {
          part: "第二部分",
          script: "男：我的电脑好像坏了，打不开了。女：那你快拿去楼下修理店看看吧，就在一层门旁边。",
          question: "男的的电脑怎么了？",
          options: ["A. 丢了", "B. 坏了", "C. 卖了"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "窗户开着呢，外面的空气很新鲜。" },
          { key: "B", text: "没问题，我们周末一起帮你搬家。" },
          { key: "C", text: "他住在五层502号房间，坐电梯上去吧。" },
          { key: "D", text: "墙上挂着一张很大的中国地图。" },
          { key: "E", text: "对不起，我的手机刚才没电关机了。" },
          { key: "F", text: "桌子上放着很多水果和饮料，大家随便吃。" }
        ],
        items: [
          { id: 11, prompt: "你知道李老师住在哪一层吗？", answer: "C" },
          { id: 12, prompt: "房间里怎么这么凉快？", answer: "A" },
          { id: 13, prompt: "你客厅的墙上挂着什么？", answer: "D" },
          { id: 14, prompt: "下星期我要搬到学校附近的公寓去了。", answer: "B" },
          { id: 15, prompt: "客人快到了，茶几上都准备好吃的了吗？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "打扫", py: "dǎsǎo" },
          { key: "B", word: "坏", py: "huài" },
          { key: "C", word: "环境", py: "huánjìng" },
          { key: "D", word: "关", py: "guān" },
          { key: "E", word: "银行", py: "yínháng" },
          { key: "F", word: "层", py: "céng" }
        ],
        items: [
          { id: 16, before: "这个公园的", after: "特别好，每天早上都有很多人来散步。", answer: "C" },
          { id: 17, before: "空调好像", after: "了，怎么吹出来的风不凉？", answer: "B" },
          { id: 18, before: "睡觉以前一定要记得", after: "好门窗。", answer: "D" },
          { id: 19, before: "图书馆一共六", after: "，中文书在三楼。", answer: "F" },
          { id: 20, before: "周末我们在家大", after: "，把屋子收拾得很整齐。", answer: "A" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "上个周末我们搬了新家。新家在十二层，虽然高一点儿，但是电梯很快。客厅很大，窗户前面摆着几盆绿色的植物，墙上挂着我画的画儿，全家人住在这里都觉得很舒服。",
          question: "新家的客厅里有什么？",
          options: ["A. 绿色的植物和画儿", "B. 一台大冰箱", "C. 很多旧书"],
          answer: 0
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "kǎ", contextBefore: "这是一张银行", contextAfter: "。", answer: "卡", hint: "card (卡片/银行卡)" },
        { id: 26, pinyin: "dēng", contextBefore: "天黑了，请开", contextAfter: "吧。", answer: "灯", hint: "light / lamp (电灯)" },
        { id: 27, pinyin: "céng", contextBefore: "我家住在十", contextAfter: "。", answer: "层", hint: "floor / story (楼层)" }
      ],
      writingPart2: [
        { id: 28, keyword: "关", scenario: "睡觉前，房间里的灯还亮着。", sample: "睡觉以前，请把房间里的灯关上。", tip: "“关”可用于关门、关窗、关灯、关手机。" },
        { id: 29, keyword: "搬", scenario: "几个同学一起把重重的书桌抬到教室里。", sample: "同学们一起把书桌搬进了教室。", tip: "“搬”表示移动较重或较大的物品。" },
        { id: 30, keyword: "打扫", scenario: "房间里很乱，周末小明拿着扫帚在清理。", sample: "周末小明正在认真地打扫房间。", tip: "“打扫”常见搭配：打扫房间、打扫教室。" }
      ]
    }
  },
  {
    id: 4,
    title: "她总是笑着跟客人说话",
    pinyin: "Tā zǒngshì xiàozhe gēn kèrén shuōhuà",
    en: "She always speaks to guests with a smile",
    classroom: {
      similarChars: [
        {
          pair: ["己", "已"],
          pinyins: ["jǐ", "yǐ"],
          radicals: "开口 vs 半封口",
          tip: "“己”(自己)竖弯钩出头不封口；“已”(已经)竖弯钩向上封一半口。",
          examples: [
            { char: "己", words: ["自己 (zìjǐ · oneself)", "知己 (zhījǐ · close friend)"] },
            { char: "已", words: ["已经 (yǐjīng · already)", "而已 (éryǐ · merely)"] }
          ]
        },
        {
          pair: ["客", "容"],
          pinyins: ["kè", "róng"],
          radicals: "宀 (宝盖头) + 各 vs 谷",
          tip: "“客”下面是“各”(客人)；“容”下面是“谷”(容易、笑容)。",
          examples: [
            { char: "客", words: ["客人 (kèrén · guest)", "客气 (kèqi · polite)"] },
            { char: "容", words: ["容易 (róngyì · easy)", "笑容 (xiàoróng · smile)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "还",
          readings: [
            { pinyin: "hái", meaning: "still / also / yet", sentence: "这么晚了，你怎么还在办公室工作？", sentencePy: "Zhème wǎn le, nǐ zěnme hái zài bàngōngshì gōngzuò?", sentenceEn: "It's so late, why are you still working in the office?" },
            { pinyin: "huán", meaning: "return / give back (还书)", sentence: "明天我要去图书馆还书。", sentencePy: "Míngtiān wǒ yào qù túshūguǎn huán shū.", sentenceEn: "Tomorrow I'm going to the library to return books." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "工作与性格 · Work & Personality",
          words: [
            { zh: "总是", py: "zǒngshì", en: "always", collocation: "总是笑着 / 总是迟到" },
            { zh: "认真", py: "rènzhēn", en: "serious / conscientious", collocation: "工作认真 / 认真学习" },
            { zh: "客人", py: "kèrén", en: "guest / customer", collocation: "招待客人 / 很多客人" },
            { zh: "超市", py: "chāoshì", en: "supermarket", collocation: "逛超市 / 去超市" },
            { zh: "蛋糕", py: "dàngāo", en: "cake", collocation: "生日蛋糕 / 吃蛋糕" },
            { zh: "年轻", py: "niánqīng", en: "young", collocation: "很年轻 / 年轻人" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "王经理对工作非常______，大家都喜欢跟他合作。", answer: "认真", options: ["认真", "年轻", "已经", "自己"], en: "Manager Wang is very conscientious about his work; everyone likes working with him." },
        { sentence: "这件事不难，你______就能做好，不用别人帮忙。", answer: "自己", options: ["自己", "已经", "总是", "客人"], en: "This isn't difficult, you can do it yourself without needing help." },
        { sentence: "他从图书馆借的那本小说______看完了，今天要去______。", answer: "已经 / 还", options: ["已经 / 还", "自己 / 借", "总是 / 买", "年轻 / 读"], en: "He has already finished reading that novel borrowed from the library and is going to return it today." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：你们店里那个新来的服务员真不错。女：是啊，她不但工作认真，而且总是笑着跟客人说话。",
          question: "大家为什么喜欢那个新服务员？",
          options: ["A. 因为她唱歌很好听", "B. 因为她工作认真且总是微笑", "C. 因为她会说很多外语"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "她虽然很年轻，但是工作经验非常丰富。" },
          { key: "B", text: "别担心，他已经坐上回家的公共汽车了。" },
          { key: "C", text: "我们去超市买一个大生日蛋糕吧。" },
          { key: "D", text: "他每天都站着给学生们上课，非常辛苦。" },
          { key: "E", text: "你自己的事情应该自己想办法解决。" },
          { key: "F", text: "这本书我看完了，明天早上顺便还给图书馆。" }
        ],
        items: [
          { id: 11, prompt: "明天是妈妈的生日，我们准备什么礼物？", answer: "C" },
          { id: 12, prompt: "小李这么年轻就能当经理，真厉害！", answer: "A" },
          { id: 13, prompt: "你的词典借给我用两天，行吗？", answer: "F" },
          { id: 14, prompt: "爸，这道数学题太难了，您帮我写吧。", answer: "E" },
          { id: 15, prompt: "张老师每天怎么上课？", answer: "D" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "总是", py: "zǒngshì" },
          { key: "B", word: "自己", py: "zìjǐ" },
          { key: "C", word: "已经", py: "yǐjīng" },
          { key: "D", word: "认真", py: "rènzhēn" },
          { key: "E", word: "蛋糕", py: "dàngāo" },
          { key: "F", word: "还", py: "huán" }
        ],
        items: [
          { id: 16, before: "他每天早上", after: "第一个到教室复习生词。", answer: "A" },
          { id: 17, before: "我们", after: "学了两年汉语了，现在能看懂一些中文报纸。", answer: "C" },
          { id: 18, before: "上个月借给他的钱，他昨天已经", after: "给我了。", answer: "F" },
          { id: 19, before: "这块巧克力", after: "味道好极了，你尝尝。", answer: "E" },
          { id: 20, before: "写汉字的时候一定要", after: "，不能马马虎虎。", answer: "D" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "小美在一家花店工作。她每天早上七点半就到店里，先把花整理好，再把地面打扫干净。客人来买花的时候，她总是笑着介绍各种花的名字，客人们都很喜欢她。",
          question: "小美每天早上到花店后先做什么？",
          options: ["A. 整理花和打扫地面", "B. 吃早饭", "C. 给朋友打电话"],
          answer: 0
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "hǎi", contextBefore: "我们去", contextAfter: "边游泳吧。", answer: "海", hint: "sea / ocean (大海)" },
        { id: 26, pinyin: "dìng", contextBefore: "我决", contextAfter: "明天去北京。", answer: "定", hint: "decide / certain (决定)" },
        { id: 27, pinyin: "bié", contextBefore: "太晚了，", contextAfter: "看电视了。", answer: "别", hint: "don't (别忘了)" }
      ],
      writingPart2: [
        { id: 28, keyword: "特别", scenario: "今天做的红烧鱼味道好极了。", sample: "妈妈今天做的红烧鱼特别好吃。", tip: "“特别”作副词时表示“非常、格外”。" },
        { id: 29, keyword: "一直", scenario: "从早上八点到现在，雨都没有停过。", sample: "从早上到现在，外面一直下着雨。", tip: "“一直”表示动作或状态持续不断。" },
        { id: 30, keyword: "先", scenario: "回家后先洗手，然后再吃饭。", sample: "我们回家以后先洗手，再吃饭吧。", tip: "“先……，再……”表示动作的先后顺序。" }
      ]
    }
  },
  {
    id: 5,
    title: "我最近越来越胖了",
    pinyin: "Wǒ zuìjìn yuèláiyuè pàng le",
    en: "I have been getting fatter and fatter lately",
    classroom: {
      similarChars: [
        {
          pair: ["晴", "情"],
          pinyins: ["qíng", "qíng"],
          radicals: "日 (日字旁) vs 忄 (竖心旁)",
          tip: "“晴”与太阳天气有关，是“日”字旁；“情”与心理感情有关，是“忄”竖心旁。",
          examples: [
            { char: "晴", words: ["晴天 (qíngtiān · sunny day)", "转晴 (zhuǎnqíng · clear up)"] },
            { char: "情", words: ["事情 (shìqing · matter)", "心情 (xīnqíng · mood)", "热情 (rèqíng · warm)"] }
          ]
        },
        {
          pair: ["肥", "胖"],
          pinyins: ["féi", "pàng"],
          radicals: "月 (月字旁/肉月旁)",
          tip: "都带肉月旁，与身体或肉类有关，“胖”用于形容人，“肥”多形容动物或衣服宽大。",
          examples: [
            { char: "胖", words: ["变胖 (biàn pàng · get fat)", "胖子 (pàngzi · chubby person)"] },
            { char: "肥", words: ["减肥 (jiǎnféi · lose weight)", "肥肉 (féiròu · fatty meat)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "乐",
          readings: [
            { pinyin: "lè", meaning: "happy / joy (快乐)", sentence: "祝你生日快乐，天天开心！", sentencePy: "Zhù nǐ shēngrì kuàilè, tiāntiān kāixīn!", sentenceEn: "Wish you a happy birthday and happiness every day!" },
            { pinyin: "yuè", meaning: "music (音乐)", sentence: "我喜欢一边听音乐一边跑步。", sentencePy: "Wǒ xǐhuan yībiān tīng yīnyuè yībiān pǎobù.", sentenceEn: "I like listening to music while jogging." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "健康与运动 · Health & Fitness",
          words: [
            { zh: "越来越", py: "yuèláiyuè", en: "more and more", collocation: "越来越胖 / 越来越冷" },
            { zh: "减肥", py: "jiǎnféi", en: "to lose weight", collocation: "开始减肥 / 减肥成功" },
            { zh: "锻炼", py: "duànliàn", en: "to exercise / work out", collocation: "锻炼身体 / 每天锻炼" },
            { zh: "健康", py: "jiànkāng", en: "healthy / health", collocation: "身体健康 / 很健康" },
            { zh: "其实", py: "qíshí", en: "actually / in fact", collocation: "其实很简单" },
            { zh: "变化", py: "biànhuà", en: "change", collocation: "变化很大 / 天气变化" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "因为最近吃得多、运动少，我______胖了。", answer: "越来越", options: ["越来越", "其实", "快乐", "晴天"], en: "Because I've been eating more and exercising less recently, I'm getting fatter and fatter." },
        { sentence: "为了______，她每天晚饭后都去公园跑五公里。", answer: "减肥", options: ["减肥", "事情", "音乐", "转晴"], en: "In order to lose weight, she goes to the park to run 5 kilometers after dinner every day." },
        { sentence: "北京这几年的______真大，地铁线路越来越多。", answer: "变化", options: ["变化", "心情", "健康", "胖子"], en: "Beijing's changes over the past few years are really huge; there are more and more subway lines." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：你看我是不是又胖了？去年的裙子都穿不上了。男：其实你一点儿也不胖，健康最重要。",
          question: "男的是什么意思？",
          options: ["A. 女的应该少吃饭", "B. 女的并不胖，健康最重要", "C. 应该去买新裙子"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "因为每天坚持锻炼身体，他现在越来越健康了。" },
          { key: "B", text: "天气预报说下午雨就停了，明天是个大晴天。" },
          { key: "C", text: "其实汉语语法并不难，多听多说就能学会。" },
          { key: "D", text: "听听轻松的音乐可以让人的心情变好。" },
          { key: "E", text: "少吃甜食多运动，这样减肥才有效。" },
          { key: "F", text: "两年没见，你的变化真大，我都快认不出来了。" }
        ],
        items: [
          { id: 11, prompt: "我觉得学汉语太难了，总是记不住。", answer: "C" },
          { id: 12, prompt: "你最近怎么开始每天晚上去游泳了？", answer: "E" },
          { id: 13, prompt: "明天的郊游活动还能按时举行吗？", answer: "B" },
          { id: 14, prompt: "爷爷今年七十岁了，身体怎么还这么硬朗？", answer: "A" },
          { id: 15, prompt: "我最近工作压力很大，心里很不舒服。", answer: "D" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "越来越", py: "yuèláiyuè" },
          { key: "B", word: "其实", py: "qíshí" },
          { key: "C", word: "晴", py: "qíng" },
          { key: "D", word: "心情", py: "xīnqíng" },
          { key: "E", word: "音乐", py: "yīnyuè" },
          { key: "F", word: "变化", py: "biànhuà" }
        ],
        items: [
          { id: 16, before: "秋天到了，天气", after: "凉快了。", answer: "A" },
          { id: 17, before: "今天是个大", after: "天，蓝天白云，特别适合拍照。", answer: "C" },
          { id: 18, before: "他看起来很严肃，", after: "他是一个非常幽默的人。", answer: "B" },
          { id: 19, before: "听到考上大学的好消息，她", after: "激动极了。", answer: "D" },
          { id: 20, before: "妹妹从小就喜欢古典", after: "，钢琴弹得非常好。", answer: "E" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "很多人觉得减肥就是不吃晚饭，其实这样做对身体非常不好。科学的减肥方法是：每天按时吃三顿饭，少吃油腻的食物，多吃蔬菜和水果，还要坚持锻炼身体。",
          question: "这段话认为什么样的减肥方法才是科学的？",
          options: ["A. 不吃晚饭", "B. 只吃水果", "C. 合理饮食加坚持锻炼"],
          answer: 2
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "yáng", contextBefore: "今天的太", contextAfter: "真暖和。", answer: "阳", hint: "sun (太阳)" },
        { id: 26, pinyin: "shān", contextBefore: "周末我们去爬", contextAfter: "了。", answer: "山", hint: "mountain (爬山)" },
        { id: 27, pinyin: "shōu", contextBefore: "我", contextAfter: "到了你的信。", answer: "收", hint: "receive (收到)" }
      ],
      writingPart2: [
        { id: 28, keyword: "锻炼", scenario: "早上公园里有很多老人在打太极拳、跑步。", sample: "每天早上都有很多人在公园里锻炼身体。", tip: "常见搭配：锻炼身体、坚持锻炼。" },
        { id: 29, keyword: "结束", scenario: "下午五点，会议终于开完了。", sample: "下午五点，会议终于结束了。", tip: "“结束”可作不及物动词（比赛结束了）。" },
        { id: 30, keyword: "拍照", scenario: "长城风景太美了，游客们纷纷拿出相机。", sample: "长城的风景太美了，大家都在那儿拍照。", tip: "“拍照”是离合词，可说“拍一张照”。" }
      ]
    }
  },
  {
    id: 6,
    title: "怎么突然找不到了",
    pinyin: "Zěnme tūrán zhǎo bù dào le",
    en: "How come it suddenly can't be found?",
    classroom: {
      similarChars: [
        {
          pair: ["必", "心"],
          pinyins: ["bì", "xīn"],
          radicals: "心 + 丿 (一撇穿过心)",
          tip: "“心”字上面加一长撇穿过中间就是“必”(必须、一定)。",
          examples: [
            { char: "必", words: ["必须 (bìxū · must)", "不必 (bùbì · needn't)", "一定/必定 (bìdìng · certainly)"] },
            { char: "心", words: ["小心 (xiǎoxīn · careful)", "担心 (dānxīn · worry)", "开心 (kāixīn · happy)"] }
          ]
        },
        {
          pair: ["突", "空"],
          pinyins: ["tū", "kōng"],
          radicals: "穴 (穴宝盖) + 犬 vs 工",
          tip: "“突”下面是“犬”(突然)；“空”下面是“工”(空调、天空)。",
          examples: [
            { char: "突", words: ["突然 (tūrán · suddenly)", "突出 (tūchū · prominent)"] },
            { char: "空", words: ["空调 (kōngtiáo · AC)", "有空 (yǒu kòng · free time)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "过",
          readings: [
            { pinyin: "guo", meaning: "experiential particle (去过)", sentence: "我去过北京很多次，每次都很开心。", sentencePy: "Wǒ qùguo Běijīng hěn duō cì, měi cì dōu hěn kāixīn.", sentenceEn: "I have been to Beijing many times, and every time was happy." },
            { pinyin: "guò", meaning: "pass / cross / spend (过马路/过生日)", sentence: "过马路的时候一定要左右看。", sentencePy: "Guò mǎlù de shíhou yīdìng yào zuǒyòu kàn.", sentenceEn: "When crossing the road, you must look left and right." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "寻找与遗失 · Searching & Losing",
          words: [
            { zh: "突然", py: "tūrán", en: "suddenly", collocation: "突然下雨 / 突然找不到" },
            { zh: "刚才", py: "gāngcái", en: "just now", collocation: "刚才还在 / 刚才去哪儿了" },
            { zh: "眼镜", py: "yǎnjìng", en: "eyeglasses", collocation: "戴眼镜 / 找眼镜" },
            { zh: "离开", py: "líkāi", en: "to leave / depart", collocation: "离开教室 / 离开北京" },
            { zh: "清楚", py: "qīngchu", en: "clear", collocation: "看清楚 / 听清楚" },
            { zh: "帮忙", py: "bāngmáng", en: "to help / do a favor", collocation: "帮个忙 / 谢谢帮忙" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "______我还看见钥匙在桌子上，怎么一转眼就不见了？", answer: "刚才", options: ["刚才", "突然", "必须", "清楚"], en: "Just now I still saw the keys on the table, how did they disappear in the blink of an eye?" },
        { sentence: "天______黑了下来，紧接着就下起了大雨。", answer: "突然", options: ["突然", "刚才", "小心", "离开"], en: "The sky suddenly darkened, followed immediately by heavy rain." },
        { sentence: "不戴______的话，我连黑板上的大字都看______。", answer: "眼镜 / 不清楚", options: ["眼镜 / 不清楚", "眼睛 / 没看见", "帽子 / 听不见", "手机 / 找不到"], en: "Without wearing glasses, I can't even see the big characters on the blackboard clearly." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：哎呀，我的手机呢？刚才我还用它发微信呢！女：你看看是不是掉在沙发缝里了？",
          question: "男的在找什么？",
          options: ["A. 眼镜", "B. 手机", "C. 钥匙"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "不戴眼镜我根本看不清楚远处的东西。" },
          { key: "B", text: "别急，你再仔细想想刚才把护照放哪儿了。" },
          { key: "C", text: "火车还有十分钟就开了，我们必须马上进站。" },
          { key: "D", text: "我以前从来没去过上海，这次是第一次。" },
          { key: "E", text: "刚才王老师来找过你，让你去他办公室一趟。" },
          { key: "F", text: "谢谢你帮忙把这么重的箱子抬上楼。" }
        ],
        items: [
          { id: 11, prompt: "你怎么老是眯着眼睛看黑板？", answer: "A" },
          { id: 12, prompt: "糟糕！我的护照怎么突然找不到了？", answer: "B" },
          { id: 13, prompt: "外面下这么大雨，咱们能等雨停了再走吗？", answer: "C" },
          { id: 14, prompt: "你去过中国的南方城市吗？", answer: "D" },
          { id: 15, prompt: "我刚才去洗手间了，有人找我吗？", answer: "E" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "突然", py: "tūrán" },
          { key: "B", word: "必须", py: "bìxū" },
          { key: "C", word: "刚才", py: "gāngcái" },
          { key: "D", word: "清楚", py: "qīngchu" },
          { key: "E", word: "离开", py: "líkāi" },
          { key: "F", word: "小心", py: "xiǎoxīn" }
        ],
        items: [
          { id: 16, before: "我们正在操场上踢足球，", after: "刮起了大风。", answer: "A" },
          { id: 17, before: "地上有水，走路的时候一定要", after: "一点儿。", answer: "F" },
          { id: 18, before: "请你再说一遍，我刚才没听", after: "。", answer: "D" },
          { id: 19, before: "他", after: "还在这儿坐着，怎么一眨眼就走了？", answer: "C" },
          { id: 20, before: "进图书馆以前，", after: "把手机调成静音。", answer: "B" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "今天早上李明出门太着急，忘了拿手机。到了公司以后，他才发现手机不在包里。他赶紧借同事的电话给家里打了个电话，妈妈说手机就在他床头柜上放着呢。",
          question: "李明的手机在哪里？",
          options: ["A. 在公司包里", "B. 在出租车上", "C. 在家里床头柜上"],
          answer: 2
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "ěr", contextBefore: "小兔子的", contextAfter: "朵长长的。", answer: "耳", hint: "ear (耳朵)" },
        { id: 26, pinyin: "rú", contextBefore: "", contextAfter: "果明天下雨，我们就不去了。", answer: "如", hint: "if (如果)" },
        { id: 27, pinyin: "chá", contextBefore: "请检", contextAfter: "一下你的作业。", answer: "查", hint: "check / inspect (检查)" }
      ],
      writingPart2: [
        { id: 28, keyword: "电梯", scenario: "这栋楼有二十层，大家都在门口等升降梯。", sample: "这栋楼太高了，我们坐电梯上去吧。", tip: "量词常用“部”或“个”（一部电梯）。" },
        { id: 29, keyword: "安静", scenario: "图书馆里大家都在看书，没有人说话。", sample: "图书馆里非常安静，大家都在认真看书。", tip: "可作形容词或动词（请大家安静）。" },
        { id: 30, keyword: "检查", scenario: "做完试卷后，应该再看一遍有没有写错的地方。", sample: "交卷以前，一定要仔细检查一遍。", tip: "常见搭配：检查作业、检查身体。" }
      ]
    }
  },
  {
    id: 7,
    title: "我跟她都认识五年了",
    pinyin: "Wǒ gēn tā dōu rènshi wǔ nián le",
    en: "She and I have known each other for five years",
    classroom: {
      similarChars: [
        {
          pair: ["我", "找"],
          pinyins: ["wǒ", "zhǎo"],
          radicals: "丿 + 戈 vs 扌 + 戈",
          tip: "“找”用“扌”(提手旁)，表示用手去寻找；“我”左边是一撇一横。",
          examples: [
            { char: "我", words: ["我们 (wǒmen · we)", "自我介绍 (zìwǒ jièshào · self-intro)"] },
            { char: "找", words: ["找到 (zhǎodào · find)", "找钱 (zhǎo qián · give change)"] }
          ]
        },
        {
          pair: ["半", "伴"],
          pinyins: ["bàn", "bàn"],
          radicals: "独体字 vs 亻 (单人旁)",
          tip: "“半”是一半；加上单人旁“亻”变成“伴”，表示陪伴、伙伴。",
          examples: [
            { char: "半", words: ["半小时 (bàn xiǎoshí · half hour)", "一半 (yībàn · half)"] },
            { char: "伴", words: ["伙伴 (huǒbàn · partner)", "陪伴 (péibàn · accompany)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "干",
          readings: [
            { pinyin: "gàn", meaning: "do / work (干什么)", sentence: "周末你打算干什么？一起去打球吧。", sentencePy: "Zhōumò nǐ dǎsuàn gàn shénme? Yīqǐ qù dǎqiú ba.", sentenceEn: "What do you plan to do this weekend? Let's play ball together." },
            { pinyin: "gān", meaning: "dry / clean (干净)", sentence: "衣服已经晒干了，收进来吧。", sentencePy: "Yīfu yǐjīng shài gān le, shōu jìnlái ba.", sentenceEn: "The clothes have dried in the sun; bring them in." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "社交与友谊 · Friendship & Socializing",
          words: [
            { zh: "同事", py: "tóngshì", en: "colleague", collocation: "公司同事 / 老同事" },
            { zh: "以前", py: "yǐqián", en: "before / previously", collocation: "五年以前 / 以前不认识" },
            { zh: "结婚", py: "jiéhūn", en: "to get married", collocation: "快结婚了 / 结婚礼物" },
            { zh: "欢迎", py: "huānyíng", en: "to welcome", collocation: "欢迎光临 / 热烈欢迎" },
            { zh: "迟到", py: "chídào", en: "to be late", collocation: "上班迟到 / 从不迟到" },
            { zh: "刻", py: "kè", en: "quarter (15 minutes)", collocation: "八点一刻 / 差一刻九点" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "小张是我大学的同学，也是我现在公司的______。", answer: "同事", options: ["同事", "结婚", "欢迎", "迟到"], en: "Xiao Zhang is my college classmate and also my colleague at my current company." },
        { sentence: "现在是七点四十五，也就是差一______八点。", answer: "刻", options: ["刻", "半", "干", "找"], en: "It is 7:45 now, which is a quarter to eight." },
        { sentence: "我跟大卫在大学的时候就认识了，到现在______快六年了。", answer: "已经", options: ["已经", "以前", "刚才", "突然"], en: "David and I met back in college; by now it has been almost six years." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：你和林老师是怎么认识的？女：我们以前是同一所中学的老师，已经认识十多年了。",
          question: "他们是怎么认识的？",
          options: ["A. 在飞机上认识的", "B. 以前是同一所中学的老师", "C. 是邻居"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "是啊，我们从上大学开始就一直是好朋友。" },
          { key: "B", text: "他们打算下个月十号举行结婚典礼。" },
          { key: "C", text: "欢迎你下次有空再来我们学校参观。" },
          { key: "D", text: "对不起，路上太堵车了，所以我迟到了十分钟。" },
          { key: "E", text: "我以前在银行工作过三年，后来才来这家公司的。" },
          { key: "F", text: "差一刻九点，会议马上就要开始了。" }
        ],
        items: [
          { id: 11, prompt: "你跟王小姐认识多长时间了？", answer: "A" },
          { id: 12, prompt: "今天怎么这么晚才到办公室？", answer: "D" },
          { id: 13, prompt: "听说小李和女朋友快要结婚了？", answer: "B" },
          { id: 14, prompt: "现在几点了？我手表停了。", answer: "F" },
          { id: 15, prompt: "你来这家公司以前在哪儿工作？", answer: "E" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "同事", py: "tóngshì" },
          { key: "B", word: "迟到", py: "chídào" },
          { key: "C", word: "刻", py: "kè" },
          { key: "D", word: "欢迎", py: "huānyíng" },
          { key: "E", word: "以前", py: "yǐqián" },
          { key: "F", word: "找", py: "zhǎo" }
        ],
        items: [
          { id: 16, before: "我们公司规定每天早上九点上班，不能", after: "。", answer: "B" },
          { id: 17, before: "热情", after: "各位新同学来到北京大学学习！", answer: "D" },
          { id: 18, before: "下班以后，我经常跟", after: "一起去吃晚饭。", answer: "A" },
          { id: 19, before: "我三年前来中国，来中国", after: "我一句汉语也不会说。", answer: "E" },
          { id: 20, before: "电影两点一", after: "开演，我们两点整在电影院门口见面。", answer: "C" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "安娜和马丁是去年在汉语学习班认识的。因为他们都喜欢中国书法和京剧，所以很快就成了好朋友。每个周末，他们都会一起去博物馆或者听京剧，汉语水平提高得非常快。",
          question: "安娜和马丁为什么很快成了好朋友？",
          options: ["A. 因为他们住同一栋楼", "B. 因为他们有共同的爱好", "C. 因为他们是亲戚"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "jīn", contextBefore: "我买了两", contextAfter: "苹果。", answer: "斤", hint: "500 grams / catty (公斤/斤)" },
        { id: 26, pinyin: "ér", contextBefore: "他聪明", contextAfter: "且很努力。", answer: "而", hint: "and / yet (而且)" },
        { id: 27, pinyin: "gòng", contextBefore: "一", contextAfter: "多少钱？", answer: "共", hint: "altogether / total (一共)" }
      ],
      writingPart2: [
        { id: 28, keyword: "结婚", scenario: "这对年轻人穿着礼服，手里拿着鲜花。", sample: "他们上个星期刚刚结婚，看起来非常幸福。", tip: "离合词：结过婚、跟他结婚。" },
        { id: 29, keyword: "迟到", scenario: "上课铃响了十分钟，他才跑进教室。", sample: "因为早上起床晚了，他今天上课迟到了。", tip: "常说：迟到十分钟、不要迟到。" },
        { id: 30, keyword: "欢迎", scenario: "大家在机场举着牌子迎接外国朋友。", sample: "热烈欢迎大家来我们学校学习汉语。", tip: "欢迎+人+来/去+某地。" }
      ]
    }
  },
  {
    id: 8,
    title: "你去哪儿我就去哪儿",
    pinyin: "Nǐ qù nǎr wǒ jiù qù nǎr",
    en: "Wherever you go, I will go",
    classroom: {
      similarChars: [
        {
          pair: ["休", "体"],
          pinyins: ["xiū", "tǐ"],
          radicals: "亻 (单人旁) + 木 vs 本",
          tip: "“休”是人靠在树(木)旁休息；“体”右边是“本”(身体、体育)。",
          examples: [
            { char: "休", words: ["休息 (xiūxi · rest)", "午休 (wǔxiū · noon break)"] },
            { char: "体", words: ["身体 (shēntǐ · body/health)", "体育 (tǐyù · sports)"] }
          ]
        },
        {
          pair: ["困", "因"],
          pinyins: ["kùn", "yīn"],
          radicals: "囗 (全包围) + 木 vs 大",
          tip: "“困”里面是“木”(困倦、困难)；“因”里面是“大”(因为、原因)。",
          examples: [
            { char: "困", words: ["困了 (kùn le · sleepy)", "困难 (kùnnan · difficulty)"] },
            { char: "因", words: ["因为 (yīnwèi · because)", "原因 (yuányīn · reason)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "教",
          readings: [
            { pinyin: "jiào", meaning: "classroom / education (教室)", sentence: "同学们都已经坐在教室里等老师了。", sentencePy: "Tóngxuémen dōu yǐjīng zuò zài jiàoshì lǐ děng lǎoshī le.", sentenceEn: "The students are already sitting in the classroom waiting for the teacher." },
            { pinyin: "jiāo", meaning: "teach (教书/教汉语)", sentence: "李老师教我们口语和听力。", sentencePy: "Lǐ lǎoshī jiāo wǒmen kǒuyǔ hé tīnglì.", sentenceEn: "Teacher Li teaches us speaking and listening." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "旅游与放松 · Travel & Relaxation",
          words: [
            { zh: "休息", py: "xiūxi", en: "to rest", collocation: "好好休息 / 休息一会儿" },
            { zh: "困", py: "kùn", en: "sleepy", collocation: "又累又困 / 很困" },
            { zh: "几乎", py: "jīhū", en: "almost / nearly", collocation: "几乎每天 / 几乎全班" },
            { zh: "害怕", py: "hàipà", en: "to be afraid / scared", collocation: "别害怕 / 害怕坐飞机" },
            { zh: "熊猫", py: "xióngmāo", en: "panda", collocation: "大熊猫 / 看熊猫" },
            { zh: "见面", py: "jiànmiàn", en: "to meet", collocation: "跟朋友见面 / 明天见面" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "昨天晚上加班到凌晨两点，我现在觉得又累又______。", answer: "困", options: ["困", "因", "体", "教"], en: "I worked overtime until 2 AM last night; now I feel both tired and sleepy." },
        { sentence: "他特别喜欢中国文化，______每个周末都去博物馆。", answer: "几乎", options: ["几乎", "害怕", "休息", "熊猫"], en: "He really loves Chinese culture and goes to the museum almost every weekend." },
        { sentence: "你连续工作了四个小时了，快停下来______一会儿吧。", answer: "休息", options: ["休息", "体育", "见面", "困倦"], en: "You've been working continuously for four hours; stop and rest for a while." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：暑假你打算去哪儿旅游？男：你去哪儿我就去哪儿，咱们一起商量吧！",
          question: "男的是什么意思？",
          options: ["A. 他不想去旅游", "B. 他想跟女的一起去", "C. 他已经买好票了"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "走累了吧？前面有椅子，我们坐下来休息一会儿。" },
          { key: "B", text: "那我们明天下午三点在咖啡馆门口见面吧。" },
          { key: "C", text: "我想去成都看可爱的大熊猫，还要吃火锅。" },
          { key: "D", text: "别害怕，第一次坐飞机都有点儿紧张。" },
          { key: "E", text: "谁先到，谁就先买票进去占座位。" },
          { key: "F", text: "他几乎每天早上六点半就起床去操场跑步了。" }
        ],
        items: [
          { id: 11, prompt: "这次去四川旅游，你最想看什么？", answer: "C" },
          { id: 12, prompt: "咱们几点出发？谁去买电影票？", answer: "E" },
          { id: 13, prompt: "我已经爬不动山了，腿好酸啊。", answer: "A" },
          { id: 14, prompt: "飞机马上要起飞了，我心里有点儿紧张。", answer: "D" },
          { id: 15, prompt: "我想把这本字典还给你，咱们什么时候见？", answer: "B" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "休息", py: "xiūxi" },
          { key: "B", word: "困", py: "kùn" },
          { key: "C", word: "几乎", py: "jīhū" },
          { key: "D", word: "教室", py: "jiàoshì" },
          { key: "E", word: "熊猫", py: "xióngmāo" },
          { key: "F", word: "害怕", py: "hàipà" }
        ],
        items: [
          { id: 16, before: "动物园里的大", after: "正在津津有味地吃竹子。", answer: "E" },
          { id: 17, before: "下课铃响了，同学们纷纷走出", after: "。", answer: "D" },
          { id: 18, before: "我打了个哈欠，实在太", after: "了，想去睡觉。", answer: "B" },
          { id: 19, before: "这次考试非常简单，全班", after: "人人都考了九十分以上。", answer: "C" },
          { id: 20, before: "生病了就要多喝水、多", after: "，才能好得快。", answer: "A" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "上周末我们班组织去动物园玩儿。大家最喜欢看的是大熊猫。大熊猫胖胖的，黑眼圈，有的在树上睡觉，有的坐在地上吃竹子，样子可爱极了，同学们拍了好多照片。",
          question: "同学们在动物园里最喜欢看什么？",
          options: ["A. 老虎", "B. 大熊猫", "C. 长颈鹿"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "xīn", contextBefore: "小心，别粗", contextAfter: "大意。", answer: "心", hint: "heart / careful (粗心)" },
        { id: 26, pinyin: "fǎ", contextBefore: "这个办", contextAfter: "真不错。", answer: "法", hint: "method / way (办法)" },
        { id: 27, pinyin: "qí", contextBefore: "这件衣服", contextAfter: "实不贵。", answer: "其", hint: "actually (其实)" }
      ],
      writingPart2: [
        { id: 28, keyword: "休息", scenario: "跑完步后，大家坐在草地上喝水聊天。", sample: "跑完步以后，大家坐在草地上休息。", tip: "常见搭配：休息一会儿、好好休息。" },
        { id: 29, keyword: "见面", scenario: "两个好朋友约好周六在书店门口碰头。", sample: "他们约好周六上午在书店门口见面。", tip: "离合词：见一次面、跟朋友见面。" },
        { id: 30, keyword: "熊猫", scenario: "竹林里有一只黑白相间的可爱动物。", sample: "大熊猫是中国最有名的动物之一。", tip: "量词可用“只”（一只大熊猫）。" }
      ]
    }
  },
  {
    id: 9,
    title: "她的汉语说得跟中国人一样好",
    pinyin: "Tā de Hànyǔ shuō de gēn Zhōngguórén yīyàng hǎo",
    en: "She speaks Chinese just as well as a Chinese person",
    classroom: {
      similarChars: [
        {
          pair: ["爱", "受"],
          pinyins: ["ài", "shòu"],
          radicals: "爫 + 冖 + 友 vs 又",
          tip: "“爱”下面是“友”(朋友之间有爱)；“受”下面是“又”(接受、难受)。",
          examples: [
            { char: "爱", words: ["爱好 (àihào · hobby)", "可爱 (kě'ài · cute)"] },
            { char: "受", words: ["难受 (nánshòu · uncomfortable)", "接受 (jiēshòu · accept)"] }
          ]
        },
        {
          pair: ["跟", "银"],
          pinyins: ["gēn", "yín"],
          radicals: "足 (足字旁) vs 钅 (金字旁)",
          tip: "“跟”与脚走路跟随有关，是“足”字旁；“银”是金属，是“钅”金字旁。",
          examples: [
            { char: "跟", words: ["跟……一样 (gēn...yīyàng · same as)", "跟着 (gēnzhe · follow)"] },
            { char: "银", words: ["银行 (yínháng · bank)", "银色 (yínsè · silver)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "几",
          readings: [
            { pinyin: "jǐ", meaning: "how many / several (几个)", sentence: "你们班一共有多少个留学生？有十几个。", sentencePy: "Nǐmen bān yīgòng yǒu duōshao ge liúxuéshēng? Yǒu shí jǐ ge.", sentenceEn: "How many international students are in your class? More than ten." },
            { pinyin: "jī", meaning: "almost / small table (几乎/茶几)", sentence: "茶几上放着一壶刚泡好的龙井茶。", sentencePy: "Chájī shàng fàngzhe yī hú gāng pào hǎo de Lóngjǐng chá.", sentenceEn: "On the coffee table sits a pot of freshly brewed Longjing tea." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "学习与能力 · Study & Abilities",
          words: [
            { zh: "一样", py: "yīyàng", en: "the same", collocation: "跟……一样 / 一模一样" },
            { zh: "水平", py: "shuǐpíng", en: "level / standard", collocation: "汉语水平 / 提高水平" },
            { zh: "提高", py: "tígāo", en: "to improve / raise", collocation: "提高很快 / 提高成绩" },
            { zh: "流利", py: "liúlì", en: "fluent", collocation: "说得很流利 / 口语流利" },
            { zh: "爱好", py: "àihào", en: "hobby", collocation: "业余爱好 / 共同爱好" },
            { zh: "普通话", py: "pǔtōnghuà", en: "Mandarin Chinese", collocation: "说普通话 / 标准普通话" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "经过一年的努力，他的汉语口语______得非常快。", answer: "提高", options: ["提高", "流利", "爱好", "难受"], en: "After a year of hard work, his spoken Chinese improved very quickly." },
        { sentence: "玛丽的普通话说得非常______，跟中国人______。", answer: "流利 / 一样", options: ["流利 / 一样", "认真 / 差不多", "清楚 / 越来越", "水平 / 特别"], en: "Mary speaks Mandarin very fluently, just like a Chinese person." },
        { sentence: "我的______很广泛，画画、游泳、弹吉他我都喜欢。", answer: "爱好", options: ["爱好", "水平", "茶几", "接受"], en: "My hobbies are wide-ranging; I like painting, swimming, and playing guitar." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：安娜，你的普通话说得真标准，跟北京人一样！女：哪里哪里，我还差得远呢，以后还要请你多帮助。",
          question: "男的觉得安娜的普通话怎么样？",
          options: ["A. 听不太懂", "B. 说得很标准，跟北京人一样", "C. 还需要多练习发音"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "因为她每天坚持看中文新闻、跟中国朋友聊天。" },
          { key: "B", text: "这双鞋跟那双鞋的颜色和大小完全一样。" },
          { key: "C", text: "我最大的爱好就是周末去爬山和摄影。" },
          { key: "D", text: "多听多练，你的听力水平一定会很快提高的。" },
          { key: "E", text: "他不但会说英语和汉语，还会说一口流利的法语。" },
          { key: "F", text: "我今天感冒了，嗓子疼得非常难受。" }
        ],
        items: [
          { id: 11, prompt: "她的汉语水平怎么提高得这么快？", answer: "A" },
          { id: 12, prompt: "你平时有什么业余爱好？", answer: "C" },
          { id: 13, prompt: "我觉得自己的汉语听力总是听不懂，怎么办？", answer: "D" },
          { id: 14, prompt: "这两双运动鞋有什么区别吗？", answer: "B" },
          { id: 15, prompt: "你脸色不太好，是不是哪里不舒服？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "一样", py: "yīyàng" },
          { key: "B", word: "提高", py: "tígāo" },
          { key: "C", word: "流利", py: "liúlì" },
          { key: "D", word: "爱好", py: "àihào" },
          { key: "E", word: "水平", py: "shuǐpíng" },
          { key: "F", word: "难受", py: "nánshòu" }
        ],
        items: [
          { id: 16, before: "哥哥和弟弟长得几乎一模", after: "，外人常常分不清。", answer: "A" },
          { id: 17, before: "她能用汉语非常", after: "地讲中国历史故事。", answer: "C" },
          { id: 18, before: "阅读中文小说对", after: "写作能力很有帮助。", answer: "B" },
          { id: 19, before: "虽然他的钢琴", after: "很高，但他每天还是坚持练习。", answer: "E" },
          { id: 20, before: "吃坏了肚子，他现在觉得胃里非常", after: "。", answer: "F" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "大卫来中国留学才一年半，可是他的汉语说得非常流利，汉字也写得很漂亮。同学们问他有什么秘诀，他说：‘没什么秘诀，就是多交中国朋友，不怕说错，每天坚持看半个小时中文电视节目。’",
          question: "大卫提高汉语的方法是什么？",
          options: ["A. 每天背一百个生词", "B. 多交中国朋友并坚持看中文节目", "C. 只在教室里做练习题"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "zhǔ", contextBefore: "这是我的", contextAfter: "意。", answer: "主", hint: "idea / main (主意)" },
        { id: 26, pinyin: "cān", contextBefore: "我想", contextAfter: "加汉语比赛。", answer: "参", hint: "participate (参加)" },
        { id: 27, pinyin: "shì", contextBefore: "欢度", contextAfter: "界杯足球赛。", answer: "世", hint: "world (世界)" }
      ],
      writingPart2: [
        { id: 28, keyword: "一样", scenario: "两个双胞胎姐妹穿着相同的衣服，身高也相同。", sample: "这对双胞胎姐妹长得跟画儿里的一样可爱。", tip: "句式：A 跟 B 一样 (+形容词)。" },
        { id: 29, keyword: "提高", scenario: "每天练习口语后，他的成绩从70分变成了95分。", sample: "在老师的帮助下，他的汉语水平提高了很多。", tip: "常见搭配：提高水平、提高成绩。" },
        { id: 30, keyword: "爱好", scenario: "小明喜欢下象棋、集邮和打乒乓球。", sample: "下中国象棋是爷爷最大的爱好。", tip: "可作名词（我的爱好）或动词（爱好体育）。" }
      ]
    }
  },
  {
    id: 10,
    title: "数学比历史难多了",
    pinyin: "Shùxué bǐ lìshǐ nán duō le",
    en: "Math is much harder than history",
    classroom: {
      similarChars: [
        {
          pair: ["炼", "练"],
          pinyins: ["liàn", "liàn"],
          radicals: "火 (火字旁) vs 纟 (绞丝旁)",
          tip: "“炼”用火冶炼金属，是“火”字旁(锻炼)；“练”用丝线练习，是“纟”绞丝旁(练习)。",
          examples: [
            { char: "炼", words: ["锻炼 (duànliàn · exercise)", "冶炼 (yěliàn · smelt)"] },
            { char: "练", words: ["练习 (liànxí · practice)", "熟练 (shúliàn · skilled)"] }
          ]
        },
        {
          pair: ["历", "厉"],
          pinyins: ["lì", "lì"],
          radicals: "厂 + 力 vs 万",
          tip: "“历”里面是“力”(历史、日历)；“厉”里面是“万”(厉害)。",
          examples: [
            { char: "历", words: ["历史 (lìshǐ · history)", "经历 (jīnglì · experience)"] },
            { char: "厉", words: ["厉害 (lìhai · awesome/severe)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "要",
          readings: [
            { pinyin: "yāo", meaning: "demand / require (要求)", sentence: "老师对我们的发音要求非常严格。", sentencePy: "Lǎoshī duì wǒmen de fāyīn yāoqiú fēicháng yángé.", sentenceEn: "The teacher has very strict requirements for our pronunciation." },
            { pinyin: "yào", meaning: "want / need / will (需要/重要)", sentence: "学好一门外语需要时间和耐心。", sentencePy: "Xuéhǎo yī mén wàiyǔ xūyào shíjiān hé nàixīn.", sentenceEn: "Learning a foreign language well requires time and patience." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "学科与比较 · Subjects & Comparison",
          words: [
            { zh: "数学", py: "shùxué", en: "mathematics", collocation: "学数学 / 数学题" },
            { zh: "历史", py: "lìshǐ", en: "history", collocation: "中国历史 / 历史故事" },
            { zh: "体育", py: "tǐyù", en: "physical education / sports", collocation: "体育课 / 体育馆" },
            { zh: "成绩", py: "chéngjì", en: "grade / score", collocation: "考试成绩 / 成绩优秀" },
            { zh: "努力", py: "nǔlì", en: "hardworking / make effort", collocation: "努力学习 / 非常努力" },
            { zh: "要求", py: "yāoqiú", en: "requirement / demand", collocation: "提出要求 / 严格要求" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "我觉得______课比地理课有意思得多，因为可以听很多古代故事。", answer: "历史", options: ["历史", "数学", "锻炼", "要求"], en: "I think history class is much more interesting than geography class because we can hear many ancient stories." },
        { sentence: "为了取得好______，他每天晚上都复习到十一点。", answer: "成绩", options: ["成绩", "练习", "厉害", "体育"], en: "In order to get good grades, he reviews until 11 PM every night." },
        { sentence: "做完听力______以后，我还要去操场______身体。", answer: "练习 / 锻炼", options: ["练习 / 锻炼", "锻炼 / 练习", "历史 / 数学", "要求 / 努力"], en: "After finishing listening practice, I also want to go to the sports field to exercise." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：这次期末考试你考得怎么样？男：历史考了九十五分，可是数学太难了，比历史难多了，我只考了七十分。",
          question: "男的觉得哪门课更难？",
          options: ["A. 历史", "B. 数学", "C. 体育"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "今天比昨天冷多了，出门记得多穿一件羽绒服。" },
          { key: "B", text: "我对中国五千年的历史文化特别感兴趣。" },
          { key: "C", text: "只要你努力学习，期末成绩一定会有很大进步。" },
          { key: "D", text: "这双皮鞋比那双贵两百块钱，但是质量好得多。" },
          { key: "E", text: "老师要求我们每天写一篇一百字的汉语日记。" },
          { key: "F", text: "下午有体育课，同学们都穿着运动鞋去操场了。" }
        ],
        items: [
          { id: 11, prompt: "今天的天气怎么样？", answer: "A" },
          { id: 12, prompt: "为什么大家都喜欢买那双更贵的皮鞋？", answer: "D" },
          { id: 13, prompt: "你大学打算选择什么专业？", answer: "B" },
          { id: 14, prompt: "写作课老师给你们留了什么作业？", answer: "E" },
          { id: 15, prompt: "教室里怎么一个人都没有？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "成绩", py: "chéngjì" },
          { key: "B", word: "努力", py: "nǔlì" },
          { key: "C", word: "历史", py: "lìshǐ" },
          { key: "D", word: "练习", py: "liànxí" },
          { key: "E", word: "要求", py: "yāoqiú" },
          { key: "F", word: "数学", py: "shùxué" }
        ],
        items: [
          { id: 16, before: "这道", after: "题太复杂了，我算了半天也没算出来。", answer: "F" },
          { id: 17, before: "北京是一座有着悠久", after: "的文化名城。", answer: "C" },
          { id: 18, before: "学语言没有捷径，全靠平时多听、多说、多", after: "。", answer: "D" },
          { id: 19, before: "只要肯", after: "，就没有克服不了的困难。", answer: "B" },
          { id: 20, before: "爸爸看到我优秀的考试", after: "，高兴地笑了。", answer: "A" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "小华最喜欢的科目是历史，因为他觉得历史故事很有趣，记起来也很容易。但是他最怕上数学课，他总觉得数学公式太多，比历史难多了。最近在数学老师的帮助下，他每天多做练习，成绩慢慢提高了。",
          question: "小华以前为什么怕上数学课？",
          options: ["A. 因为数学老师太凶", "B. 因为数学公式多，觉得比历史难", "C. 因为数学课在早上第一节"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "bǎ", contextBefore: "请", contextAfter: "门关上。", answer: "把", hint: "preposition ba (把字句)" },
        { id: 26, pinyin: "fù", contextBefore: "晚上我要", contextAfter: "习生词。", answer: "复", hint: "review / repeat (复习)" },
        { id: 27, pinyin: "jù", contextBefore: "请用这个词造一个", contextAfter: "子。", answer: "句", hint: "sentence (句子)" }
      ],
      writingPart2: [
        { id: 28, keyword: "比", scenario: "哥哥身高185厘米，弟弟身高172厘米。", sample: "哥哥比弟弟高十多厘米。", tip: "比较句：A + 比 + B + 形容词 + 多了/得多/一点儿。" },
        { id: 29, keyword: "成绩", scenario: "发试卷了，小红考了100分，非常开心。", sample: "小红这次考试的成绩非常好，考了一百分。", tip: "常用动词：取得好成绩、提高成绩。" },
        { id: 30, keyword: "努力", scenario: "图书馆里，学生在认真地看书做笔记。", sample: "为了考上理想的研究生，他每天都非常努力。", tip: "可作形容词（很努力）或状语（努力学习）。" }
      ]
    }
  },
  {
    id: 11,
    title: "别忘了把空调关了",
    pinyin: "Bié wàngle bǎ kōngtiáo guān le",
    en: "Don't forget to turn off the air conditioner",
    classroom: {
      similarChars: [
        {
          pair: ["轻", "经"],
          pinyins: ["qīng", "jīng"],
          radicals: "车 (车字旁) vs 纟 (绞丝旁)",
          tip: "“轻”左边是“车”(轻重、年轻)；“经”左边是“纟”绞丝旁(已经、经常)。",
          examples: [
            { char: "轻", words: ["轻松 (qīngsōng · relaxed)", "年轻 (niánqīng · young)"] },
            { char: "经", words: ["经常 (jīngcháng · often)", "经过 (jīngguò · pass by)"] }
          ]
        },
        {
          pair: ["忘", "忙"],
          pinyins: ["wàng", "máng"],
          radicals: "亡 + 心 vs 忄 + 亡",
          tip: "上下结构心在底是“忘”(忘记)；左右结构竖心旁在左是“忙”(忙碌)。",
          examples: [
            { char: "忘", words: ["忘记 (wàngjì · forget)", "难忘 (nánwàng · unforgettable)"] },
            { char: "忙", words: ["帮忙 (bāngmáng · help)", "忙碌 (mánglù · busy)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "地",
          readings: [
            { pinyin: "dì", meaning: "earth / ground / place (地方/地铁)", sentence: "北京有很多好玩儿的地方。", sentencePy: "Běijīng yǒu hěn duō hǎowánr de dìfang.", sentenceEn: "Beijing has many fun places." },
            { pinyin: "de", meaning: "adverbial particle (高兴地说)", sentence: "孩子们在操场上开心地玩儿着。", sentencePy: "Háizimen zài cāochǎng shàng kāixīn de wánrzhe.", sentenceEn: "The children are playing happily on the playground." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "环保与日常习惯 · Eco-habits & Daily Life",
          words: [
            { zh: "空调", py: "kōngtiáo", en: "air conditioner", collocation: "开空调 / 关空调" },
            { zh: "习惯", py: "xíguàn", en: "habit / be used to", collocation: "好习惯 / 习惯了" },
            { zh: "节约", py: "jiéyuē", en: "to save / conserve", collocation: "节约用水 / 节约用电" },
            { zh: "电池", py: "diànchí", en: "battery", collocation: "换电池 / 旧电池" },
            { zh: "地铁", py: "dìtiě", en: "subway", collocation: "坐地铁 / 地铁站" },
            { zh: "护照", py: "hùzhào", en: "passport", collocation: "带护照 / 办护照" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "出门以前，请把桌子上的______和机票放进包里。", answer: "护照", options: ["护照", "空调", "电池", "地铁"], en: "Before leaving the house, please put the passport and plane ticket on the table into your bag." },
        { sentence: "早睡早起、每天看书是一个非常好的生活______。", answer: "习惯", options: ["习惯", "轻松", "经过", "忘记"], en: "Going to bed early, waking up early, and reading every day is a very good lifestyle habit." },
        { sentence: "遥控器没电了，需要换两节新______。", answer: "电池", options: ["电池", "空调", "地铁", "地方"], en: "The remote control is out of power and needs two new batteries." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：走吧，电影快开始了。男：等一下，我回去把卧室的空调关了，节约用电嘛。",
          question: "男的为什么要回去？",
          options: ["A. 拿电影票", "B. 关卧室的空调", "C. 换衣服"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "已经放进书包里了，你放心吧。" },
          { key: "B", text: "刚来北京的时候有点儿不习惯，现在已经完全适应了。" },
          { key: "C", text: "离开教室前，最后一个走的同学要把灯和空调关掉。" },
          { key: "D", text: "考试结束了，大家终于可以轻松地玩儿两天了。" },
          { key: "E", text: "旧电池不能随便乱扔，应该放进专门的垃圾桶。" },
          { key: "F", text: "坐地铁去机场又准时又环保，还不会堵车。" }
        ],
        items: [
          { id: 11, prompt: "别忘了把护照和学生证带上！", answer: "A" },
          { id: 12, prompt: "你在北方生活还习惯吗？", answer: "B" },
          { id: 13, prompt: "班长，每天放学后我们要注意什么？", answer: "C" },
          { id: 14, prompt: "废旧电池应该怎么处理？", answer: "E" },
          { id: 15, prompt: "明天去机场咱们打车还是坐地铁？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "习惯", py: "xíguàn" },
          { key: "B", word: "轻松", py: "qīngsōng" },
          { key: "C", word: "经过", py: "jīngguò" },
          { key: "D", word: "护照", py: "hùzhào" },
          { key: "E", word: "空调", py: "kōngtiáo" },
          { key: "F", word: "忘记", py: "wàngjì" }
        ],
        items: [
          { id: 16, before: "去银行办理业务时，外国人需要出示", after: "。", answer: "D" },
          { id: 17, before: "这箱子很", after: "，我一个人就能搬得动。", answer: "B" },
          { id: 18, before: "我每天上班都", after: "那家花店门口。", answer: "C" },
          { id: 19, before: "夏天如果把", after: "温度开得太低，很容易感冒。", answer: "E" },
          { id: 20, before: "他出门太急，把雨伞", after: "在公共汽车上了。", answer: "F" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "小李是一个非常注意环保的年轻人。在家里，他总是随手关灯、关空调；去超市买东西时，他习惯自己带布袋子，很少用塑料袋；上班的时候，他每天骑自行车或者坐地铁。",
          question: "小李去超市买东西时有什么习惯？",
          options: ["A. 买很多塑料袋", "B. 自己带布袋子", "C. 开车去"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "shēng", contextBefore: "请小", contextAfter: "说话。", answer: "声", hint: "voice / sound (声音)" },
        { id: 26, pinyin: "jiǎ", contextBefore: "寒", contextAfter: "快要到了。", answer: "假", hint: "vacation / holiday (寒假/暑假)" },
        { id: 27, pinyin: "pà", contextBefore: "我一点儿也不", contextAfter: "冷。", answer: "怕", hint: "afraid / fear (害怕)" }
      ],
      writingPart2: [
        { id: 28, keyword: "把", scenario: "他把桌上的咖啡喝完了。", sample: "他把杯子里的咖啡全喝完了。", tip: "把字句结构：主语 + 把 + 宾语 + 动词 + 结果/趋向补语。" },
        { id: 29, keyword: "习惯", scenario: "每天早上喝一杯温水，他坚持了好几年。", sample: "他已经养成了每天早上喝一杯温水的好习惯。", tip: "可作名词（好习惯）或动词（习惯早起）。" },
        { id: 30, keyword: "护照", scenario: "去机场办登机牌时，工作人员查看了证件。", sample: "办理登机手续的时候，请把护照和机票拿出来。", tip: "量词常用“本”（一本护照）。" }
      ]
    }
  },
  {
    id: 12,
    title: "把重要的东西放在我这儿吧",
    pinyin: "Bǎ zhòngyào de dōngxi fàng zài wǒ zhèr ba",
    en: "Put the important things here with me",
    classroom: {
      similarChars: [
        {
          pair: ["办", "为"],
          pinyins: ["bàn", "wèi"],
          radicals: "力 + 两点 vs 点 + 撇 + 横折钩 + 点",
          tip: "“办”中间是“力”，左右各一点(办法、办公室)；“为”先写点，再写撇(因为、为了)。",
          examples: [
            { char: "办", words: ["办法 (bànfǎ · method)", "办公室 (bàngōngshì · office)"] },
            { char: "为", words: ["因为 (yīnwèi · because)", "为了 (wèile · in order to)"] }
          ]
        },
        {
          pair: ["包", "句"],
          pinyins: ["bāo", "jù"],
          radicals: "勹 (包字头) + 巳 vs 口",
          tip: "“包”里面是“巳”(书包、钱包)；“句”里面是“口”(句子、造句)。",
          examples: [
            { char: "包", words: ["书包 (shūbāo · schoolbag)", "钱包 (qiánbāo · wallet)"] },
            { char: "句", words: ["句子 (jùzi · sentence)", "造句 (zàojù · make a sentence)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "着",
          readings: [
            { pinyin: "zháo", meaning: "feel / fall asleep / catch (着急/睡着)", sentence: "你别着急，飞机还有两个小时才起飞呢。", sentencePy: "Nǐ bié zháojí, fēijī hái yǒu liǎng ge xiǎoshí cái qǐfēi ne.", sentenceEn: "Don't worry, the plane won't take off for another two hours." },
            { pinyin: "zhe", meaning: "continuous aspect particle (拿着/笑着)", sentence: "他手里拿着一把雨伞。", sentencePy: "Tā shǒulǐ názhe yī bǎ yǔsǎn.", sentenceEn: "He is holding an umbrella in his hand." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "安全与保管 · Safety & Safekeeping",
          words: [
            { zh: "重要", py: "zhòngyào", en: "important", collocation: "最重要的事 / 重要文件" },
            { zh: "着急", py: "zháojí", en: "anxious / worried", collocation: "别着急 / 非常着急" },
            { zh: "办法", py: "bànfǎ", en: "method / solution", collocation: "想办法 / 好办法" },
            { zh: "钱包", py: "qiánbāo", en: "wallet", collocation: "丢了钱包 / 放进钱包" },
            { zh: "放", py: "fàng", en: "to put / place", collocation: "放在桌子上 / 放好" },
            { zh: "照顾", py: "zhàogù", en: "to take care of", collocation: "照顾孩子 / 互相照顾" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "遇到困难时，我们要冷静地想______，千万不要______。", answer: "办法 / 着急", options: ["办法 / 着急", "因为 / 拿着", "钱包 / 重要", "照顾 / 办公室"], en: "When encountering difficulties, we must calmly think of a solution and definitely not panic." },
        { sentence: "去体育馆打球的时候，把手机和______放在我这儿保管吧。", answer: "钱包", options: ["钱包", "句子", "办法", "着急"], en: "When going to the gym to play ball, leave your phone and wallet here with me for safekeeping." },
        { sentence: "身体健康比什么都______，工作再忙也要按时吃饭。", answer: "重要", options: ["重要", "着急", "因为", "拿着"], en: "Physical health is more important than anything else; no matter how busy work is, eat on time." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：我要去游泳了，手机和护照放哪儿比较安全？女：把重要的东西放在我这儿吧，我帮你看着。",
          question: "男的要去干什么？",
          options: ["A. 去游泳", "B. 去银行", "C. 去办公室"],
          answer: 0
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "别着急，慢慢找，肯定还在房间里。" },
          { key: "B", text: "好的，我把护照和钱包都放在你包里。" },
          { key: "C", text: "这个问题我已经想到一个很好的解决办法了。" },
          { key: "D", text: "谢谢你这几天帮我照顾家里的那只小猫。" },
          { key: "E", text: "请把你的名字写在作业本的第一页。" },
          { key: "F", text: "他昨晚太累了，刚躺在床上就睡着了。" }
        ],
        items: [
          { id: 11, prompt: "去爬山时带太多东西不方便，怎么办？", answer: "B" },
          { id: 12, prompt: "糟糕，我的学生证怎么不见了？", answer: "A" },
          { id: 13, prompt: "我出差回来了，小猫这几天乖不乖？", answer: "D" },
          { id: 14, prompt: "这道难题你们想出办法来了吗？", answer: "C" },
          { id: 15, prompt: "他怎么这么快就打呼噜了？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "重要", py: "zhòngyào" },
          { key: "B", word: "着急", py: "zháojí" },
          { key: "C", word: "办法", py: "bànfǎ" },
          { key: "D", word: "照顾", py: "zhàogù" },
          { key: "E", word: "办公室", py: "bàngōngshì" },
          { key: "F", word: "钱包", py: "qiánbāo" }
        ],
        items: [
          { id: 16, before: "王老师现在不在", after: "，他去教室上课了。", answer: "E" },
          { id: 17, before: "今天下午有一个非常", after: "的会议，请准时参加。", answer: "A" },
          { id: 18, before: "父母年纪大了，我们应该多花时间", after: "他们。", answer: "D" },
          { id: 19, before: "别", after: "，离火车开车还有四十分钟呢。", answer: "B" },
          { id: 20, before: "你一定能想出好", after: "来解决这个问题的。", answer: "C" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "去旅游的时候，安全是最重要的。出门前，要把护照、身份证、银行卡等重要物品放好，最好不要把所有的钱都放在一个包里。坐车或者逛街时，也要注意看管好自己的随身物品。",
          question: "这段话主要告诉我们旅游时要注意什么？",
          options: ["A. 多带好吃的零食", "B. 保管好重要物品，注意安全", "C. 多拍风景照"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "fēng", contextBefore: "外面刮大", contextAfter: "了。", answer: "风", hint: "wind (刮风)" },
        { id: 26, pinyin: "jì", contextBefore: "一年有四个", contextAfter: "节。", answer: "季", hint: "season (季节)" },
        { id: 27, pinyin: "liáng", contextBefore: "秋天的天气很", contextAfter: "快。", answer: "凉", hint: "cool (凉快)" }
      ],
      writingPart2: [
        { id: 28, keyword: "着急", scenario: "看着手表，公共汽车还没来，他满头大汗。", sample: "时间快到了，车还没来，他非常着急。", tip: "可作谓语（别着急）或补语（急得不得了）。" },
        { id: 29, keyword: "办法", scenario: "门锁坏了打不开，大家在商量怎么进去。", sample: "大家一起想办法把门打开了。", tip: "常见搭配：想办法、有办法、好办法。" },
        { id: 30, keyword: "照顾", scenario: "妈妈生病卧床，女儿在床边端水喂药。", sample: "妈妈生病了，女儿在医院里细心地照顾她。", tip: "常见搭配：照顾病人、照顾孩子。" }
      ]
    }
  },
  {
    id: 13,
    title: "我是走回来的",
    pinyin: "Wǒ shì zǒu huílái de",
    en: "I walked back",
    classroom: {
      similarChars: [
        {
          pair: ["白", "自"],
          pinyins: ["bái", "zì"],
          radicals: "白 (里面一横) vs 自 (里面两横)",
          tip: "“白”中间只有一横(白色、明白)；“自”中间有两横(自己、自行车)。",
          examples: [
            { char: "白", words: ["明白 (míngbai · understand)", "白天 (báitiān · daytime)"] },
            { char: "自", words: ["自行车 (zìxíngchē · bicycle)", "自己 (zìjǐ · oneself)"] }
          ]
        },
        {
          pair: ["拿", "合"],
          pinyins: ["ná", "hé"],
          radicals: "合 + 手 vs 人 + 一 + 口",
          tip: "“合”下面加上“手”就是“拿”(拿东西、拿回来)。",
          examples: [
            { char: "拿", words: ["拿来 (nálái · bring)", "拿手菜 (náshǒucài · signature dish)"] },
            { char: "合", words: ["合适 (héshì · suitable)", "合作 (hézuò · cooperate)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "只",
          readings: [
            { pinyin: "zhī", meaning: "measure word for animals/one of pair (一只猫)", sentence: "我家养了一只非常可爱的白色小狗。", sentencePy: "Wǒ jiā yǎngle yī zhī fēicháng kě'ài de báisè xiǎogǒu.", sentenceEn: "My family keeps a very cute little white dog." },
            { pinyin: "zhǐ", meaning: "only / merely (只有/只要)", sentence: "书包里只有两本书和一支笔。", sentencePy: "Shūbāo lǐ zhǐ yǒu liǎng běn shū hé yī zhī bǐ.", sentenceEn: "There are only two books and one pen in the schoolbag." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "交通与方向 · Transport & Direction",
          words: [
            { zh: "自行车", py: "zìxíngchē", en: "bicycle", collocation: "骑自行车 / 买自行车" },
            { zh: "明白", py: "míngbai", en: "to understand / clear", collocation: "听明白了 / 弄明白" },
            { zh: "一般", py: "yībān", en: "generally / ordinary", collocation: "一般来说 / 味道一般" },
            { zh: "愿意", py: "yuànyì", en: "willing / would like to", collocation: "很愿意 / 愿意帮忙" },
            { zh: "办公室", py: "bàngōngshì", en: "office", collocation: "回办公室 / 老师办公室" },
            { zh: "经过", py: "jīngguò", en: "to pass through / via", collocation: "经过超市 / 经过讨论" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "我家离学校不远，______情况下我都是骑______去上课。", answer: "一般 / 自行车", options: ["一般 / 自行车", "明白 / 公共汽车", "愿意 / 出租车", "只有 / 飞机"], en: "My home isn't far from school; under normal circumstances I ride a bicycle to class." },
        { sentence: "老师刚才讲的语法点，大家都听______了吗？", answer: "明白", options: ["明白", "自己", "一般", "愿意"], en: "Did everyone understand the grammar point the teacher just explained?" },
        { sentence: "虽然路有点儿远，但天气这么好，我______走回去。", answer: "愿意", options: ["愿意", "明白", "一般", "只有"], en: "Although the road is a bit far, the weather is so nice that I'm willing to walk back." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：外面下着小雨呢，你怎么没打车回来？男：雨不大，而且离家只有一站路，我是走回来的。",
          question: "男的是怎么回来的？",
          options: ["A. 打车回来的", "B. 骑车回来的", "C. 走回来的"],
          answer: 2
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "因为路不太远，所以我是骑自行车回来的。" },
          { key: "B", text: "我完全听明白了，谢谢老师的耐心解释。" },
          { key: "C", text: "一般周末我都会在家洗洗衣服、看看书。" },
          { key: "D", text: "没问题，我非常愿意帮你练习汉语口语。" },
          { key: "E", text: "我刚才去书店买了几本中文杂志回来。" },
          { key: "F", text: "这只小猫只有三个月大，特别喜欢喝牛奶。" }
        ],
        items: [
          { id: 11, prompt: "今天下班这么早，你是怎么回家的？", answer: "A" },
          { id: 12, prompt: "这个句子的意思你听明白了吗？", answer: "B" },
          { id: 13, prompt: "你愿意当我的语伴，每天跟我聊十分钟吗？", answer: "D" },
          { id: 14, prompt: "你手里拿的是什么东西？", answer: "E" },
          { id: 15, prompt: "你周末一般都安排些什么活动？", answer: "C" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "明白", py: "míngbai" },
          { key: "B", word: "一般", py: "yībān" },
          { key: "C", word: "愿意", py: "yuànyì" },
          { key: "D", word: "自行车", py: "zìxíngchē" },
          { key: "E", word: "只有", py: "zhǐyǒu" },
          { key: "F", word: "拿", py: "ná" }
        ],
        items: [
          { id: 16, before: "骑", after: "既能锻炼身体，又环保不堵车。", answer: "D" },
          { id: 17, before: "北京的冬天", after: "从十二月开始变得非常冷。", answer: "B" },
          { id: 18, before: "只要你", after: "努力，就没有学不好的东西。", answer: "C" },
          { id: 19, before: "桌子上", after: "一杯水，没有咖啡。", answer: "E" },
          { id: 20, before: "请你帮我把书架上的那本词典", after: "过来。", answer: "F" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "今天下午下班的时候，地铁站人特别多，排队要等很久。王先生看天气很凉快，决定不坐地铁了，他扫了一辆共享单车，沿着河边慢慢骑回家。一路上吹着微风，欣赏着风景，比坐地铁舒服多了。",
          question: "王先生今天下班是怎么回家的？",
          options: ["A. 坐地铁回家的", "B. 骑共享单车回家的", "C. 打出租车回家的"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "nán", contextBefore: "我家在学校的", contextAfter: "边。", answer: "南", hint: "south (南边)" },
        { id: 26, pinyin: "jiā", contextBefore: "欢迎参", contextAfter: "我们的晚会。", answer: "加", hint: "add / join (参加)" },
        { id: 27, pinyin: "lǐ", contextBefore: "这是一份生日", contextAfter: "物。", answer: "礼", hint: "gift / polite (礼物)" }
      ],
      writingPart2: [
        { id: 28, keyword: "明白", scenario: "看了说明书后，他终于知道怎么使用新手机了。", sample: "看了说明书以后，我终于弄明白怎么用了。", tip: "常见结果补语：听明白、看明白、想明白。" },
        { id: 29, keyword: "一般", scenario: "平时晚上十点半睡觉，周末会晚一点。", sample: "我一般晚上十点半左右睡觉。", tip: "可作副词（一般……）或形容词（成绩一般）。" },
        { id: 30, keyword: "愿意", scenario: "大家都很乐意帮助新来的留学生。", sample: "同学们都非常愿意帮助新来的留学生。", tip: "否定形式：不愿意。" }
      ]
    }
  },
  {
    id: 14,
    title: "你把水果拿过来",
    pinyin: "Nǐ bǎ shuǐguǒ ná guòlái",
    en: "Bring the fruit over here",
    classroom: {
      similarChars: [
        {
          pair: ["听", "诉"],
          pinyins: ["tīng", "sù"],
          radicals: "口 (口字旁) vs 讠 (言字旁)",
          tip: "“听”左边是“口”(听说、听音乐)；“诉”左边是“讠”言字旁(告诉)。",
          examples: [
            { char: "听", words: ["听说 (tīngshuō · hear that)", "好听 (hǎotīng · pleasant to hear)"] },
            { char: "诉", words: ["告诉 (gàosu · tell)", "诉说 (sùshuō · recount)"] }
          ]
        },
        {
          pair: ["刮", "乱"],
          pinyins: ["guā", "luàn"],
          radicals: "舌 + 刂 vs 舌 + 乚",
          tip: "“刮”右边是立刀旁“刂”(刮风)；“乱”右边是竖弯钩“乚”(乱七八糟)。",
          examples: [
            { char: "刮", words: ["刮风 (guāfēng · blow wind)", "刮胡子 (guā húzi · shave)"] },
            { char: "乱", words: ["很乱 (hěn luàn · very messy)", "乱放 (luàn fàng · put randomly)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "相",
          readings: [
            { pinyin: "xiāng", meaning: "mutually / each other (相信/互相)", sentence: "我相信你一定能通过这次考试。", sentencePy: "Wǒ xiāngxìn nǐ yīdìng néng tōngguò zhè cì kǎoshì.", sentenceEn: "I believe you can definitely pass this exam." },
            { pinyin: "xiàng", meaning: "appearance / photo (照相机)", sentence: "爷爷用照相机给我们拍了全家福。", sentencePy: "Yéye yòng zhàoxiàngjī gěi wǒmen pāile quánjiāfú.", sentenceEn: "Grandpa took a family photo for us with a camera." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "动作与趋向 · Actions & Direction",
          words: [
            { zh: "过来", py: "guòlái", en: "come over", collocation: "拿过来 / 走过来" },
            { zh: "过去", py: "guòqù", en: "go over / in the past", collocation: "送过去 / 走过去" },
            { zh: "刮风", py: "guāfēng", en: "to blow (wind)", collocation: "刮大风 / 外面刮风了" },
            { zh: "叔叔", py: "shūshu", en: "uncle", collocation: "王叔叔 / 警察叔叔" },
            { zh: "阿姨", py: "āyí", en: "aunt", collocation: "李阿姨 / 热情的阿姨" },
            { zh: "故事", py: "gùshi", en: "story", collocation: "讲故事 / 历史故事" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "客人来了，快把洗好的葡萄端______吧。", answer: "过来", options: ["过来", "过去", "刮风", "告诉"], en: "Guests are here, quickly bring the washed grapes over." },
        { sentence: "麻烦你______小王，明天上午九点在会议室开会。", answer: "告诉", options: ["告诉", "听说", "相信", "故事"], en: "Please tell Xiao Wang that there is a meeting in the conference room at 9 AM tomorrow." },
        { sentence: "冬天北京经常______，出门最好戴上帽子和围巾。", answer: "刮风", options: ["刮风", "照相", "乱放", "过来"], en: "In winter, Beijing is often windy; it's best to wear a hat and scarf when going out." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：小刚，厨房桌子上洗好了西瓜，你把水果拿过来请叔叔阿姨吃。男：好的，我马上就端出来。",
          question: "妈妈让小刚做什么？",
          options: ["A. 去超市买西瓜", "B. 把厨房里的水果拿过来", "C. 去楼下接叔叔阿姨"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "好的，我这就去厨房把西瓜端过来。" },
          { key: "B", text: "请把那本字典递过去给坐在后面的同学。" },
          { key: "C", text: "妈妈每天晚上睡觉前都会给妹妹讲一个童话故事。" },
          { key: "D", text: "外面刮大风了，快把阳台的窗户关上吧。" },
          { key: "E", text: "你放心吧，我一定会把这个好消息告诉他的。" },
          { key: "F", text: "我相信只要努力，梦想就一定能实现。" }
        ],
        items: [
          { id: 11, prompt: "客人坐在客厅里呢，你把水果拿过来吧。", answer: "A" },
          { id: 12, prompt: "风这么大，阳台上晾的衣服都要吹掉了！", answer: "D" },
          { id: 13, prompt: "如果见到李明，别忘了把开会时间告诉他。", answer: "E" },
          { id: 14, prompt: "妹妹为什么每天晚上都吵着要听故事？", answer: "C" },
          { id: 15, prompt: "小王没有词典，你把你的借给他用一下吧。", answer: "B" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "告诉", py: "gàosu" },
          { key: "B", word: "刮风", py: "guāfēng" },
          { key: "C", word: "故事", py: "gùshi" },
          { key: "D", word: "过来", py: "guòlái" },
          { key: "E", word: "相信", py: "xiāngxìn" },
          { key: "F", word: "阿姨", py: "āyí" }
        ],
        items: [
          { id: 16, before: "邻居家的大", after: "对我们留学生特别关心。", answer: "F" },
          { id: 17, before: "你能走", after: "帮我看看这道题怎么做吗？", answer: "D" },
          { id: 18, before: "这个民间", after: "非常感人，很多人都看哭了。", answer: "C" },
          { id: 19, before: "没有人", after: "他会做出这样的事情。", answer: "E" },
          { id: 20, before: "今天不仅降温了，而且还", after: "了。", answer: "B" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "周六上午，王叔叔和李阿姨来我家做客。爸爸在书房跟王叔叔下象棋，妈妈在厨房准备午饭。我把洗好的苹果、香蕉和西瓜端到客厅的茶几上，还给他们泡了两杯热茶。",
          question: "爸爸正在做什么？",
          options: ["A. 在厨房做饭", "B. 跟王叔叔下象棋", "C. 洗水果"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "xìn", contextBefore: "我相", contextAfter: "你的话。", answer: "信", hint: "believe / letter (相信)" },
        { id: 26, pinyin: "gù", contextBefore: "爷爷在讲", contextAfter: "事。", answer: "故", hint: "story / reason (故事)" },
        { id: 27, pinyin: "bèi", contextBefore: "蛋糕", contextAfter: "弟弟吃完了。", answer: "被", hint: "passive marker bei (被字句)" }
      ],
      writingPart2: [
        { id: 28, keyword: "刮风", scenario: "树叶被吹得满天飞，行人裹紧了外套。", sample: "外面刮大风了，出门记得戴上帽子。", tip: "离合词：刮了一场大风、刮起风来。" },
        { id: 29, keyword: "故事", scenario: "爷爷坐在椅子上，几个小朋友围在旁边听得入迷。", sample: "爷爷每天晚上都给孩子们讲有趣的故事。", tip: "量词用“个”（一个故事）。" },
        { id: 30, keyword: "相信", scenario: "他平时非常认真，大家觉得他肯定能成功。", sample: "我们都相信他一定能取得好成绩。", tip: "常见搭配：相信自己、相信朋友。" }
      ]
    }
  },
  {
    id: 15,
    title: "其他都没什么问题",
    pinyin: "Qítā dōu méi shénme wèntí",
    en: "Everything else has no problems",
    classroom: {
      similarChars: [
        {
          pair: ["怕", "拍"],
          pinyins: ["pà", "pāi"],
          radicals: "忄 (竖心旁) vs 扌 (提手旁)",
          tip: "“怕”是心理恐惧，用“忄”竖心旁(害怕)；“拍”用手拍打或拍照，用“扌”提手旁(拍照)。",
          examples: [
            { char: "怕", words: ["害怕 (hàipà · afraid)", "恐怕 (kǒngpà · I'm afraid that)"] },
            { char: "拍", words: ["拍照 (pāizhào · take photo)", "拍球 (pāi qiú · bounce a ball)"] }
          ]
        },
        {
          pair: ["感", "盛"],
          pinyins: ["gǎn", "shèng"],
          radicals: "咸 + 心 vs 成 + 皿",
          tip: "“感”下面是“心”(感冒、感动)；“盛”下面是“皿”(盛饭、盛开)。",
          examples: [
            { char: "感", words: ["感冒 (gǎnmào · catch a cold)", "感兴趣 (gǎn xìngqù · interested)"] },
            { char: "盛", words: ["盛饭 (chéng fàn · scoop rice)", "盛开 (shèngkāi · in full bloom)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "了",
          readings: [
            { pinyin: "le", meaning: "completion / change of state (下雨了)", sentence: "雨停了，太阳出来了。", sentencePy: "Yǔ tíng le, tàiyáng chūlái le.", sentenceEn: "The rain stopped, and the sun came out." },
            { pinyin: "liǎo", meaning: "finish / capable of (受不了/了解)", sentence: "夏天的天气太热了，我真受不了。", sentencePy: "Xiàtiān de tiānqì tài rè le, wǒ zhēn shòu bù liǎo.", sentenceEn: "Summer weather is too hot; I really can't stand it." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "学习与态度 · Study & Attitude",
          words: [
            { zh: "其他", py: "qítā", en: "other / else", collocation: "其他人 / 其他问题" },
            { zh: "发烧", py: "fāshāo", en: "have a fever", collocation: "有点儿发烧 / 退烧" },
            { zh: "感冒", py: "gǎnmào", en: "catch a cold", collocation: "得感冒 / 吃感冒药" },
            { zh: "除了", py: "chúle", en: "besides / except", collocation: "除了……以外" },
            { zh: "新闻", py: "xīnwén", en: "news", collocation: "看新闻 / 听新闻" },
            { zh: "世界", py: "shìjiè", en: "world", collocation: "全世界 / 世界各地" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "______听力稍微有点儿难以外，______部分我都觉得挺简单的。", answer: "除了 / 其他", options: ["除了 / 其他", "因为 / 恐怕", "害怕 / 感冒", "了解 / 新闻"], en: "Except for listening being slightly difficult, I thought all the other sections were quite easy." },
        { sentence: "他昨天淋了雨，今天早上开始流鼻涕、______，还______。", answer: "感冒 / 发烧", options: ["感冒 / 发烧", "拍照 / 害怕", "新闻 / 世界", "了解 / 清楚"], en: "He got caught in the rain yesterday; this morning he started having a runny nose, caught a cold, and also has a fever." },
        { sentence: "爸爸每天晚上七点都要准时看电视______，______国内外大事。", answer: "新闻 / 了解", options: ["新闻 / 了解", "故事 / 害怕", "世界 / 感冒", "其他 / 发烧"], en: "Dad watches the TV news on time at 7 PM every evening to learn about major domestic and international events." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：医生，我的检查结果怎么样？男：除了有点儿贫血以外，其他都没什么问题，平时注意多休息就行了。",
          question: "女的的身体怎么样？",
          options: ["A. 病得很严重", "B. 除了有点儿贫血，其他没问题", "C. 需要马上住院"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "除了语法有一点儿小错误以外，其他都没什么问题。" },
          { key: "B", text: "我有点儿感冒发烧，想去医院看看医生。" },
          { key: "C", text: "我很喜欢看国际新闻，这样可以了解世界各地的变化。" },
          { key: "D", text: "这道题太难了，全班除了张明以外，没有一个人做出来。" },
          { key: "E", text: "天气太冷了，我实在受不了，快把暖气打开吧。" },
          { key: "F", text: "我对中国的传统节日和美食非常感兴趣。" }
        ],
        items: [
          { id: 11, prompt: "老师，我写的这篇汉语作文怎么样？", answer: "A" },
          { id: 12, prompt: "你怎么不去上课，往医院方向走呢？", answer: "B" },
          { id: 13, prompt: "你平时喜欢看什么电视节目？", answer: "C" },
          { id: 14, prompt: "最后那道附加题有人做出来了吗？", answer: "D" },
          { id: 15, prompt: "你为什么对中国文化了解得这么多？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "其他", py: "qítā" },
          { key: "B", word: "除了", py: "chúle" },
          { key: "C", word: "感冒", py: "gǎnmào" },
          { key: "D", word: "新闻", py: "xīnwén" },
          { key: "E", word: "了解", py: "liǎojiě" },
          { key: "F", word: "发烧", py: "fāshāo" }
        ],
        items: [
          { id: 16, before: "我们班", after: "大卫以外，大家都是今年九月来北京的。", answer: "B" },
          { id: 17, before: "这件衣服颜色很好看，就是袖子有点儿长，", after: "都很合适。", answer: "A" },
          { id: 18, before: "量了一下体温，三十八度五，确实", after: "了。", answer: "F" },
          { id: 19, before: "他在中国生活了十年，非常", after: "中国人的生活习惯。", answer: "E" },
          { id: 20, before: "季节变化的时候，最容易得", after: "。", answer: "C" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "林娜最近参加了学校的汉语演讲比赛。比赛前她非常紧张，怕自己忘词。老师鼓励她说：‘你的发音很标准，内容写得也很好，除了语速稍微快了一点儿以外，其他都没什么问题。放慢一点儿说，你一定能拿第一名！’",
          question: "老师觉得林娜演讲时需要注意什么？",
          options: ["A. 发音要更标准", "B. 语速放慢一点儿", "C. 换一个演讲题目"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "duàn", contextBefore: "这", contextAfter: "时间我非常忙。", answer: "段", hint: "section / period (一段时间)" },
        { id: 26, pinyin: "mǎ", contextBefore: "草原上有很多", contextAfter: "。", answer: "马", hint: "horse (骑马)" },
        { id: 27, pinyin: "hé", contextBefore: "小船在", contextAfter: "里游。", answer: "河", hint: "river (黄河/小河)" }
      ],
      writingPart2: [
        { id: 28, keyword: "除了", scenario: "桌上除了苹果以外，还有香蕉和葡萄。", sample: "桌子上除了苹果以外，还有很多香蕉和葡萄。", tip: "结构：除了……以外，都/还/也……。" },
        { id: 29, keyword: "感冒", scenario: "冬天穿得太少，他一直在打喷嚏、流鼻涕。", sample: "因为穿得太少，他昨天感冒了。", tip: "常见搭配：得感冒、感冒药。" },
        { id: 30, keyword: "新闻", scenario: "爷爷戴着老花镜在看早晨的报纸。", sample: "爷爷每天早上都要看报纸上的新闻。", tip: "常见搭配：看新闻、听新闻、一条新闻。" }
      ]
    }
  },
  {
    id: 16,
    title: "我现在累得下了班就想睡觉",
    pinyin: "Wǒ xiànzài lèi de xiàle bān jiù xiǎng shuìjiào",
    en: "I am so tired right now that I just want to sleep right after work",
    classroom: {
      similarChars: [
        {
          pair: ["能", "熊"],
          pinyins: ["néng", "xióng"],
          radicals: "能 + 灬 (四点底)",
          tip: "“能”字下面加上四点底“灬”(像熊的四只脚爪)就是“熊”(熊猫、黑熊)。",
          examples: [
            { char: "能", words: ["能力 (nénglì · ability)", "可能 (kěnéng · maybe)"] },
            { char: "熊", words: ["熊猫 (xióngmāo · panda)", "北极熊 (běijíxióng · polar bear)"] }
          ]
        },
        {
          pair: ["城市", "诚实"],
          pinyins: ["chéngshì", "chéngshí"],
          radicals: "土 (提土旁) vs 讠 (言字旁)",
          tip: "“城”左边是“土”，指城市；“诚”左边是“讠”，指说话真诚诚实。",
          examples: [
            { char: "城", words: ["城市 (chéngshì · city)", "长城 (Chángchéng · Great Wall)"] },
            { char: "诚", words: ["诚实 (chéngshí · honest)", "真诚 (zhēnchéng · sincere)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "长",
          readings: [
            { pinyin: "zhǎng", meaning: "grow / chief / elder (长大/校长)", sentence: "孩子们一天天长大了，越来越懂事了。", sentencePy: "Háizimen yītiāntiān zhǎngdà le, yuèláiyuè dǒngshì le.", sentenceEn: "The children are growing up day by day and becoming more sensible." },
            { pinyin: "cháng", meaning: "long (长城/很长)", sentence: "万里长城是世界著名的建筑奇迹。", sentencePy: "Wànlǐ Chángchéng shì shìjiè zhùmíng de jiànzhù qíjì.", sentenceEn: "The Great Wall is a world-famous architectural wonder." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "程度与生活状态 · Degree & Daily State",
          words: [
            { zh: "累得……", py: "lèi de...", en: "so tired that...", collocation: "累得不想动 / 累得睡着了" },
            { zh: "城市", py: "chéngshì", en: "city", collocation: "大城市 / 沿海城市" },
            { zh: "如果", py: "rúguǒ", en: "if", collocation: "如果……就……" },
            { zh: "认为", py: "rènwéi", en: "to think / consider", collocation: "我认为 / 大家认为" },
            { zh: "皮鞋", py: "píxié", en: "leather shoes", collocation: "穿皮鞋 / 擦皮鞋" },
            { zh: "帽子", py: "màozi", en: "hat / cap", collocation: "戴帽子 / 买帽子" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "最近公司项目太多了，我每天都忙______连吃饭的时间都没有。", answer: "得", options: ["得", "的", "地", "着"], en: "There are too many company projects lately; I'm so busy every day that I don't even have time to eat." },
        { sentence: "______明天天气好的话，我们就去爬长城。", answer: "如果", options: ["如果", "认为", "可能", "城市"], en: "If the weather is nice tomorrow, we will go climb the Great Wall." },
        { sentence: "很多人______大城市机会多，但生活节奏也特别快。", answer: "认为", options: ["认为", "长大", "如果", "能力"], en: "Many people think big cities have more opportunities, but the pace of life is also very fast." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：晚上一起去看新上映的电影吧？男：算了吧，最近天天加班，我现在累得下了班就想睡觉。",
          question: "男的晚上想干什么？",
          options: ["A. 去看电影", "B. 回家睡觉", "C. 继续加班"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "爬了三个小时山，大家累得一句话也不想说了。" },
          { key: "B", text: "如果你周末有空，欢迎来我家做客。" },
          { key: "C", text: "我认为学习外语最重要的是坚持每天开口说。" },
          { key: "D", text: "他穿着一身黑色的西服和一双亮晶晶的皮鞋。" },
          { key: "E", text: "上海是一座非常现代化的国际大城市。" },
          { key: "F", text: "弟弟今年已经十二岁了，长得比妈妈还高了。" }
        ],
        items: [
          { id: 11, prompt: "你们爬完泰山以后感觉怎么样？", answer: "A" },
          { id: 12, prompt: "你认为学好汉语最关键的是什么？", answer: "C" },
          { id: 13, prompt: "他去参加面试穿了什么衣服？", answer: "D" },
          { id: 14, prompt: "弟弟好久没见，现在长高了吗？", answer: "F" },
          { id: 15, prompt: "这个周末你有什么打算？", answer: "B" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "城市", py: "chéngshì" },
          { key: "B", word: "如果", py: "rúguǒ" },
          { key: "C", word: "认为", py: "rènwéi" },
          { key: "D", word: "皮鞋", py: "píxié" },
          { key: "E", word: "帽子", py: "màozi" },
          { key: "F", word: "长大", py: "zhǎngdà" }
        ],
        items: [
          { id: 16, before: "太阳太晒了，出门戴顶", after: "吧。", answer: "E" },
          { id: 17, before: "", after: "遇到不懂的生词，可以查一查词典。", answer: "B" },
          { id: 18, before: "妹妹说她", after: "以后想当一名医生。", answer: "F" },
          { id: 19, before: "杭州是一座风景如画的美丽", after: "。", answer: "A" },
          { id: 20, before: "医生", after: "多吃蔬菜水果对皮肤很有好处。", answer: "C" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "张先生是一家公司的经理，最近公司接了一个大项目，他每天早上七点出门，晚上九点多才回家。他妻子心疼地说：‘你最近工作太拼命了，天天累得下了班就想睡觉，周末一定要好好休息一下。’",
          question: "张先生最近的工作状态怎么样？",
          options: ["A. 非常轻松", "B. 非常忙碌、很累", "C. 经常去外地旅游"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "chéng", contextBefore: "上海是一个大", contextAfter: "市。", answer: "城", hint: "city (城市)" },
        { id: 26, pinyin: "xié", contextBefore: "这双运动", contextAfter: "很舒服。", answer: "鞋", hint: "shoes (皮鞋/运动鞋)" },
        { id: 27, pinyin: "mào", contextBefore: "冬天要戴", contextAfter: "子。", answer: "帽", hint: "hat (帽子)" }
      ],
      writingPart2: [
        { id: 28, keyword: "如果", scenario: "天晴的话，我们就去公园野餐。", sample: "如果明天是个大晴天，我们就去公园野餐。", tip: "关联词：如果……，就……。" },
        { id: 29, keyword: "认为", scenario: "大家在讨论保护环境的重要性。", sample: "大家都认为保护环境是每个人的责任。", tip: "表示观点和看法。" },
        { id: 30, keyword: "城市", scenario: "高楼大厦林立，立交桥上车水马龙。", sample: "北京和上海都是中国非常著名的大城市。", tip: "量词用“座”或“个”（一座城市）。" }
      ]
    }
  },
  {
    id: 17,
    title: "谁都有办法看好你的病",
    pinyin: "Shuí dōu yǒu bànfǎ kànhǎo nǐ de bìng",
    en: "Anyone has a way to cure your illness",
    classroom: {
      similarChars: [
        {
          pair: ["病", "痛"],
          pinyins: ["bìng", "tòng"],
          radicals: "疒 (病字旁) + 丙 vs 甬",
          tip: "都带病字旁“疒”，表示疾病或疼痛。“病”里面是“丙”；“痛”里面是“甬”。",
          examples: [
            { char: "病", words: ["生病 (shēngbìng · fall ill)", "看病 (kànbìng · see a doctor)"] },
            { char: "痛", words: ["头痛 (tóutòng · headache)", "痛苦 (tòngkǔ · painful)"] }
          ]
        },
        {
          pair: ["药", "约"],
          pinyins: ["yào", "yuē"],
          radicals: "艹 (草字头) vs 纟 (绞丝旁)",
          tip: "中药多来自草木，所以“药”是“艹”草字头；“约”是“纟”绞丝旁(约会、大约)。",
          examples: [
            { char: "药", words: ["吃药 (chīyào · take medicine)", "中药 (zhōngyào · TCM)"] },
            { char: "约", words: ["大约 (dàyuē · approximately)", "约会 (yuēhuì · date)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "看",
          readings: [
            { pinyin: "kàn", meaning: "look / see a doctor (看病/看书)", sentence: "你发烧了，快去医院看病吧。", sentencePy: "Nǐ fāshāo le, kuài qù yīyuàn kànbìng ba.", sentenceEn: "You have a fever; hurry to the hospital to see a doctor." },
            { pinyin: "kān", meaning: "look after / guard (看门/看孩子)", sentence: "爷爷在家里帮忙看孩子。", sentencePy: "Yéye zài jiālǐ bāngmáng kān háizi.", sentenceEn: "Grandpa is helping look after the child at home." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "医疗与疑问代词活用 · Medical & Indefinite Pronouns",
          words: [
            { zh: "看病", py: "kànbìng", en: "to see a doctor", collocation: "去医院看病 / 给病人看病" },
            { zh: "吃药", py: "chīyào", en: "to take medicine", collocation: "按时吃药 / 吃感冒药" },
            { zh: "谁都", py: "shuí dōu", en: "anyone / everyone", collocation: "谁都知道 / 谁都会" },
            { zh: "哪儿都", py: "nǎr dōu", en: "everywhere / anywhere", collocation: "哪儿都有 / 哪儿都不想去" },
            { zh: "春天", py: "chūntiān", en: "spring", collocation: "春天来了 / 春天花开" },
            { zh: "草地", py: "cǎodì", en: "grass / lawn", collocation: "绿色的草地 / 坐在草地上" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "这个问题很简单，班里______能回答出来。", answer: "谁都", options: ["谁都", "哪儿都", "看病", "吃药"], en: "This question is very simple; anyone in the class can answer it." },
        { sentence: "医生给我开了一些______，让我每天饭后吃三次。", answer: "药", options: ["药", "约", "病", "草"], en: "The doctor prescribed some medicine for me and told me to take it three times a day after meals." },
        { sentence: "外面下雨了，我今天哪儿______，就想在家看书。", answer: "都不想去", options: ["都不想去", "都想去", "都去过", "没有"], en: "It's raining outside; I don't want to go anywhere today, I just want to read at home." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "女：王大夫，我的咳嗽老是不好，怎么办呀？男：别担心，按时吃药，多喝温水，谁都有办法看好你的病。",
          question: "他们现在在哪里？",
          options: ["A. 在医院", "B. 在银行", "C. 在超市"],
          answer: 0
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "春天到了，公园的草地变绿了，花也开了。" },
          { key: "B", text: "这首歌太有名了，几乎谁都会唱。" },
          { key: "C", text: "医生说我的感冒不严重，吃两天药就好了。" },
          { key: "D", text: "我太累了，周末哪儿也不想去，只想在家休息。" },
          { key: "E", text: "无论遇到什么困难，他总是很乐观。" },
          { key: "F", text: "大约再过十分钟，公共汽车就进站了。" }
        ],
        items: [
          { id: 11, prompt: "医生怎么说？你的嗓子好点儿了吗？", answer: "C" },
          { id: 12, prompt: "周末咱们去爬山还是去逛街？", answer: "D" },
          { id: 13, prompt: "你会唱《茉莉花》这首中国民歌吗？", answer: "B" },
          { id: 14, prompt: "为什么大家都喜欢春天的公园？", answer: "A" },
          { id: 15, prompt: "公共汽车还要等多久才能来？", answer: "F" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "春天", py: "chūntiān" },
          { key: "B", word: "吃药", py: "chīyào" },
          { key: "C", word: "草地", py: "cǎodì" },
          { key: "D", word: "谁都", py: "shuí dōu" },
          { key: "E", word: "看病", py: "kànbìng" },
          { key: "F", word: "大约", py: "dàyuē" }
        ],
        items: [
          { id: 16, before: "生病了不要硬撑着，应该及时去医院", after: "。", answer: "E" },
          { id: 17, before: "诚实守信是一个好品质，", after: "喜欢跟诚实的人交朋友。", answer: "D" },
          { id: 18, before: "从我家到学校", after: "需要二十分钟。", answer: "F" },
          { id: 19, before: "", after: "是万物复苏、百花盛开的季节。", answer: "A" },
          { id: 20, before: "小狗正在绿油油的", after: "上欢快地跑着。", answer: "C" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "前几天大卫感冒了，一直咳嗽。中国朋友带他去医院看了中医，医生给他开了一些中药，并告诉他最近不要吃辣的和冰冷的东西。吃了三天药以后，大卫的病就完全好了。",
          question: "医生告诉大卫最近不要吃什么？",
          options: ["A. 水果和蔬菜", "B. 辣的和冰冷的东西", "C. 米饭和面条"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "bìng", contextBefore: "他生", contextAfter: "住院了。", answer: "病", hint: "illness / sick (生病)" },
        { id: 26, pinyin: "yào", contextBefore: "请按时吃", contextAfter: "。", answer: "药", hint: "medicine (吃药)" },
        { id: 27, pinyin: "chūn", contextBefore: "一年之计在于", contextAfter: "。", answer: "春", hint: "spring (春天)" }
      ],
      writingPart2: [
        { id: 28, keyword: "看病", scenario: "医院诊室里，医生正在给病人量血压。", sample: "他今天发烧了，妈妈陪他去医院看病。", tip: "离合词：看了一次病、找王大夫看病。" },
        { id: 29, keyword: "春天", scenario: "柳树发芽了，燕子飞回来了，桃花开了。", sample: "春天来了，公园里的花都开了。", tip: "四季：春天、夏天、秋天、冬天。" },
        { id: 30, keyword: "大约", scenario: "看表估计还有十五分钟就能到机场。", sample: "从这儿坐地铁到火车站大约需要三十分钟。", tip: "表示对数量、时间的估计。" }
      ]
    }
  },
  {
    id: 18,
    title: "我学会了包饺子",
    pinyin: "Wǒ xuéhuìle bāo jiǎozi",
    en: "I learned how to make dumplings",
    classroom: {
      similarChars: [
        {
          pair: ["饺", "校"],
          pinyins: ["jiǎo", "xiào"],
          radicals: "饣 (食字旁) vs 木 (木字旁)",
          tip: "“饺”是食物，用“饣”食字旁(饺子)；“校”左边是“木”(学校、校园)。",
          examples: [
            { char: "饺", words: ["饺子 (jiǎozi · dumpling)", "水饺 (shuǐjiǎo · boiled dumplings)"] },
            { char: "校", words: ["学校 (xuéxiào · school)", "校园 (xiàoyuán · campus)"] }
          ]
        },
        {
          pair: ["碗", "完"],
          pinyins: ["wǎn", "wán"],
          radicals: "石 (石字旁) + 宛 vs 宀 + 元",
          tip: "古代碗多用石头或陶瓷制成，所以“碗”是“石”字旁；“完”表示完成、做完。",
          examples: [
            { char: "碗", words: ["一碗面 (yī wǎn miàn · a bowl of noodles)", "洗碗 (xǐwǎn · wash dishes)"] },
            { char: "完", words: ["完成 (wánchéng · complete)", "吃完 (chīwán · finish eating)"] }
          ]
        }
      ],
      polyphones: [
        {
          char: "会",
          readings: [
            { pinyin: "huì", meaning: "can / know how to / meeting (学会/开会)", sentence: "在中国留学一年，我学会了包饺子和打太极拳。", sentencePy: "Zài Zhōngguó liúxué yī nián, wǒ xuéhuìle bāo jiǎozi hé dǎ tàijíquán.", sentenceEn: "After studying in China for a year, I learned how to make dumplings and practice Tai Chi." },
            { pinyin: "kuài", meaning: "accounting (会计)", sentence: "我姐姐在一家大公司当会计。", sentencePy: "Wǒ jiějie zài yī jiā dà gōngsī dāng kuàijì.", sentenceEn: "My older sister works as an accountant at a large company." }
          ]
        }
      ],
      wordGroups: [
        {
          theme: "中国美食与文化体验 · Chinese Cuisine & Culture",
          words: [
            { zh: "饺子", py: "jiǎozi", en: "dumpling", collocation: "包饺子 / 吃饺子" },
            { zh: "学会", py: "xuéhuì", en: "to learn and master", collocation: "学会游泳 / 学会做中国菜" },
            { zh: "春节", py: "Chūnjié", en: "Spring Festival", collocation: "过春节 / 春节快乐" },
            { zh: "热闹", py: "rènao", en: "lively / bustling", collocation: "非常热闹 / 凑热闹" },
            { zh: "筷子", py: "kuàizi", en: "chopsticks", collocation: "用筷子 / 一双筷子" },
            { zh: "满意", py: "mǎnyì", en: "satisfied", collocation: "非常满意 / 令人满意" }
          ]
        }
      ],
      collocationDrill: [
        { sentence: "在中国朋友的耐心教导下，我终于______了包______。", answer: "学会 / 饺子", options: ["学会 / 饺子", "满意 / 筷子", "热闹 / 春节", "完成 / 学校"], en: "Under the patient guidance of my Chinese friend, I finally learned how to make dumplings." },
        { sentence: "除夕夜，全家人围在一起包饺子、看春晚，家里非常______。", answer: "热闹", options: ["热闹", "满意", "学会", "筷子"], en: "On New Year's Eve, the whole family gathers around to make dumplings and watch the Spring Festival Gala; the home is very lively." },
        { sentence: "看着自己亲手包的饺子，我心里感到特别______。", answer: "满意", options: ["满意", "热闹", "学校", "会计"], en: "Looking at the dumplings I made with my own hands, I felt especially satisfied." }
      ]
    },
    practice: {
      listening: [
        {
          part: "第一部分",
          script: "男：哇，这盘饺子包得真漂亮！是谁包的？女：这是我跟王阿姨刚学会包的，快尝尝味道怎么样！",
          question: "这盘饺子是谁包的？",
          options: ["A. 在超市买的", "B. 女的跟王阿姨刚学会包的", "C. 男的包的"],
          answer: 1
        }
      ],
      readingPart1: {
        options: [
          { key: "A", text: "春节的时候，北方人几乎家家户户都要包饺子。" },
          { key: "B", text: "我刚来中国的时候不会用筷子，现在用得很熟练了。" },
          { key: "C", text: "今天文化体验课上，老师教我们学会了包饺子和剪纸。" },
          { key: "D", text: "除夕夜大街小巷张灯结彩，到处都非常热闹。" },
          { key: "E", text: "妈妈对我的期末考试成绩表示非常满意。" },
          { key: "F", text: "请给我拿一双筷子和一只小碗过来。" }
        ],
        items: [
          { id: 11, prompt: "今天的中国文化课你们学了什么？", answer: "C" },
          { id: 12, prompt: "中国人过春节有什么传统习俗？", answer: "A" },
          { id: 13, prompt: "你习惯用筷子吃饭了吗？", answer: "B" },
          { id: 14, prompt: "春节期间北京的气氛怎么样？", answer: "D" },
          { id: 15, prompt: "你妈妈看到你的成绩单高兴吗？", answer: "E" }
        ]
      },
      readingPart2: {
        wordBank: [
          { key: "A", word: "饺子", py: "jiǎozi" },
          { key: "B", word: "学会", py: "xuéhuì" },
          { key: "C", word: "春节", py: "Chūnjié" },
          { key: "D", word: "热闹", py: "rènao" },
          { key: "E", word: "筷子", py: "kuàizi" },
          { key: "F", word: "满意", py: "mǎnyì" }
        ],
        items: [
          { id: 16, before: "弟弟经过一个夏天的练习，终于", after: "了游泳。", answer: "B" },
          { id: 17, before: "", after: "是中国人一年中最隆重的传统节日。", answer: "C" },
          { id: 18, before: "这顿团圆饭有鱼有肉，还有热腾腾的", after: "。", answer: "A" },
          { id: 19, before: "这家餐厅服务周到、菜品美味，顾客们都很", after: "。", answer: "F" },
          { id: 20, before: "庙会上人山人海，锣鼓喧天，", after: "极了。", answer: "D" }
        ]
      },
      readingPart3: [
        {
          id: 21,
          passage: "今年春节，留学生玛丽被邀请到中国同学小芳家里过年。小芳的妈妈手把手地教玛丽擀皮、放馅儿、捏饺子。虽然玛丽包的第一个饺子有点儿歪，但是越包越好。吃着自己亲手包的饺子，玛丽开心极了，她说这是她度过的最难忘的一个春节。",
          question: "玛丽为什么觉得这个春节最难忘？",
          options: ["A. 因为收到了很多红包", "B. 因为在中国同学家学会了包饺子并吃到了自己包的饺子", "C. 因为去看了长城"],
          answer: 1
        }
      ],
      writingPart1: [
        { id: 25, pinyin: "jiǎo", contextBefore: "北方人春节喜欢吃", contextAfter: "子。", answer: "饺", hint: "dumpling (饺子)" },
        { id: 26, pinyin: "wǎn", contextBefore: "请给我盛一", contextAfter: "米饭。", answer: "碗", hint: "bowl (一碗饭)" },
        { id: 27, pinyin: "kuài", contextBefore: "中国人吃饭用", contextAfter: "子。", answer: "筷", hint: "chopsticks (筷子)" }
      ],
      writingPart2: [
        { id: 28, keyword: "学会", scenario: "经过一个月的练习，他终于能骑着自行车稳稳地前进了。", sample: "经过一个月的努力练习，他终于学会了骑自行车。", tip: "“学会”表示掌握了某项技能。" },
        { id: 29, keyword: "热闹", scenario: "节日里广场上挂满红灯笼，大家在唱歌跳舞。", sample: "春节的时候，广场上挂满了红灯笼，非常热闹。", tip: "形容场面活跃、人多欢乐。" },
        { id: 30, keyword: "满意", scenario: "顾客试穿了新买的西服，照着镜子露出了笑容。", sample: "他对新买的这件西服非常满意。", tip: "结构：对……很满意。" }
      ]
    }
  }
];
