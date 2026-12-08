import type { LocaleLessonPack } from '../../types/hsk';

// In Simplified Chinese mode, meanings and translations remain strictly Chinese + Pinyin (no English).
export const ZH_LESSON_PACK: LocaleLessonPack = {
  1: {
    vocab: Array.from({ length: 27 }, () => ['', '']),
    texts: [
      { title: '课文一：在机场接朋友', lines: ['', '', '', ''] },
      { title: '课文二：行李和护照', lines: ['', '', '', ''] },
    ],
    grammar: [
      {
        title: '“看上去 / 看起来”',
        pattern: '主语 + 看上去 / 看起来 + 形容词 / 小句',
        explanation: '表示根据视觉观察得出的印象或判断，相当于“看样子……”、“显得……”。',
        examples: ['', '', ''],
      },
      {
        title: '疑问代词的非疑问用法（一）：虚指',
        pattern: '动词 + 什么 / 谁 / 哪儿（轻读）',
        explanation: '疑问代词“什么、谁、哪儿”在陈述句中轻读，可表示不确定的人、事物或处所。',
        examples: ['', '', ''],
      },
      {
        title: '多项定语的语序',
        pattern: '（领属/时间/处所）+（指示代词/数量）+（动词短语）+（形容词）+ 名词',
        explanation: '汉语中多个定语修饰同一中心语时，一般按由外到内、由大范围到固有属性排列。',
        examples: ['', '', ''],
      },
    ],
  },
  2: {
    vocab: Array.from({ length: 28 }, () => ['', '']),
    texts: [
      { title: '课文一：在饭馆点菜', lines: ['', '', '', ''] },
      { title: '课文二：点外卖真方便', lines: ['', '', '', ''] },
    ],
    grammar: [
      {
        title: '“又……又……”',
        pattern: '主语 + 又 + 形容词1/动词1 + 又 + 形容词2/动词2',
        explanation: '连接两个同时存在的形容词或动词短语，表示同一主语兼具两种性质或动作。',
        examples: ['', '', ''],
      },
      {
        title: '疑问代词的非疑问用法（二）：任指',
        pattern: '动词1 + 什么/谁/哪儿 + 就 + 动词2 + 什么/谁/哪儿',
        explanation: '同一个疑问代词前后呼应并用“就”连接，表示在一定范围内“无论哪一个、随便什么都行”。',
        examples: ['', '', ''],
      },
    ],
  },
  3: {
    vocab: Array.from({ length: 26 }, () => ['', '']),
    texts: [{ title: '课文一：参观新房子', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '“挺……的”',
        pattern: '主语 + 挺 + 形容词 + 的',
        explanation: '口语中常用的程度表达，意思是“相当、很”，“的”字起舒缓语气的作用。',
        examples: ['', '', ''],
      },
      {
        title: '程度补语“……坏了”',
        pattern: '主语 + 形容词/动词 + 坏了',
        explanation: '用在形容词或心理动词后（如“累、饿、急、高兴”），表示程度极深、达到顶点。',
        examples: ['', '', ''],
      },
      {
        title: '副词“就”与“才”的对比',
        pattern: '时间/条件 + 就 + 动词（早/快/顺利） vs. 时间/条件 + 才 + 动词（晚/慢/不容易）',
        explanation: '“就”表示说话人认为动作发生得早、快或顺利；“才”表示动作发生得晚、慢或不容易。',
        examples: ['', '', ''],
      },
    ],
  },
  4: {
    vocab: Array.from({ length: 27 }, () => ['', '']),
    texts: [{ title: '课文一：草原假期', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '“一……也/都 + 不/没……”',
        pattern: '一 + 量词 +（名词）+ 也/都 + 不/没 + 动词/形容词',
        explanation: '用于强调完全否定，表示“连一个也没有”或“丝毫也不”。',
        examples: ['', '', ''],
      },
      {
        title: '“A 跟 B 一样 / 不一样”',
        pattern: 'A + 跟 + B +（不）一样（+ 形容词）',
        explanation: '用来比较两个事物在某一方面是否相同。',
        examples: ['', '', ''],
      },
      {
        title: '“除了……（以外），还 / 都……”',
        pattern: '除了 + A +（以外），B + 还/也……（补充） 或 都……（排除）',
        explanation: '搭配“还/也”表示在 A 之外另有补充；搭配“都”表示把 A 排除在外，其余全部如此。',
        examples: ['', ''],
      },
    ],
  },
  5: {
    vocab: Array.from({ length: 25 }, () => ['', '']),
    texts: [{ title: '课文一：爬山与拍照', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '量词重叠',
        pattern: '量词 + 量词（+ 都）+ 动词/形容词',
        explanation: '量词重叠（如“张张、个个、封封、件件”）表示“每一（个/张/件）都……”的意思。',
        examples: ['', '', ''],
      },
      {
        title: '存现句（一）：静态存在',
        pattern: '处所 + 动词 + 着 + 不定指名词',
        explanation: '表示某处存在或摆放着某人、某物，动词后带动态助词“着”。',
        examples: ['', '', ''],
      },
      {
        title: '“V + 了……就……”',
        pattern: '主语 + 动词1 + 了 +（宾语）+ 就 + 动词2',
        explanation: '表示第一个动作刚一完成，第二个动作紧接着发生。',
        examples: ['', ''],
      },
    ],
  },
  6: {
    vocab: Array.from({ length: 25 }, () => ['', '']),
    texts: [{ title: '课文一：便捷的高铁出行', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '“该……了”',
        pattern: '主语 + 该 + 动词/小句 + 了',
        explanation: '表示根据时间、情理或情况，某个动作现在应当发生了。',
        examples: ['', ''],
      },
      {
        title: '“如果……就……”',
        pattern: '如果 + 小句1（条件），（主语）+ 就 + 小句2（结果）',
        explanation: '前句提出假设条件，后句用“就”引出相应的结果。',
        examples: ['', ''],
      },
      {
        title: '“越来越 + 形容词/心理动词”',
        pattern: '主语 + 越来越 + 形容词 / 心理动词',
        explanation: '表示随时间推移程度不断加深。注意：形容词前不能再加“很”。',
        examples: ['', ''],
      },
      {
        title: '连动句：V1 + 着 + V2',
        pattern: '主语 + 动词1 + 着 +（宾语1）+ 动词2 +（宾语2）',
        explanation: '表示主语在保持动词1的状态或方式的同时，进行动词2的动作。',
        examples: ['', ''],
      },
    ],
  },
  7: {
    vocab: Array.from({ length: 25 }, () => ['', '']),
    texts: [{ title: '课文一：买衣服和水果', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '比较句的否定：“A 不比 B + 形容词”',
        pattern: 'A + 不比 + B + 形容词',
        explanation: '表示 A 在某方面并没有超过 B（等于或低于 B），常用来反驳对方原有的看法。',
        examples: ['', ''],
      },
      {
        title: '程度补语“……极了”',
        pattern: '主语 + 形容词/心理动词 + 极了',
        explanation: '用在形容词或心理动词（如“喜欢、高兴”）之后，表示程度达到极点。',
        examples: ['', ''],
      },
      {
        title: '“不但……，而且……”',
        pattern: '主语 + 不但 + 小句1，而且 + 小句2',
        explanation: '递进复句，后一分句在意思上比前一分句更进一层。',
        examples: ['', ''],
      },
    ],
  },
  8: {
    vocab: Array.from({ length: 26 }, () => ['', '']),
    texts: [{ title: '课文一：今天我出院了', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '趋向补语的引申用法（一）：“下去”',
        pattern: '动词 + 下去',
        explanation: '用在动词后面，表示已经开始的动作继续进行下去。',
        examples: ['', ''],
      },
      {
        title: '离合词的用法',
        pattern: '动词 + 了/过/着 +（时量/动量）+ 宾语',
        explanation: '离合词（如“住院、出院、结婚、见面、游泳”）内部是动宾结构，助词和补语需插在两字中间。',
        examples: ['', ''],
      },
      {
        title: '时量补语',
        pattern: '主语 + 动词 +（了）+ 时段 +（的）+ 宾语',
        explanation: '说明动作持续的时间长度；带宾语时通常把时段放在宾语前或重复动词。',
        examples: ['', ''],
      },
      {
        title: '时间词“以前”与“以后”',
        pattern: '事件 / 时间 + 以前 / 以后',
        explanation: '“以前”和“以后”要放在具体时间词语或事件小句的后面。',
        examples: ['', ''],
      },
    ],
  },
  9: {
    vocab: Array.from({ length: 22 }, () => ['', '']),
    texts: [{ title: '课文一：准备校园运动会', lines: ['', '', ''] }],
    grammar: [
      {
        title: '“为了……”',
        pattern: '为了 + 目的（动词短语 / 名词），主语 + 动作',
        explanation: '常置于句首，引出某个动作所追求的目的或原因。',
        examples: ['', ''],
      },
      {
        title: '可能补语（一）：V + 得/不 + 结果/趋向',
        pattern: '动词 + 得 + 补语（能） / 动词 + 不 + 补语（不能）',
        explanation: '表示动作是否有条件实现或能否达到某种结果（如“打得好/打不好、看得清/看不清”）。',
        examples: ['', ''],
      },
      {
        title: '“越 A 越 B”',
        pattern: '主语 + 越 + 动词1/形容词1 + 越 + 动词2/形容词2',
        explanation: '表示 B 的程度随着 A 的变化而不断加深。',
        examples: ['', ''],
      },
    ],
  },
  10: {
    vocab: Array.from({ length: 26 }, () => ['', '']),
    texts: [{ title: '课文一：借笔记与复习', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '“把”字句（一）',
        pattern: '主语 +（否定/能愿）+ 把 + 确指宾语 + 动词 + 补语',
        explanation: '表示对特定事物进行处置并使其位置或状态发生变化；动词后必须带结果、趋向等其他成分。',
        examples: ['', '', ''],
      },
      {
        title: '“在……上 / 中 / 下”',
        pattern: '在 + 名词/动词短语 + 上 / 中 / 下',
        explanation: '表示抽象的范围、方面或条件（如“在学习上”、“在生活中”、“在大家的帮助下”）。',
        examples: ['', '', ''],
      },
    ],
  },
  11: {
    vocab: Array.from({ length: 23 }, () => ['', '']),
    texts: [{ title: '课文一：办公室里的电脑问题', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '“还是”与“或者”',
        pattern: 'A + 还是 + B（疑问句） vs. A + 或者 + B（陈述句）',
        explanation: '二者都表示选择，但“还是”用于疑问句或含疑问的宾语从句，“或者”用于陈述句。',
        examples: ['', ''],
      },
      {
        title: '“看来”',
        pattern: '看来 + 小句（判断/推测）',
        explanation: '用于引出根据已知事实或眼下情况作出的推断和结论。',
        examples: ['', ''],
      },
      {
        title: '“对……来说”',
        pattern: '对 + 人/事物 + 来说，小句',
        explanation: '表示从某人或某事物的角度、立场来看待后面的内容。',
        examples: ['', ''],
      },
    ],
  },
  12: {
    vocab: Array.from({ length: 18 }, () => ['', '']),
    texts: [{ title: '课文一：多变的春季天气', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '范围副词“就”',
        pattern: '主语 + 就 + 动词/数量/名词',
        explanation: '重读在动词或数量前，表示范围小、数量少，相当于“只、仅仅”。',
        examples: ['', ''],
      },
      {
        title: '“……的话，就……”',
        pattern: '（如果/要是）+ 条件 + 的话，（主语）+ 就 + 结果',
        explanation: '口语中非常自然的假设条件句式，表示在某种条件下会出现相应结果。',
        examples: ['', ''],
      },
      {
        title: '存现句（二）：动态出现或消失',
        pattern: '处所 + 动词 + 趋向/结果补语 + 名词',
        explanation: '表示某人或某物在某处新出现、发生位移或消失。',
        examples: ['', ''],
      },
    ],
  },
  13: {
    vocab: Array.from({ length: 10 }, () => ['', '']),
    texts: [{ title: '课文一：新搬来的英国邻居', lines: ['', '', ''] }],
    grammar: [
      {
        title: '“一边……，一边……”',
        pattern: '主语 + 一边 + 动词1 +（宾语1），一边 + 动词2 +（宾语2）',
        explanation: '表示同一主语同时进行两个动作；口语中“一”有时可以省略（边……边……）。',
        examples: ['', ''],
      },
      {
        title: '趋向补语引申用法（二）：“出来”',
        pattern: '动词 + 出来',
        explanation: '多用在感知、认知或创作动词后（如“看、听、认、想、写”），表示辨认出、发现或产生新事物。',
        examples: ['', ''],
      },
    ],
  },
  14: {
    vocab: Array.from({ length: 9 }, () => ['', '']),
    texts: [{ title: '课文一：在图书馆借书', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '被动句：“被”字句',
        pattern: '受事主语 + 被 +（施事）+ 动词 + 补语/了',
        explanation: '表示主语是动作的承受者，施事未知或无需说明时可省略；动词后也需带补语或“了”。',
        examples: ['', '', ''],
      },
      {
        title: '“先……，再 / 然后……”',
        pattern: '先 + 动作1，再 / 然后 + 动作2',
        explanation: '说明两个动作发生的先后顺序。“再”常用于未实现的计划，“然后”既可用于已发生也可用于将来。',
        examples: ['', ''],
      },
      {
        title: '“× 什么（啊）”',
        pattern: '动词/形容词 + 什么（啊）！',
        explanation: '口语中的反问句式，表示不以为然、否定或提醒对方不必如此。',
        examples: ['', ''],
      },
    ],
  },
  15: {
    vocab: Array.from({ length: 8 }, () => ['', '']),
    texts: [{ title: '课文一：我眼中的南京', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '介词“根据”',
        pattern: '根据 + 依据/来源（经验/天气预报/要求），小句',
        explanation: '引出作出某种判断或采取行动所依据的标准、事实或材料。',
        examples: ['', ''],
      },
      {
        title: '数量重叠',
        pattern: '一 + 量词 + 一 + 量词（+ 的/地）+ 名词/动词',
        explanation: '“一+量词”重叠使用，强调数量多（如“一排一排”）或动作按顺序逐一进行（如“一个一个”）。',
        examples: ['', ''],
      },
      {
        title: '“在……看来”',
        pattern: '在 + 人/群体 + 看来，小句',
        explanation: '用于引出某个人或某一群体的主观观点和看法。',
        examples: ['', ''],
      },
      {
        title: '“不一会儿” 与 “一会儿……一会儿……”',
        pattern: '不一会儿 + 小句 / 一会儿 + A，一会儿 + B',
        explanation: '“不一会儿”表示过了很短的时间；“一会儿……一会儿……”表示两种情况或动作交替出现。',
        examples: ['', ''],
      },
    ],
  },
  16: {
    vocab: Array.from({ length: 8 }, () => ['', '']),
    texts: [{ title: '课文一：可爱的大熊猫', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '介词“关于”',
        pattern: '关于 + 话题/名词，小句 或 关于 + 话题 + 的 + 名词',
        explanation: '引出谈论、文章或看法所涉及的对象与范围。',
        examples: ['', ''],
      },
      {
        title: '插入语“一般来说”',
        pattern: '一般来说，小句',
        explanation: '常用于句首作插入语，表示从通常情况、一般规律来看。',
        examples: ['', ''],
      },
      {
        title: '比较句的多种形式',
        pattern: 'A + 比 + B + 形容词 + 一点儿 / 得多 / 多了 / 具体数量',
        explanation: '在“比”字句中说明具体差别时，须把“一点儿、得多、多了”或数量词放在形容词后面，不能在形容词前加“很”。',
        examples: ['', ''],
      },
    ],
  },
  17: {
    vocab: Array.from({ length: 7 }, () => ['', '']),
    texts: [{ title: '课文一：向优秀的人学习', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '介词“向”',
        pattern: '主语 + 向 + 对象/方向 + 动词',
        explanation: '表示动作的对象（如“向……学习/请教/借”）或动作的方向（如“向前走/向右拐”）。',
        examples: ['', ''],
      },
      {
        title: '反问句：“不是……吗？”',
        pattern: '不是 + 小句 + 吗？',
        explanation: '用否定的反问形式强调说话人认为理所当然的事实，或表达轻微的惊讶与确认。',
        examples: ['', ''],
      },
      {
        title: '“只有……，才……”',
        pattern: '只有 + 必要条件，（主语）+ 才 + 结果',
        explanation: '表示唯一必要的条件：具备这一条件后，才会产生后面的结果。',
        examples: ['', ''],
      },
      {
        title: '概数表达法',
        pattern: '数字 + 左右 / 数字 + 量词 + 多 / 相邻两个数字（如“两三个”）',
        explanation: '汉语中常见的约数表达方式：数字后加“左右”、量词或整十后加“多”，以及相邻数字连用。',
        examples: ['', ''],
      },
    ],
  },
  18: {
    vocab: Array.from({ length: 8 }, () => ['', '']),
    texts: [{ title: '课文一：学会包饺子', lines: ['', '', '', ''] }],
    grammar: [
      {
        title: '“刚才”与“刚刚”',
        pattern: '刚才 + 主语 + 动词（时间名词） vs. 主语 + 刚刚 + 动词（副词）',
        explanation: '“刚才”是时间名词，指不久前，可放在主语前也可被否定；“刚刚”是时间副词，只用于动词前，表示动作刚完成不久。',
        examples: ['', ''],
      },
      {
        title: '“只要……，就……”',
        pattern: '只要 + 充分条件，（主语）+ 就 + 结果',
        explanation: '引出充分条件：满足这一条件就足够产生相应结果（可与表示唯一条件的“只有……才……”对比）。',
        examples: ['', ''],
      },
      {
        title: '“从……起”',
        pattern: '从 + 时间/处所 + 起，小句',
        explanation: '标明某种动作或状态开始并持续下去的时间起点或空间起点。',
        examples: ['', ''],
      },
    ],
  },
};
