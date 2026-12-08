import type { Lesson } from '../types/hsk';

export const HSK3_LESSONS: Lesson[] = [
  {
    id: 1,
    titleCn: '我们去机场接你们',
    titlePy: 'Wǒmen qù jīchǎng jiē nǐmen',
    titleEn: 'We will pick you up at the airport',
    theme: 'Airport & Travel',
    vocab: [
      { w: '以为', py: 'yǐwéi', pos: 'v.', en: 'to think (mistakenly); to assume', ex: '我以为你已经回家了。', exPy: 'Wǒ yǐwéi nǐ yǐjīng huí jiā le.', exEn: 'I thought you had already gone home.' },
      { w: '像', py: 'xiàng', pos: 'v.', en: 'to look like; to resemble', ex: '她长得很像她妈妈。', exPy: 'Tā zhǎng de hěn xiàng tā māma.', exEn: 'She looks very much like her mother.' },
      { w: '长', py: 'zhǎng', pos: 'v.', en: 'to grow; to look (a certain way)', ex: '斑克长得又高又帅。', exPy: 'Bānkè zhǎng de yòu gāo yòu shuài.', exEn: 'Banke is both tall and handsome.' },
      { w: '身高', py: 'shēngāo', pos: 'n.', en: 'height (of a person)', ex: '他的身高有一米八五。', exPy: 'Tā de shēngāo yǒu yī mǐ bāwǔ.', exEn: 'His height is 1.85 meters.' },
      { w: '米', py: 'mǐ', pos: 'm.', en: 'meter', ex: '这个游泳池长五十米。', exPy: 'Zhège yóuyǒngchí cháng wǔshí mǐ.', exEn: 'This swimming pool is 50 meters long.' },
      { w: '瘦', py: 'shòu', pos: 'adj.', en: 'thin; slim', ex: '最近他工作太忙，瘦了很多。', exPy: 'Zuìjìn tā gōngzuò tài máng, shòu le hěn duō.', exEn: 'He has been too busy with work lately and lost a lot of weight.' },
      { w: '接', py: 'jiē', pos: 'v.', en: 'to pick up; to meet; to receive', ex: '下午我去机场接朋友。', exPy: 'Xiàwǔ wǒ qù jīchǎng jiē péngyou.', exEn: "This afternoon I'm going to the airport to pick up a friend." },
      { w: '行李', py: 'xíngli', pos: 'n.', en: 'luggage; baggage', ex: '你的行李箱太重了。', exPy: 'Nǐ de xínglixiāng tài zhòng le.', exEn: 'Your suitcase is too heavy.' },
      { w: '丢', py: 'diū', pos: 'v.', en: 'to lose; to misplace', ex: '我的护照丢了，真着急！', exPy: 'Wǒ de hùzhào diū le, zhēn zháojí!', exEn: "My passport is lost, I'm so worried!" },
      { w: '箱子', py: 'xiāngzi', pos: 'n.', en: 'suitcase; box; trunk', ex: '那个红色的箱子是我的。', exPy: 'Nàge hóngsè de xiāngzi shì wǒ de.', exEn: 'That red suitcase is mine.' },
      { w: '号码', py: 'hàomǎ', pos: 'n.', en: 'number (phone, ticket, etc.)', ex: '请告诉我你的手机号码。', exPy: 'Qǐng gàosu wǒ nǐ de shǒujī hàomǎ.', exEn: 'Please tell me your mobile phone number.' },
      { w: '好像', py: 'hǎoxiàng', pos: 'adv./v.', en: 'to seem; as if', ex: '外面好像下雨了。', exPy: 'Wàimiàn hǎoxiàng xià yǔ le.', exEn: 'It seems to be raining outside.' },
      { w: '重要', py: 'zhòngyào', pos: 'adj.', en: 'important', ex: '身体健康最重要。', exPy: 'Shēntǐ jiànkāng zuì zhòngyào.', exEn: 'Physical health is the most important.' },
      { w: '着急', py: 'zháojí', pos: 'adj./v.', en: 'anxious; worried', ex: '别着急，我们还有时间。', exPy: 'Bié zháojí, wǒmen hái yǒu shíjiān.', exEn: "Don't worry, we still have time." },
      { w: '护照', py: 'hùzhào', pos: 'n.', en: 'passport', ex: '出国旅游一定要带护照。', exPy: 'Chūguó lǚyóu yīdìng yào dài hùzhào.', exEn: 'When traveling abroad, you must bring your passport.' },
      { w: '服务台', py: 'fúwùtái', pos: 'n.', en: 'service desk; information counter', ex: '你可以去服务台问一下。', exPy: 'Nǐ kěyǐ qù fúwùtái wèn yīxià.', exEn: 'You can go to the service desk to ask.' },
      { w: '应该', py: 'yīnggāi', pos: 'aux.v.', en: 'should; ought to', ex: '现在八点了，飞机应该到了。', exPy: 'Xiànzài bā diǎn le, fēijī yīnggāi dào le.', exEn: "It's 8 o'clock now; the plane should have arrived." },
      { w: '站', py: 'zhàn', pos: 'v./n.', en: 'to stand; station', ex: '站在中间的那个人是谁？', exPy: 'Zhàn zài zhōngjiān de nàge rén shì shéi?', exEn: 'Who is that person standing in the middle?' },
      { w: '中间', py: 'zhōngjiān', pos: 'n.', en: 'middle; center', ex: '桌子中间放着一瓶花。', exPy: 'Zhuōzi zhōngjiān fàngzhe yī píng huā.', exEn: 'A vase of flowers is placed in the middle of the table.' },
      { w: '短', py: 'duǎn', pos: 'adj.', en: 'short (in length/time)', ex: '她剪了短头发，看起来很年轻。', exPy: 'Tā jiǎn le duǎn tóufa, kàn qǐlái hěn niánqīng.', exEn: 'She cut her hair short and looks very young.' },
      { w: '头发', py: 'tóufa', pos: 'n.', en: 'hair', ex: '妹妹的头发又黑又长。', exPy: 'Mèimei de tóufa yòu hēi yòu cháng.', exEn: "My younger sister's hair is both black and long." },
      { w: '年轻', py: 'niánqīng', pos: 'adj.', en: 'young', ex: '王老师虽然五十岁了，但看上去很年轻。', exPy: 'Wáng lǎoshī suīrán wǔshí suì le, dàn kàn shàngqù hěn niánqīng.', exEn: 'Although Teacher Wang is 50, she looks very young.' },
      { w: '发现', py: 'fāxiàn', pos: 'v.', en: 'to discover; to notice; to find out', ex: '我发现我的手机不见了。', exPy: 'Wǒ fāxiàn wǒ de shǒujī bùjiàn le.', exEn: 'I noticed my phone was missing.' },
      { w: '帮助', py: 'bāngzhù', pos: 'v./n.', en: 'to help; assistance', ex: '谢谢你对我的帮助。', exPy: 'Xièxie nǐ duì wǒ de bāngzhù.', exEn: 'Thank you for your help.' },
      { w: '不见', py: 'bùjiàn', pos: 'v.', en: 'to disappear; to be missing', ex: '刚才还在桌上的钥匙怎么不见了？', exPy: 'Gāngcái hái zài zhuō shàng de yàoshi zěnme bùjiàn le?', exEn: 'Why did the keys that were just on the table disappear?' },
      { w: '照片', py: 'zhàopiàn', pos: 'n.', en: 'photo; photograph', ex: '这张照片拍得真清楚。', exPy: 'Zhè zhāng zhàopiàn pāi de zhēn qīngchu.', exEn: 'This photo was taken very clearly.' },
      { w: '带', py: 'dài', pos: 'v.', en: 'to bring; to carry; to take along', ex: '今天可能下雨，别忘了带伞。', exPy: 'Jīntiān kěnéng xià yǔ, bié wàng le dài sǎn.', exEn: "It might rain today; don't forget to bring an umbrella." }
    ],
    texts: [
      {
        title: '课文一：在机场接朋友 (At the Airport)',
        context: '安娜和吴素允去机场接从英国来的朋友琳娜。',
        lines: [
          { spk: '吴素允', cn: '安娜，你认识琳娜吗？她长什么样？', py: 'Ānnà, nǐ rènshi Línnà ma? Tā zhǎng shénme yàng?', en: 'Anna, do you know Linna? What does she look like?' },
          { spk: '安娜', cn: '我只看过她的照片。她身高一米七左右，很瘦，留着短头发，看上去很年轻。', py: 'Wǒ zhǐ kànguo tā de zhàopiàn. Tā shēngāo yī mǐ qī zuǒyòu, hěn shòu, liúzhe duǎn tóufa, kàn shàngqù hěn niánqīng.', en: "I've only seen her photos. She is about 1.7m tall, very slim, has short hair, and looks very young." },
          { spk: '吴素允', cn: '你看，站在服务台中间的那个女孩是不是她？', py: 'Nǐ kàn, zhàn zài fúwùtái zhōngjiān de nàge nǚhái shì bù shì tā?', en: 'Look, is that girl standing in the middle of the service desk her?' },
          { spk: '安娜', cn: '好像是！我们快过去吧，她好像在找什么东西，看上去很着急。', py: 'Hǎoxiàng shì! Wǒmen kuài guòqù ba, tā hǎoxiàng zài zhǎo shénme dōngxi, kàn shàngqù hěn zháojí.', en: "It seems so! Let's hurry over; she looks like she's searching for something and seems very anxious." }
        ],
        questions: [
          { q: '琳娜长什么样？', a: '她身高一米七左右，很瘦，留着短头发，看上去很年轻。' },
          { q: '琳娜现在站在哪里？', a: '她站在服务台中间。' }
        ]
      },
      {
        title: '课文二：行李和护照 (Luggage & Passport)',
        context: '琳娜发现自己的小包不见了，大家一起帮忙寻找。',
        lines: [
          { spk: '琳娜', cn: '你们好！真不好意思，我刚才发现我的小包不见了，里面有我的护照和手机。', py: 'Nǐmen hǎo! Zhēn bù hǎoyìsi, wǒ gāngcái fāxiàn wǒ de xiǎobāo bùjiàn le, lǐmiàn yǒu wǒ de hùzhào hé shǒujī.', en: "Hello! I'm so sorry, I just discovered my small bag is missing, and my passport and phone are inside." },
          { spk: '吴素允', cn: '别着急，你先想想，你把包放在哪儿了？是不是放在箱子上面了？', py: 'Bié zháojí, nǐ xiān xiǎngxiang, nǐ bǎ bāo fàng zài nǎr le? Shì bù shì fàng zài xiāngzi shàngmiàn le?', en: "Don't worry, think for a moment: where did you put the bag? Did you put it on top of the suitcase?" },
          { spk: '安娜', cn: '我用手机打一下你的号码吧！听，声音好像是从你的大箱子里传出来的！', py: 'Wǒ yòng shǒujī dǎ yīxià nǐ de hàomǎ ba! Tīng, shēngyīn hǎoxiàng shì cóng nǐ de dà xiāngzi lǐ chuán chūlái de!', en: 'Let me call your number with my phone! Listen, the sound seems to be coming from inside your big suitcase!' },
          { spk: '琳娜', cn: '太好了！原来我以为自己带在身上了，谢谢你们的帮助！', py: 'Tài hǎo le! Yuánlái wǒ yǐwéi zìjǐ dài zài shēnshàng le, xièxie nǐmen de bāngzhù!', en: "That's wonderful! I originally thought I was carrying it on me. Thank you for your help!" }
        ],
        questions: [
          { q: '琳娜的小包里有什么重要东西？', a: '护照和手机。' },
          { q: '最后小包是在哪里找到的？', a: '在琳娜的大箱子里。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“看上去 / 看起来” (To look / seem based on appearance)',
        pattern: 'Subject + 看上去 / 看起来 + Adj. / Clause',
        explanation: "Used to express a judgment or impression formed by visual observation ('looks like...', 'seems...').",
        examples: [
          { cn: '她留着短头发，看上去很年轻。', py: 'Tā liúzhe duǎn tóufa, kàn shàngqù hěn niánqīng.', en: 'She has short hair and looks very young.' },
          { cn: '这个箱子看起来很重，我帮你拿吧。', py: 'Zhège xiāngzi kàn qǐlái hěn zhòng, wǒ bāng nǐ ná ba.', en: 'This suitcase looks very heavy; let me carry it for you.' },
          { cn: '他今天脸色不太好，看上去有点儿累。', py: 'Tā jīntiān liǎnsè bù tài hǎo, kàn shàngqù yǒudiǎnr lèi.', en: "He doesn't look too well today; he seems a bit tired." }
        ]
      },
      {
        title: '疑问代词的非疑问用法（一）：虚指 (Indefinite Reference of Interrogatives)',
        pattern: 'Verb + 什么 / 谁 / 哪儿 (unstressed)',
        explanation: 'Interrogative pronouns like 什么 (something), 谁 (someone), and 哪儿 (somewhere) can be used in declarative sentences to refer to something uncertain or unspecified.',
        examples: [
          { cn: '她好像在找什么东西。', py: 'Tā hǎoxiàng zài zhǎo shénme dōngxi.', en: 'She seems to be looking for something.' },
          { cn: '你是不是在哪儿见过他？', py: 'Nǐ shì bù shì zài nǎr jiànguo tā?', en: 'Have you met him somewhere before?' },
          { cn: '周末我不想去哪儿，只想在家休息。', py: 'Zhōumò wǒ bù xiǎng qù nǎr, zhǐ xiǎng zài jiā xiūxi.', en: "I don't want to go anywhere this weekend; I just want to rest at home." }
        ]
      },
      {
        title: '多项定语的语序 (Order of Multiple Attributives)',
        pattern: '(Possessive/Time/Place) + (Demonstrative/Number+Measure) + (Verb Phrase) + (Adj.) + Noun',
        explanation: 'When multiple modifiers precede a noun in Chinese, their order moves from external/broad (possession, location, quantity) to internal/inherent (verbs, adjectives).',
        examples: [
          { cn: '站在服务台中间的那个年轻女孩', py: 'zhàn zài fúwùtái zhōngjiān de nàge niánqīng nǚhái', en: 'that young girl standing in the middle of the service desk' },
          { cn: '我昨天买的这件红色大衣', py: 'wǒ zuótiān mǎi de zhè jiàn hóngsè dàyī', en: 'this red coat that I bought yesterday' },
          { cn: '他新认识的那位中国朋友', py: 'tā xīn rènshi de nà wèi Zhōngguó péngyou', en: 'that Chinese friend whom he recently met' }
        ]
      }
    ]
  },
  {
    id: 2,
    titleCn: '你们想吃什么就点什么',
    titlePy: 'Nǐmen xiǎng chī shénme jiù diǎn shénme',
    titleEn: 'You can order whatever you feel like',
    theme: 'Dining & Takeout',
    vocab: [
      { w: '菜单', py: 'càidān', pos: 'n.', en: 'menu', ex: '服务员，请给我们一张菜单。', exPy: 'Fúwùyuán, qǐng gěi wǒmen yī zhāng càidān.', exEn: 'Waiter, please give us a menu.' },
      { w: '又', py: 'yòu', pos: 'adv.', en: 'both... and...; again', ex: '这家饭馆的菜又便宜又好吃。', exPy: 'Zhè jiā fànguǎn de cài yòu piányi yòu hǎochī.', exEn: 'The dishes at this restaurant are both cheap and delicious.' },
      { w: '饿', py: 'è', pos: 'adj.', en: 'hungry', ex: '我都饿坏了，咱们快点菜吧。', exPy: 'Wǒ dōu è huài le, zánmen kuài diǎn cài ba.', exEn: "I'm starving; let's order quickly." },
      { w: '渴', py: 'kě', pos: 'adj.', en: 'thirsty', ex: '跑了半天，我又渴又累。', exPy: 'Pǎo le bàntiān, wǒ yòu kě yòu lèi.', exEn: 'After running for a long time, I am both thirsty and tired.' },
      { w: '客气', py: 'kèqi', pos: 'adj.', en: 'polite; courteous', ex: '大家都是老朋友，别这么客气。', exPy: 'Dàjiā dōu shì lǎo péngyou, bié zhème kèqi.', exEn: "We are all old friends; don't be so polite." },
      { w: '饮料', py: 'yǐnliào', pos: 'n.', en: 'beverage; drink', ex: '你们想喝点儿什么饮料？', exPy: 'Nǐmen xiǎng hē diǎnr shénme yǐnliào?', exEn: 'What kind of beverages would you like to drink?' },
      { w: '好久', py: 'hǎojiǔ', pos: 'n./adv.', en: 'a long time', ex: '好久不见，你最近怎么样？', exPy: 'Hǎojiǔ bùjiàn, nǐ zuìjìn zěnmeyàng?', exEn: 'Long time no see, how have you been lately?' },
      { w: '服务', py: 'fúwù', pos: 'v./n.', en: 'to serve; service', ex: '这家宾馆的服务态度非常好。', exPy: 'Zhè jiā bīnguǎn de fúwù tàidù fēicháng hǎo.', exEn: 'The service attitude of this hotel is very good.' },
      { w: '员', py: 'yuán', pos: 'n.', en: 'person engaged in a field (suffix)', ex: '服务员热情地欢迎我们。', exPy: 'Fúwùyuán rèqíng de huānyíng wǒmen.', exEn: 'The waiter warmly welcomed us.' },
      { w: '双', py: 'shuāng', pos: 'm.', en: 'pair (of chopsticks, shoes, etc.)', ex: '请再拿两双筷子。', exPy: 'Qǐng zài ná liǎng shuāng kuàizi.', exEn: 'Please bring two more pairs of chopsticks.' },
      { w: '筷子', py: 'kuàizi', pos: 'n.', en: 'chopsticks', ex: '外国朋友用筷子用得很熟练。', exPy: 'Wàiguó péngyou yòng kuàizi yòng de hěn shúliàn.', exEn: 'Our foreign friend uses chopsticks very skillfully.' },
      { w: '勺子', py: 'sháozi', pos: 'n.', en: 'spoon', ex: '喝汤的时候需要用勺子。', exPy: 'Hē tāng de shíhou xūyào yòng sháozi.', exEn: 'You need to use a spoon when drinking soup.' },
      { w: '碗', py: 'wǎn', pos: 'n./m.', en: 'bowl', ex: '我要一碗米饭和一碗鸡蛋汤。', exPy: 'Wǒ yào yī wǎn mǐfàn hé yī wǎn jīdàn tāng.', exEn: 'I want a bowl of rice and a bowl of egg drop soup.' },
      { w: '马上', py: 'mǎshàng', pos: 'adv.', en: 'immediately; right away', ex: '菜马上就做好了，请稍等。', exPy: 'Cài mǎshàng jiù zuò hǎo le, qǐng shāoděng.', exEn: 'The dishes will be ready right away; please wait a moment.' },
      { w: '热情', py: 'rèqíng', pos: 'adj.', en: 'warm; enthusiastic; hospitable', ex: '中国朋友非常热情。', exPy: 'Zhōngguó péngyou fēicháng rèqíng.', exEn: 'Chinese friends are very hospitable.' },
      { w: '尝', py: 'cháng', pos: 'v.', en: 'to taste; to try (food)', ex: '你快尝尝这道菜，味道好极了！', exPy: 'Nǐ kuài chángchang zhè dào cài, wèidào hǎo jí le!', exEn: 'Quickly taste this dish; the flavor is wonderful!' },
      { w: '记', py: 'jì', pos: 'v.', en: 'to remember; to write down', ex: '我记住了你的电话号码。', exPy: 'Wǒ jìzhù le nǐ de diànhuà hàomǎ.', exEn: 'I remembered your phone number.' },
      { w: '用', py: 'yòng', pos: 'v.', en: 'to use; to need', ex: '在中国点外卖用手机就行了。', exPy: 'Zài Zhōngguó diǎn wàimài yòng shǒujī jiù xíng le.', exEn: 'In China, using a phone is all you need to order takeout.' },
      { w: '鸡', py: 'jī', pos: 'n.', en: 'chicken', ex: '宫保鸡丁是很有名的中国菜。', exPy: 'Gōngbǎo jīdīng shì hěn yǒumíng de Zhōngguó cài.', exEn: 'Kung Pao Chicken is a very famous Chinese dish.' },
      { w: '张', py: 'zhāng', pos: 'm./v.', en: 'sheet/piece (measure word); to open', ex: '桌子上放着几张照片。', exPy: 'Zhuōzi shàng fàngzhe jǐ zhāng zhàopiàn.', exEn: 'Several photos are placed on the table.' },
      { w: '不用', py: 'bùyòng', pos: 'adv.', en: 'need not; no need to', ex: '不用客气，这是我应该做的。', exPy: 'Bùyòng kèqi, zhè shì wǒ yīnggāi zuò de.', exEn: "You're welcome (no need to be polite); this is what I should do." },
      { w: '选', py: 'xuǎn', pos: 'v.', en: 'to choose; to select', ex: '菜单上有这么多菜，真不知道选哪个。', exPy: 'Càidān shàng yǒu zhème duō cài, zhēn bù zhīdào xuǎn nǎge.', exEn: "There are so many dishes on the menu; I really don't know which to choose." },
      { w: '外卖', py: 'wàimài', pos: 'n.', en: 'takeout; food delivery', ex: '下雨天很多人喜欢在家点外卖。', exPy: 'Xià yǔ tiān hěn duō rén xǐhuan zài jiā diǎn wàimài.', exEn: 'On rainy days, many people like to order takeout at home.' },
      { w: '方便', py: 'fāngbiàn', pos: 'adj.', en: 'convenient', ex: '现在坐地铁上班非常方便。', exPy: 'Xiànzài zuò dìtiě shàngbān fēicháng fāngbiàn.', exEn: 'Taking the subway to work is very convenient now.' },
      { w: '蛋糕', py: 'dàngāo', pos: 'n.', en: 'cake', ex: '今天是他的生日，我们买了一个大蛋糕。', exPy: 'Jīntiān shì tā de shēngrì, wǒmen mǎi le yī gè dà dàngāo.', exEn: 'Today is his birthday; we bought a big cake.' },
      { w: '只', py: 'zhǐ', pos: 'adv.', en: 'only; merely', ex: '我只喝了一杯水，没吃东西。', exPy: 'Wǒ zhǐ hē le yī bēi shuǐ, méi chī dōngxi.', exEn: "I only drank a glass of water and didn't eat anything." },
      { w: '方便面', py: 'fāngbiànmiàn', pos: 'n.', en: 'instant noodles', ex: '方便面做起来很简单，但是不能常吃。', exPy: 'Fāngbiànmiàn zuò qǐlái hěn jiǎndān, dànshì bù néng cháng chī.', exEn: "Instant noodles are simple to make, but shouldn't be eaten often." },
      { w: '简单', py: 'jiǎndān', pos: 'adj.', en: 'simple; easy', ex: '这道练习题很简单，我一分钟就做完了。', exPy: 'Zhè dào liànxítí hěn jiǎndān, wǒ yī fēnzhōng jiù zuò wán le.', exEn: 'This exercise question is very simple; I finished it in one minute.' }
    ],
    texts: [
      {
        title: '课文一：在饭馆点菜 (Ordering at a Restaurant)',
        context: '林秀炫和哈达请好久不见的朋友吃饭。',
        lines: [
          { spk: '林秀炫', cn: '好久不见！坐了这么长时间的飞机，你们一定又饿又渴了吧？', py: 'Hǎojiǔ bùjiàn! Zuò le zhème cháng shíjiān de fēijī, nǐmen yīdìng yòu è yòu kě le ba?', en: 'Long time no see! Having been on the plane for so long, you must be both hungry and thirsty?' },
          { spk: '哈达', cn: '这是菜单，你们想吃什么就点什么，千万别客气！', py: 'Zhè shì càidān, nǐmen xiǎng chī shénme jiù diǎn shénme, qiānwàn bié kèqi!', en: "Here is the menu; order whatever you want to eat—please don't stand on ceremony!" },
          { spk: '林秀炫', cn: '服务员，请再给我们拿两双筷子、两个勺子和几个碗，还要两瓶饮料。', py: 'Fúwùyuán, qǐng zài gěi wǒmen ná liǎng shuāng kuàizi, liǎng gè sháozi hé jǐ gè wǎn, hái yào liǎng píng yǐnliào.', en: 'Waiter, please bring us two more pairs of chopsticks, two spoons, a few bowls, and two bottles of drinks.' },
          { spk: '服务员', cn: '好的，马上就来！你们点的宫保鸡丁是我们店的特色菜，一会儿一定要尝尝。', py: "Hǎo de, mǎshàng jiù lái! Nǐmen diǎn de Gōngbǎo jīdīng shì wǒmen diàn de tèsè cài, yīhuìr yīdìng yào chángchang.", en: "Sure, coming right away! The Kung Pao Chicken you ordered is our restaurant's specialty; be sure to taste it in a moment." }
        ],
        questions: [
          { q: '林秀炫让服务员拿了什么餐具？', a: '两双筷子、两个勺子和几个碗。' },
          { q: '这家饭馆的特色菜是什么？', a: '宫保鸡丁。' }
        ]
      },
      {
        title: '课文二：点外卖真方便 (Ordering Takeout is Convenient)',
        context: '周末在家，斑克和伊玛德讨论午饭吃什么。',
        lines: [
          { spk: '斑克', cn: '今天外面太热了，我不想出去吃饭，咱们点外卖吧。', py: 'Jīntiān wàimiàn tài rè le, wǒ bù xiǎng chūqù chīfàn, zánmen diǎn wàimài ba.', en: "It's too hot outside today; I don't want to go out to eat. Let's order takeout." },
          { spk: '伊玛德', cn: '好啊，现在用手机点外卖又快又方便，不用自己做饭，也不用洗碗。', py: 'Hǎo a, xiànzài yòng shǒujī diǎn wàimài yòu kuài yòu fāngbiàn, bùyòng zìjǐ zuòfàn, yě bùyòng xǐ wǎn.', en: 'Great! Ordering takeout by phone now is both fast and convenient—no need to cook yourself, and no need to wash bowls.' },
          { spk: '斑克', cn: '你想吃面条还是米饭？这里还有蛋糕和饮料可以选。', py: 'Nǐ xiǎng chī miàntiáo háishi mǐfàn? Zhèlǐ hái yǒu dàngāo hé yǐnliào kěyǐ xuǎn.', en: 'Do you want noodles or rice? There are also cakes and drinks to choose from here.' },
          { spk: '伊玛德', cn: '我只要一碗牛肉面就行了，比吃方便面健康多了！', py: 'Wǒ zhǐ yào yī wǎn niúròumiàn jiù xíng le, bǐ chī fāngbiànmiàn jiànkāng duō le!', en: "I just want a bowl of beef noodles; it's much healthier than eating instant noodles!" }
        ],
        questions: [
          { q: '为什么他们今天不出去吃饭？', a: '因为外面太热了，点外卖又快又方便。' },
          { q: '伊玛德最后选了什么？', a: '一碗牛肉面。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“又……又……” (Both... and...)',
        pattern: 'Subject + 又 + Adj.1/Verb1 + 又 + Adj.2/Verb2',
        explanation: 'Connects two adjectives or verb phrases that exist simultaneously, describing two qualities or actions of the same subject.',
        examples: [
          { cn: '你们一定又饿又渴了吧？', py: 'Nǐmen yīdìng yòu è yòu kě le ba?', en: 'You must be both hungry and thirsty, right?' },
          { cn: '用手机点外卖又快又方便。', py: 'Yòng shǒujī diǎn wàimài yòu kuài yòu fāngbiàn.', en: 'Ordering takeout with a phone is both fast and convenient.' },
          { cn: '她又会唱歌又会跳舞。', py: 'Tā yòu huì chànggē yòu huì tiàowǔ.', en: 'She can both sing and dance.' }
        ]
      },
      {
        title: '疑问代词的非疑问用法（二）：任指 (Universal Reference: V + Q + 就 + V + Q)',
        pattern: 'Verb1 + 什么/谁/哪儿 + 就 + Verb2 + 什么/谁/哪儿',
        explanation: "When the same interrogative pronoun appears twice linked by 就, it means 'whatever / whoever / wherever', indicating any choice within a scope.",
        examples: [
          { cn: '你们想吃什么就点什么。', py: 'Nǐmen xiǎng chī shénme jiù diǎn shénme.', en: 'Order whatever you want to eat.' },
          { cn: '哪个颜色好看我就买哪个。', py: 'Nǎge yánsè hǎokàn wǒ jiù mǎi nǎge.', en: "Whichever color looks good, I'll buy that one." },
          { cn: '谁想去就让谁去吧。', py: 'Shéi xiǎng qù jiù ràng shéi qù ba.', en: 'Whoever wants to go, let them go.' }
        ]
      }
    ]
  },
  {
    id: 3,
    titleCn: '这个小区挺好的',
    titlePy: 'Zhège xiǎoqū tǐng hǎo de',
    titleEn: 'This neighborhood is pretty nice',
    theme: 'Housing & Neighborhood',
    vocab: [
      { w: '初中', py: 'chūzhōng', pos: 'n.', en: 'junior high school', ex: '我们俩是初中同学。', exPy: 'Wǒmen liǎ shì chūzhōng tóngxué.', exEn: 'The two of us are junior high school classmates.' },
      { w: '咱们', py: 'zánmen', pos: 'pron.', en: 'we; us (inclusive of listener)', ex: '时间不早了，咱们出发吧。', exPy: 'Shíjiān bù zǎo le, zánmen chūfā ba.', exEn: "It's getting late; let's set off." },
      { w: '换', py: 'huàn', pos: 'v.', en: 'to change; to exchange; to move (house)', ex: '他最近换了一个新房子。', exPy: 'Tā zuìjìn huàn le yī gè xīn fángzi.', exEn: 'He recently moved into a new apartment.' },
      { w: '房子', py: 'fángzi', pos: 'n.', en: 'house; apartment; room', ex: '这套房子又大又明亮。', exPy: 'Zhè tào fángzi yòu dà yòu míngliàng.', exEn: 'This apartment is both big and bright.' },
      { w: '小区', py: 'xiǎoqū', pos: 'n.', en: 'residential compound; neighborhood', ex: '这个小区的环境挺好的。', exPy: 'Zhège xiǎoqū de huánjìng tǐng hǎo de.', exEn: 'The environment of this residential neighborhood is pretty nice.' },
      { w: '环境', py: 'huánjìng', pos: 'n.', en: 'environment; surroundings', ex: '这里空气新鲜，环境非常安静。', exPy: 'Zhèlǐ kōngqì xīnxiān, huánjìng fēicháng ānjìng.', exEn: 'The air here is fresh and the surroundings are very quiet.' },
      { w: '挺', py: 'tǐng', pos: 'adv.', en: 'quite; rather; very (colloquial)', ex: '今天的天气挺凉快的。', exPy: 'Jīntiān de tiānqì tǐng liángkuai de.', exEn: "Today's weather is quite cool and pleasant." },
      { w: '空调', py: 'kōngtiáo', pos: 'n.', en: 'air conditioner', ex: '夏天太热了，快把空调打开吧。', exPy: 'Xiàtiān tài rè le, kuài bǎ kōngtiáo dǎkāi ba.', exEn: 'Summer is too hot; hurry and turn on the air conditioner.' },
      { w: '洗衣机', py: 'xǐyījī', pos: 'n.', en: 'washing machine', ex: '新买的洗衣机放在卫生间里。', exPy: 'Xīn mǎi de xǐyījī fàng zài wèishēngjiān lǐ.', exEn: 'The newly bought washing machine is placed in the bathroom.' },
      { w: '层', py: 'céng', pos: 'm./n.', en: 'floor; story; layer', ex: '我家住在十层，有电梯很方便。', exPy: 'Wǒ jiā zhù zài shí céng, yǒu diàntī hěn fāngbiàn.', exEn: 'My family lives on the 10th floor; having an elevator is very convenient.' },
      { w: '花园', py: 'huāyuán', pos: 'n.', en: 'garden', ex: '小区中间有一个漂亮的小花园。', exPy: 'Xiǎoqū zhōngjiān yǒu yī gè piàoliang de xiǎo huāyuán.', exEn: 'There is a pretty little garden in the middle of the compound.' },
      { w: '灯', py: 'dēng', pos: 'n.', en: 'lamp; light', ex: '离开房间的时候请关灯。', exPy: 'Líkāi fángjiān de shíhou qǐng guān dēng.', exEn: 'Please turn off the lights when leaving the room.' },
      { w: '关', py: 'guān', pos: 'v.', en: 'to turn off; to close; to shut', ex: '外面风大，把窗户关上吧。', exPy: 'Wàimiàn fēng dà, bǎ chuānghu guānshàng ba.', exEn: "It's windy outside; close the window." },
      { w: '冰箱', py: 'bīngxiāng', pos: 'n.', en: 'refrigerator', ex: '冰箱里有很多水果和饮料。', exPy: 'Bīngxiāng lǐ yǒu hěn duō shuǐguǒ hé yǐnliào.', exEn: 'There are lots of fruits and drinks in the refrigerator.' },
      { w: '卫生间', py: 'wèishēngjiān', pos: 'n.', en: 'bathroom; restroom', ex: '这个房子有两个卧室和两个卫生间。', exPy: 'Zhège fángzi yǒu liǎng gè wòshì hé liǎng gè wèishēngjiān.', exEn: 'This apartment has two bedrooms and two bathrooms.' },
      { w: '打扫', py: 'dǎsǎo', pos: 'v.', en: 'to clean; to sweep', ex: '妈妈把房间打扫得干干净净。', exPy: 'Māma bǎ fángjiān dǎsǎo de gāngānjìngjìng.', exEn: 'Mom cleaned the room spotless.' },
      { w: '搬家', py: 'bānjiā', pos: 'v.', en: 'to move house', ex: '我们下个星期六搬家。', exPy: 'Wǒmen xià gè xīngqīliù bānjiā.', exEn: 'We are moving house next Saturday.' },
      { w: '办', py: 'bàn', pos: 'v.', en: 'to handle; to apply for; to do', ex: '我昨天去银行办了一张信用卡。', exPy: 'Wǒ zuótiān qù yínháng bàn le yī zhāng xìnyòngkǎ.', exEn: 'I went to the bank yesterday to apply for a credit card.' },
      { w: '信用卡', py: 'xìnyòngkǎ', pos: 'n.', en: 'credit card', ex: '用信用卡买东西很方便，但要记得按时还。', exPy: 'Yòng xìnyòngkǎ mǎi dōngxi hěn fāngbiàn, dàn yào jìde ànshí huán.', exEn: 'Shopping with a credit card is convenient, but remember to pay it back on time.' },
      { w: '还', py: 'huán', pos: 'v.', en: 'to return; to pay back', ex: '这本书我看完了，明天还给你。', exPy: 'Zhè běn shū wǒ kàn wán le, míngtiān huán gěi nǐ.', exEn: 'I finished reading this book and will return it to you tomorrow.' },
      { w: '听说', py: 'tīngshuō', pos: 'v.', en: 'to hear (it said) that', ex: '听说你下个月要去北京工作了？', exPy: 'Tīngshuō nǐ xià gè yuè yào qù Běijīng gōngzuò le?', exEn: "I heard you're going to Beijing to work next month?" },
      { w: '银行', py: 'yínháng', pos: 'n.', en: 'bank', ex: '银行就在马路对面。', exPy: 'Yínháng jiù zài mǎlù duìmiàn.', exEn: 'The bank is right across the street.' },
      { w: '才', py: 'cái', pos: 'adv.', en: 'only then; just; as late as', ex: '他昨晚十二点才睡觉。', exPy: 'Tā zuówǎn shí\'èr diǎn cái shuìjiào.', exEn: "He didn't go to sleep until 12 o'clock last night." },
      { w: '纸', py: 'zhǐ', pos: 'n.', en: 'paper', ex: '请给我一张纸和一支笔。', exPy: 'Qǐng gěi wǒ yī zhāng zhǐ hé yī zhī bǐ.', exEn: 'Please give me a piece of paper and a pen.' },
      { w: '搬', py: 'bān', pos: 'v.', en: 'to move; to carry (heavy objects)', ex: '这个箱子太重了，我一个人搬不动。', exPy: 'Zhège xiāngzi tài zhòng le, wǒ yī gè rén bān bù dòng.', exEn: "This box is too heavy; I can't move it by myself." },
      { w: '需要', py: 'xūyào', pos: 'v./n.', en: 'to need; requirement', ex: '搬家的时候需要很多大纸箱。', exPy: 'Bānjiā de shíhou xūyào hěn duō dà zhǐxiāng.', exEn: 'You need many large cardboard boxes when moving.' }
    ],
    texts: [
      {
        title: '课文一：参观新房子 (Visiting the New Apartment)',
        context: '耶顿德搬了新家，邀请初中同学吴素允来参观。',
        lines: [
          { spk: '吴素允', cn: '耶顿德，听说你换新房子了？这个小区挺好的，楼下还有个大花园！', py: 'Yēdùndé, tīngshuō nǐ huàn xīn fángzi le? Zhège xiǎoqū tǐng hǎo de, lóuxià hái yǒu gè dà huāyuán!', en: "Yetunde, I heard you moved to a new apartment? This neighborhood is pretty nice, and there's a big garden downstairs!" },
          { spk: '耶顿德', cn: '是啊，我住在八层，环境特别安静。你快进来坐！', py: 'Shì a, wǒ zhù zài bā céng, huánjìng tèbié ānjìng. Nǐ kuài jìnlái zuò!', en: 'Yes, I live on the 8th floor, and the environment is especially quiet. Come on in and have a seat!' },
          { spk: '吴素允', cn: '房间打扫得真干净！空调、冰箱、洗衣机全都有，而且都是新的。', py: 'Fángjiān dǎsǎo de zhēn gānjìng! Kōngtiáo, bīngxiāng, xǐyījī quán dōu yǒu, érqiě dōu shì xīn de.', en: "The room is cleaned so spotless! Air conditioner, fridge, washing machine—it has everything, and they're all new." },
          { spk: '耶顿德', cn: '就是离公司有点儿远，我每天早上七点就得起床，坐一个小时地铁才到公司。', py: 'Jiùshì lí gōngsī yǒudiǎnr yuǎn, wǒ měitiān zǎoshang qī diǎn jiù děi qǐchuáng, zuò yī gè xiǎoshí dìtiě cái dào gōngsī.', en: "It's just a bit far from the company; I have to get up at 7 AM every morning and ride the subway for an hour before reaching the office." }
        ],
        questions: [
          { q: '耶顿德的新房子在几层？环境怎么样？', a: '在八层，小区有大花园，环境特别安静。' },
          { q: '新房子有什么缺点？', a: '离公司有点儿远，坐地铁要一个小时才到。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“挺……的” (Quite / Pretty...)',
        pattern: 'Subject + 挺 + Adj. + 的',
        explanation: "A common colloquial structure used to express a moderate-to-high degree ('quite', 'pretty'). The 的 at the end softens the tone.",
        examples: [
          { cn: '这个小区挺好的，环境很安静。', py: 'Zhège xiǎoqū tǐng hǎo de, huánjìng hěn ānjìng.', en: 'This neighborhood is pretty good; the surroundings are very quiet.' },
          { cn: '我觉得汉语挺有意思的。', py: 'Wǒ juéde Hànyǔ tǐng yǒuyìsi de.', en: 'I think Chinese is quite interesting.' },
          { cn: '今天天气挺冷的，多穿点儿衣服。', py: 'Jīntiān tiānqì tǐng lěng de, duō chuān diǎnr yīfu.', en: "It's quite cold today; put on more clothes." }
        ]
      },
      {
        title: '程度补语“……坏了” (Complement of Degree: Extremely / To death)',
        pattern: 'Subject + Adj./Verb + 坏了',
        explanation: "Used after adjectives (usually expressing negative/intense physical or emotional states like 累, 饿, 急, 高兴) to mean 'extremely' or 'terribly'.",
        examples: [
          { cn: '搬了一天家，我真是累坏了！', py: 'Bān le yī tiān jiā, wǒ zhēn shì lèi huài le!', en: "After moving house all day, I'm completely exhausted!" },
          { cn: '护照不见了，她急坏了。', py: 'Hùzhào bùjiàn le, tā jí huài le.', en: 'Her passport went missing; she was worried sick.' },
          { cn: '听说考上了大学，他高兴坏了。', py: 'Tīngshuō kǎoshàng le dàxué, tā gāoxìng huài le.', en: 'Hearing he got into university, he was overjoyed.' }
        ]
      },
      {
        title: '副词“就”与“才”的对比 (Adverbs 就 vs 才)',
        pattern: 'Time/Condition + 就 + Verb (early/fast/smooth) vs. Time/Condition + 才 + Verb (late/slow/difficult)',
        explanation: '就 indicates that an action happened earlier, faster, or more easily than expected. 才 indicates that an action happened later, slower, or with more difficulty than expected.',
        examples: [
          { cn: '他早上六点半就起床了。（早）', py: 'Tā zǎoshang liù diǎn bàn jiù qǐchuáng le.', en: 'He got up as early as 6:30 AM.' },
          { cn: '他早上十点才起床。（晚）', py: 'Tā zǎoshang shí diǎn cái qǐchuáng.', en: "He didn't get up until 10:00 AM." },
          { cn: '我坐了十分钟地铁就到了，他坐了一个小时才到。', py: 'Wǒ zuò le shí fēnzhōng dìtiě jiù dào le, tā zuò le yī gè xiǎoshí cái dào.', en: 'It took me only 10 minutes by subway to arrive, whereas it took him a whole hour.' }
        ]
      }
    ]
  },
  {
    id: 4,
    titleCn: '这家宾馆跟别的都不一样',
    titlePy: 'Zhè jiā bīnguǎn gēn biéde dōu bù yīyàng',
    titleEn: 'This hotel is unlike any other',
    theme: 'Vacation & Nature',
    vocab: [
      { w: '假期', py: 'jiàqī', pos: 'n.', en: 'vacation; holiday', ex: '这个假期你打算去哪儿旅游？', exPy: 'Zhège jiàqī nǐ dǎsuàn qù nǎr lǚyóu?', exEn: 'Where do you plan to travel this vacation?' },
      { w: '海', py: 'hǎi', pos: 'n.', en: 'sea; ocean', ex: '我从小就喜欢看大海。', exPy: 'Wǒ cóngxiǎo jiù xǐhuan kàn dàhǎi.', exEn: "I've loved looking at the sea since I was little." },
      { w: '草原', py: 'cǎoyuán', pos: 'n.', en: 'grassland; prairie', ex: '夏天的大草原一望无际，美极了。', exPy: 'Xiàtiān de dà cǎoyuán yīwàngwújì, měi jí le.', exEn: "The vast grassland in summer stretches as far as the eye can see; it's gorgeous." },
      { w: '主意', py: 'zhǔyi', pos: 'n.', en: 'idea; plan', ex: '去草原骑马是个好主意！', exPy: 'Qù cǎoyuán qí mǎ shì gè hǎo zhǔyi!', exEn: 'Going to the grassland to ride horses is a great idea!' },
      { w: '骑', py: 'qí', pos: 'v.', en: 'to ride (a horse, bicycle)', ex: '你会骑马吗？', exPy: 'Nǐ huì qí mǎ ma?', exEn: 'Can you ride a horse?' },
      { w: '马', py: 'mǎ', pos: 'n.', en: 'horse', ex: '草原上有很多马、牛和羊。', exPy: 'Cǎoyuán shàng yǒu hěn duō mǎ, niú hé yáng.', exEn: 'There are many horses, cattle, and sheep on the grassland.' },
      { w: '羊', py: 'yáng', pos: 'n.', en: 'sheep; goat', ex: '白色的羊群像天上的白云一样。', exPy: 'Báisè de yángqún xiàng tiānshàng de báiyún yīyàng.', exEn: 'The white flock of sheep is just like white clouds in the sky.' },
      { w: '月亮', py: 'yuèliang', pos: 'n.', en: 'moon', ex: '今晚的月亮又圆又亮。', exPy: 'Jīnwǎn de yuèliang yòu yuán yòu liàng.', exEn: "Tonight's moon is both round and bright." },
      { w: '一定', py: 'yīdìng', pos: 'adv./adj.', en: 'definitely; surely; certain', ex: '明天我一定准时参加会议。', exPy: 'Míngtiān wǒ yīdìng zhǔnshí cānjiā huìyì.', exEn: 'Tomorrow I will definitely attend the meeting on time.' },
      { w: '刻', py: 'kè', pos: 'm./n.', en: 'quarter (of an hour); moment', ex: '现在是八点一刻。', exPy: 'Xiànzài shì bā diǎn yī kè.', exEn: 'It is 8:15 now.' },
      { w: '起飞', py: 'qǐfēi', pos: 'v.', en: 'to take off (aircraft)', ex: '飞机九点三刻准时起飞。', exPy: 'Fēijī jiǔ diǎn sān kè zhǔnshí qǐfēi.', exEn: 'The plane takes off on time at 9:45.' },
      { w: '宾馆', py: 'bīnguǎn', pos: 'n.', en: 'hotel', ex: '这家宾馆跟别的都不一样。', exPy: 'Zhè jiā bīnguǎn gēn biéde dōu bù yīyàng.', exEn: 'This hotel is unlike any other.' },
      { w: '特别', py: 'tèbié', pos: 'adv./adj.', en: 'especially; particularly; special', ex: '草原的夜晚特别凉快。', exPy: 'Cǎoyuán de yèwǎn tèbié liángkuai.', exEn: 'Nights on the grassland are especially cool.' },
      { w: '别的', py: 'biéde', pos: 'pron.', en: 'other; else', ex: '除了汉语以外，你还学过别的语言吗？', exPy: 'Chúle Hànyǔ yǐwài, nǐ hái xuéguo biéde yǔyán ma?', exEn: 'Besides Chinese, have you studied any other languages?' },
      { w: '一样', py: 'yīyàng', pos: 'adj.', en: 'same; alike', ex: '这件衣服的颜色跟那件一样。', exPy: 'Zhè jiàn yīfu de yánsè gēn nà jiàn yīyàng.', exEn: 'The color of this piece of clothing is the same as that one.' },
      { w: '牛', py: 'niú', pos: 'n.', en: 'cow; ox; cattle', ex: '草地上有很多牛在吃草。', exPy: 'Cǎodì shàng yǒu hěn duō niú zài chī cǎo.', exEn: 'Many cattle are grazing on the grass.' },
      { w: '相机', py: 'xiàngjī', pos: 'n.', en: 'camera', ex: '我带了相机，可以给大家多拍些照片。', exPy: 'Wǒ dài le xiàngjī, kěyǐ gěi dàjiā duō pāi xiē zhàopiàn.', exEn: 'I brought a camera so I can take more photos for everyone.' },
      { w: '欢迎', py: 'huānyíng', pos: 'v.', en: 'to welcome', ex: '欢迎大家来到美丽的草原！', exPy: 'Huānyíng dàjiā láidào měilì de cǎoyuán!', exEn: 'Welcome everyone to the beautiful grassland!' },
      { w: '司机', py: 'sījī', pos: 'n.', en: 'driver', ex: '出租车司机非常热情。', exPy: 'Chūzūchē sījī fēicháng rèqíng.', exEn: 'The taxi driver is very warm and friendly.' },
      { w: '晚点', py: 'wǎndiǎn', pos: 'v.', en: 'to be delayed / behind schedule (train/flight)', ex: '因为天气原因，航班晚点了半个小时。', exPy: 'Yīnwèi tiānqì yuányīn, hángbān wǎndiǎn le bàn gè xiǎoshí.', exEn: 'Due to weather, the flight was delayed by half an hour.' },
      { w: '久', py: 'jiǔ', pos: 'adj.', en: 'long (in time)', ex: '让你们久等了，真不好意思。', exPy: 'Ràng nǐmen jiǔ děng le, zhēn bù hǎoyìsi.', exEn: 'Sorry to have kept you waiting so long.' },
      { w: '除了', py: 'chúle', pos: 'prep.', en: 'besides; except', ex: '除了骑马以外，我们还可以看星星。', exPy: 'Chúle qí mǎ yǐwài, wǒmen hái kěyǐ kàn xīngxing.', exEn: 'Besides riding horses, we can also stargaze.' },
      { w: '以外', py: 'yǐwài', pos: 'n.', en: 'beyond; outside; besides', ex: '除了他以外，大家都同意这个主意。', exPy: 'Chúle tā yǐwài, dàjiā dōu tóngyì zhège zhǔyi.', exEn: 'Except for him, everyone agrees with this idea.' },
      { w: '先', py: 'xiān', pos: 'adv.', en: 'first; in advance', ex: '我们先去宾馆放行李，再去吃饭。', exPy: 'Wǒmen xiān qù bīnguǎn fàng xíngli, zài qù chīfàn.', exEn: "Let's first go to the hotel to drop off our luggage, and then go eat." },
      { w: '一直', py: 'yīzhí', pos: 'adv.', en: 'always; continuously; straight', ex: '司机师傅一直在机场门口等我们。', exPy: 'Sījī shīfu yīzhí zài jīchǎng ménkǒu děng wǒmen.', exEn: 'The driver has been waiting for us at the airport entrance the whole time.' },
      { w: '干净', py: 'gānjìng', pos: 'adj.', en: 'clean; neat', ex: '蒙古包里面收拾得又干净又舒服。', exPy: 'Měnggǔbāo lǐmiàn shōushi de yòu gānjìng yòu shūfu.', exEn: 'The inside of the yurt is tidied up cleanly and comfortably.' },
      { w: '满意', py: 'mǎnyì', pos: 'adj./v.', en: 'satisfied; pleased', ex: '大家对这次旅行的安排都很满意。', exPy: 'Dàjiā duì zhè cì lǚxíng de ānpái dōu hěn mǎnyì.', exEn: 'Everyone is very satisfied with the arrangements for this trip.' }
    ],
    texts: [
      {
        title: '课文一：草原假期 (Grassland Vacation)',
        context: '假期里，安娜和朋友们飞到内蒙古大草原旅游。',
        lines: [
          { spk: '司机', cn: '欢迎你们来到大草原！飞机晚点了，让你们久等了，饿坏了吧？', py: 'Huānyíng nǐmen láidào dà cǎoyuán! Fēijī wǎndiǎn le, ràng nǐmen jiǔ děng le, è huài le ba?', en: 'Welcome to the great grassland! The flight was delayed and kept you waiting a long time—you must be starving?' },
          { spk: '安娜', cn: '没关系，司机师傅，谢谢您一直在机场等我们！', py: 'Méi guānxi, sījī shīfu, xièxie nín yīzhí zài jīchǎng děng wǒmen!', en: "It's fine, Driver, thank you for waiting for us at the airport the whole time!" },
          { spk: '琳娜', cn: '哇，这里的天真蓝！草原上到处都是牛、马和羊，我一定要多拍些照片！', py: 'Wa, zhèlǐ de tiān zhēn lán! Cǎoyuán shàng dàochù dōu shì niú, mǎ hé yáng, wǒ yīdìng yào duō pāi xiē zhàopiàn!', en: 'Wow, the sky here is so blue! There are cattle, horses, and sheep everywhere on the grassland—I definitely want to take lots of photos!' },
          { spk: '吴素允', cn: '这家宾馆跟别的都不一样，是传统的蒙古包，里面又干净又漂亮，我特别满意！', py: "Zhè jiā bīnguǎn gēn biéde dōu bù yīyàng, shì chuántǒng de Měnggǔbāo, lǐmiàn yòu gānjìng yòu piàoliang, wǒ tèbié mǎnyì!", en: "This hotel is unlike any other—it's a traditional yurt, clean and pretty inside; I'm especially satisfied!" }
        ],
        questions: [
          { q: '为什么他们比原计划晚到了？', a: '因为飞机晚点了。' },
          { q: '这家宾馆有什么特别的地方？', a: '它跟别的宾馆都不一样，是传统的蒙古包，又干净又漂亮。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“一……也/都 + 不/没……” (Not even one / Not at all)',
        pattern: '一 + Measure Word + (Noun) + 也/都 + 不/没 + Verb/Adj.',
        explanation: "Used for emphatic negation, meaning 'not a single...' or 'not at all'.",
        examples: [
          { cn: '我一个苹果也没吃，现在饿极了。', py: 'Wǒ yī gè píngguǒ yě méi chī, xiànzài è jí le.', en: "I didn't eat a single apple; I'm starving now." },
          { cn: '草原上一点儿也不热，特别凉快。', py: 'Cǎoyuán shàng yīdiǎnr yě bù rè, tèbié liángkuai.', en: "It's not hot at all on the grassland; it's especially cool." },
          { cn: '他一句话都不说，不知道在想什么。', py: 'Tā yī jù huà dōu bù shuō, bù zhīdào zài xiǎng shénme.', en: "He doesn't say a single word; I don't know what he's thinking." }
        ]
      },
      {
        title: '“A 跟 B 一样 / 不一样” (A is the same as / different from B)',
        pattern: 'A + 跟 + B + (不)一样 (+ Adj.)',
        explanation: 'Compares two items to express similarity or difference.',
        examples: [
          { cn: '这家宾馆跟别的都不一样。', py: 'Zhè jiā bīnguǎn gēn biéde dōu bù yīyàng.', en: 'This hotel is different from all the others.' },
          { cn: '我的相机跟你的相机一样。', py: 'Wǒ de xiàngjī gēn nǐ de xiàngjī yīyàng.', en: 'My camera is the same as your camera.' },
          { cn: '这里的气候跟南方不一样。', py: 'Zhèlǐ de qìhòu gēn nánfāng bù yīyàng.', en: 'The climate here is not the same as in the south.' }
        ]
      },
      {
        title: '“除了……（以外），还 / 都……” (Besides / Except...)',
        pattern: '除了 + A + (以外)，B + 还/也... (inclusive) OR 都... (exclusive)',
        explanation: "With 还/也, it means 'in addition to A, also...'. With 都, it means 'except for A, all...'.",
        examples: [
          { cn: '除了骑马以外，我们还可以看月亮、吃烤全羊。', py: 'Chúle qí mǎ yǐwài, wǒmen hái kěyǐ kàn yuèliang, chī kǎoquányáng.', en: 'In addition to riding horses, we can also watch the moon and eat roast whole lamb.' },
          { cn: '除了斑克以外，大家都去过草原。', py: 'Chúle Bānkè yǐwài, dàjiā dōu qùguo cǎoyuán.', en: 'Except for Banke, everyone has been to the grassland.' }
        ]
      }
    ]
  },
  {
    id: 5,
    titleCn: '这样的照片才好看',
    titlePy: 'Zhèyàng de zhàopiàn cái hǎokàn',
    titleEn: 'Photos like these are the best',
    theme: 'Photography & Hobbies',
    vocab: [
      { w: '总是', py: 'zǒngshì', pos: 'adv.', en: 'always', ex: '他总是第一个到教室。', exPy: 'Tā zǒngshì dì-yī gè dào jiàoshì.', exEn: 'He is always the first to arrive at the classroom.' },
      { w: '终于', py: 'zhōngyú', pos: 'adv.', en: 'finally; at last', ex: '爬了两个小时，我们终于到了山顶。', exPy: 'Pá le liǎng gè xiǎoshí, wǒmen zhōngyú dào le shāndǐng.', exEn: 'After climbing for two hours, we finally reached the mountaintop.' },
      { w: '爬', py: 'pá', pos: 'v.', en: 'to climb; to crawl', ex: '周末我喜欢和朋友一起去爬山。', exPy: 'Zhōumò wǒ xǐhuan hé péngyou yīqǐ qù pá shān.', exEn: 'On weekends I like to go mountain climbing with friends.' },
      { w: '山', py: 'shān', pos: 'n.', en: 'mountain; hill', ex: '山上的风景美极了。', exPy: 'Shān shàng de fēngjǐng měi jí le.', exEn: 'The scenery on the mountain is gorgeous.' },
      { w: '锻炼', py: 'duànliàn', pos: 'v.', en: 'to exercise; to work out', ex: '每天锻炼身体对健康很有好处。', exPy: 'Měitiān duànliàn shēntǐ duì jiànkāng hěn yǒu hǎochù.', exEn: 'Exercising every day is very beneficial to health.' },
      { w: '照', py: 'zhào', pos: 'v.', en: 'to take (a photo); to shine', ex: '这张照片照得真自然。', exPy: 'Zhè zhāng zhàopiàn zhào de zhēn zìrán.', exEn: 'This photo was taken very naturally.' },
      { w: '鞋', py: 'xié', pos: 'n.', en: 'shoe(s)', ex: '爬山的时候应该穿运动鞋。', exPy: 'Pá shān de shíhou yīnggāi chuān yùndòngxié.', exEn: 'You should wear sneakers when climbing mountains.' },
      { w: '大衣', py: 'dàyī', pos: 'n.', en: 'overcoat; coat', ex: '天气冷了，把这件大衣穿上吧。', exPy: 'Tiānqì lěng le, bǎ zhè jiàn dàyī chuānshàng ba.', exEn: 'The weather has gotten cold; put on this coat.' },
      { w: '拍照', py: 'pāizhào', pos: 'v.', en: 'to take a photograph', ex: '女孩子们在花园里开心地拍照。', exPy: 'Nǚháizimen zài huāyuán lǐ kāixīn de pāizhào.', exEn: 'The girls are happily taking photos in the garden.' },
      { w: '感兴趣', py: 'gǎn xìngqù', pos: 'v.phr.', en: 'to be interested in', ex: '我对中国历史和文化非常感兴趣。', exPy: 'Wǒ duì Zhōngguó lìshǐ hé wénhuà fēicháng gǎn xìngqù.', exEn: 'I am very interested in Chinese history and culture.' },
      { w: '照相', py: 'zhàoxiàng', pos: 'v.', en: 'to take a picture', ex: '他最近买了一台新相机，天天练习照相。', exPy: 'Tā zuìjìn mǎi le yī tái xīn xiàngjī, tiāntiān liànxí zhàoxiàng.', exEn: 'He recently bought a new camera and practices photography every day.' },
      { w: '难看', py: 'nánkàn', pos: 'adj.', en: 'ugly; unsightly; embarrassing', ex: '这张照片我闭着眼睛，太难看了。', exPy: 'Zhè zhāng zhàopiàn wǒ bìzhe yǎnjing, tài nánkàn le.', exEn: 'My eyes are closed in this photo; it looks terrible.' },
      { w: '比较', py: 'bǐjiào', pos: 'adv./v.', en: 'fairly; comparatively; to compare', ex: '今天比较冷，多穿点儿。', exPy: 'Jīntiān bǐjiào lěng, duō chuān diǎnr.', exEn: "It's comparatively cold today; wear more clothes." },
      { w: '水平', py: 'shuǐpíng', pos: 'n.', en: 'level; standard', ex: '他的汉语水平提高得很快。', exPy: 'Tā de Hànyǔ shuǐpíng tígāo de hěn kuài.', exEn: 'His Chinese proficiency level has improved very quickly.' },
      { w: '太阳', py: 'tàiyáng', pos: 'n.', en: 'sun', ex: '太阳出来了，天气暖和多了。', exPy: 'Tàiyáng chūlái le, tiānqì nuǎnhuo duō le.', exEn: 'The sun came out and the weather is much warmer.' },
      { w: '树', py: 'shù', pos: 'n.', en: 'tree', ex: '公园里种着一排排绿树。', exPy: 'Gōngyuán lǐ zhòngzhe yī páipái lǜshù.', exEn: 'Rows of green trees are planted in the park.' },
      { w: '干', py: 'gān', pos: 'adj.', en: 'dry', ex: '洗好的衣服已经晒干了。', exPy: 'Xǐ hǎo de yīfu yǐjīng shài gān le.', exEn: 'The washed clothes have already dried in the sun.' },
      { w: '电', py: 'diàn', pos: 'n.', en: 'electricity; power', ex: '我的手机快没电了。', exPy: 'Wǒ de shǒujī kuài méi diàn le.', exEn: 'My phone is almost out of battery.' },
      { w: '收到', py: 'shōudào', pos: 'v.', en: 'to receive', ex: '我今天早上收到了你发的邮件。', exPy: 'Wǒ jīntiān zǎoshang shōudào le nǐ fā de yóujiàn.', exEn: 'I received the email you sent this morning.' },
      { w: '封', py: 'fēng', pos: 'm.', en: 'measure word for letters/emails', ex: '我写了一封电子邮件给老师。', exPy: 'Wǒ xiě le yī fēng diànzǐ yóujiàn gěi lǎoshī.', exEn: 'I wrote an email to the teacher.' },
      { w: '邮件', py: 'yóujiàn', pos: 'n.', en: 'email; mail', ex: '请查收附件里的照片邮件。', exPy: 'Qǐng cháshōu fùjiàn lǐ de zhàopiàn yóujiàn.', exEn: 'Please check the photo email in the attachment.' },
      { w: '难过', py: 'nánguò', pos: 'adj.', en: 'sad; upset', ex: '听到这个消息，他心里很难过。', exPy: 'Tīngdào zhège xiāoxi, tā xīnlǐ hěn nánguò.', exEn: 'Hearing this news, he felt very sad inside.' },
      { w: '音乐', py: 'yīnyuè', pos: 'n.', en: 'music', ex: '我喜欢一边听音乐一边看书。', exPy: 'Wǒ xǐhuan yībiān tīng yīnyuè yībiān kàn shū.', exEn: 'I like listening to music while reading.' },
      { w: '兴趣', py: 'xìngqù', pos: 'n.', en: 'interest', ex: '每个人都有自己的兴趣爱好。', exPy: 'Měi gè rén dōu yǒu zìjǐ de xìngqù àihào.', exEn: 'Everyone has their own interests and hobbies.' },
      { w: '结束', py: 'jiéshù', pos: 'v.', en: 'to end; to finish', ex: '会议刚刚结束，经理还在办公室。', exPy: 'Huìyì gānggāng jiéshù, jīnglǐ hái zài bàngōngshì.', exEn: 'The meeting just ended; the manager is still in the office.' }
    ],
    texts: [
      {
        title: '课文一：爬山与拍照 (Mountain Climbing & Photography)',
        context: '周末斑克和林秀炫去爬山，讨论拍照的技巧。',
        lines: [
          { spk: '林秀炫', cn: '呼，终于爬到山顶了！平时不常锻炼，今天走得真累。', py: "Hū, zhōngyú pá dào shāndǐng le! Píngshí bù cháng duànliàn, jīntiān zǒu de zhēn lèi.", en: "Phew, we finally climbed to the mountaintop! I don't exercise often usually, so walking today was really tiring." },
          { spk: '斑克', cn: '快看，太阳照在树叶上多美啊！我给你拍张照吧！', py: 'Kuài kàn, tàiyáng zhào zài shùyè shàng duō měi a! Wǒ gěi nǐ pāi zhāng zhào ba!', en: 'Look quickly, how beautiful the sun shines on the leaves! Let me take a photo for you!' },
          { spk: '林秀炫', cn: '别总让我站着不动照相，我觉得那样太难看了。你看，边走边笑，这样的照片才好看！', py: "Bié zǒng ràng wǒ zhànzhe bù dòng zhàoxiàng, wǒ juéde nàyàng tài nánkàn le. Nǐ kàn, biān zǒu biān xiào, zhèyàng de zhàopiàn cái hǎokàn!", en: "Don't always make me stand still for photos; I think that looks too awkward. Look, walking and smiling—photos like these are the best!" },
          { spk: '斑克', cn: '哈哈，你说得对！你的拍照水平比我高多了，回去后把照片发一封邮件给我吧。', py: "Hāhā, nǐ shuō de duì! Nǐ de pāizhào shuǐpíng bǐ wǒ gāo duō le, huíqù hòu bǎ zhàopiàn fā yī fēng yóujiàn gěi wǒ ba.", en: "Haha, you're right! Your photography skill is much higher than mine; after going back, send the photos to me in an email." }
        ],
        questions: [
          { q: '林秀炫觉得什么样的照片才好看？', a: '不用站着不动，边走边笑这样自然的照片才好看。' },
          { q: '斑克让林秀炫回去后做什么？', a: '把照片发一封邮件给他。' }
        ]
      }
    ],
    grammar: [
      {
        title: '量词重叠 (Reduplication of Measure Words: Every / Each)',
        pattern: 'MW + MW (+ 都) + Verb/Adj.',
        explanation: "Reduplicating a measure word (like 张张, 个个, 封封, 件件) means 'every single one' or 'each'.",
        examples: [
          { cn: '他拍的照片张张都很清楚。', py: 'Tā pāi de zhàopiàn zhāngzhāng dōu hěn qīngchu.', en: 'Every single photo he took is very clear.' },
          { cn: '班里的学生个个都很努力。', py: 'Bān lǐ de xuésheng gègè dōu hěn nǔlì.', en: 'Every student in the class is very hardworking.' },
          { cn: '这家店的衣服件件都很漂亮。', py: 'Zhè jiā diàn de yīfu jiànjiàn dōu hěn piàoliang.', en: 'Every piece of clothing in this shop is very pretty.' }
        ]
      },
      {
        title: '存现句（一）：静态存在 (Existential Sentences: Static Existence)',
        pattern: 'Location + Verb + 着 + Indefinite Noun',
        explanation: 'Describes what exists or is placed at a certain location. The verb is followed by the aspect particle 着.',
        examples: [
          { cn: '桌子上放着一台相机和几张照片。', py: 'Zhuōzi shàng fàngzhe yī tái xiàngjī hé jǐ zhāng zhàopiàn.', en: 'On the table sits a camera and several photos.' },
          { cn: '墙上挂着一幅画。', py: 'Qiáng shàng guàzhe yī fú huà.', en: 'A painting is hanging on the wall.' },
          { cn: '山坡上种着很多绿树。', py: 'Shānpō shàng zhòngzhe hěn duō lǜshù.', en: 'Many green trees are planted on the hillside.' }
        ]
      },
      {
        title: '“V + 了……就……” (As soon as... / Right after...)',
        pattern: 'Subject + V1 + 了 + (Object) + 就 + V2',
        explanation: 'Indicates that the second action happens immediately upon the completion of the first action.',
        examples: [
          { cn: '我收到了照片就发邮件给你。', py: "Wǒ shōudào le zhàopiàn jiù fā yóujiàn gěi nǐ.", en: "As soon as I receive the photos, I'll email them to you." },
          { cn: '他下了课就去体育馆锻炼了。', py: 'Tā xià le kè jiù qù tǐyùguǎn duànliàn le.', en: 'As soon as he finished class, he went to the gym to work out.' }
        ]
      }
    ]
  },
  {
    id: 6,
    titleCn: '高铁上还可以点外卖',
    titlePy: 'Gāotiě shàng hái kěyǐ diǎn wàimài',
    titleEn: 'You can even order takeout on a high-speed train',
    theme: 'High-Speed Rail & Smart Tech',
    vocab: [
      { w: '该', py: 'gāi', pos: 'aux.v.', en: "should; ought to; it's time to", ex: '已经八点了，我们该出发了。', exPy: 'Yǐjīng bā diǎn le, wǒmen gāi chūfā le.', exEn: "It's already 8 o'clock; we ought to set off." },
      { w: '打算', py: 'dǎsuàn', pos: 'v./n.', en: 'to plan; intention', ex: '放假以后你打算去哪儿玩？', exPy: 'Fàngjià yǐhòu nǐ dǎsuàn qù nǎr wán?', exEn: 'Where do you plan to go for fun after the holiday starts?' },
      { w: '高铁', py: 'gāotiě', pos: 'n.', en: 'high-speed rail / train', ex: '坐高铁从北京到上海只要四个多小时。', exPy: 'Zuò gāotiě cóng Běijīng dào Shànghǎi zhǐ yào sì gè duō xiǎoshí.', exEn: 'Taking the high-speed train from Beijing to Shanghai takes just over 4 hours.' },
      { w: '行', py: 'xíng', pos: 'v./adj.', en: 'all right; okay; capable', ex: '刷身份证进站就行了，不用取纸质票。', exPy: 'Shuā shēnfènzhèng jìn zhàn jiù xíng le, bùyòng qǔ zhǐzhì piào.', exEn: 'Just swipe your ID card to enter the station; no need to pick up a paper ticket.' },
      { w: '路口', py: 'lùkǒu', pos: 'n.', en: 'intersection; crossing', ex: '前面路口向右拐就是高铁站。', exPy: "Qiánmiàn lùkǒu xiàng yòu guǎi jiù shì gāotiězhàn.", exEn: "Turn right at the intersection ahead and you'll reach the high-speed rail station." },
      { w: '小心', py: 'xiǎoxīn', pos: 'v./adj.', en: 'to be careful; careful', ex: '过马路的时候一定要小心。', exPy: 'Guò mǎlù de shíhou yīdìng yào xiǎoxīn.', exEn: 'Be sure to be careful when crossing the street.' },
      { w: '迟到', py: 'chídào', pos: 'v.', en: 'to be late', ex: '快走吧，再不走就要迟到了。', exPy: "Kuài zǒu ba, zài bù zǒu jiù yào chídào le.", exEn: "Hurry up, if we don't leave now we'll be late." },
      { w: '红绿灯', py: 'hónglǜdēng', pos: 'n.', en: 'traffic light', ex: '前面有红绿灯，车开慢一点儿。', exPy: "Qiánmiàn yǒu hónglǜdēng, chē kāi màn yīdiǎnr.", exEn: "There's a traffic light ahead; drive a bit slower." },
      { w: '后来', py: 'hòulái', pos: 'n.', en: 'afterwards; later', ex: '开始他不会用筷子，后来用得越来越好了。', exPy: "Kāishǐ tā bù huì yòng kuàizi, hòulái yòng de yuèláiyuè hǎo le.", exEn: "At first he couldn't use chopsticks, later he used them better and better." },
      { w: '急', py: 'jí', pos: 'adj.', en: 'anxious; urgent; hurried', ex: '别急，离检票还有二十分钟呢。', exPy: "Bié jí, lí jiǎnpiào hái yǒu èrshí fēnzhōng ne.", exEn: "Don't rush; there are still 20 minutes before ticket inspection." },
      { w: '如果', py: 'rúguǒ', pos: 'conj.', en: 'if', ex: '如果手机没电了，可以用充电宝。', exPy: 'Rúguǒ shǒujī méi diàn le, kěyǐ yòng chōngdiànbǎo.', exEn: 'If your phone runs out of battery, you can use a power bank.' },
      { w: '以前', py: 'yǐqián', pos: 'n.', en: 'before; previously', ex: '以前买火车票要去车站排队，现在手机上就能买。', exPy: 'Yǐqián mǎi huǒchēpiào yào qù chēzhàn páiduì, xiànzài shǒujī shàng jiù néng mǎi.', exEn: 'Previously buying train tickets required queuing at the station; now you can buy them on your phone.' },
      { w: '耳机', py: 'ěrjī', pos: 'n.', en: 'earphones; headphones', ex: '在高铁上看视频最好戴着耳机。', exPy: "Zài gāotiě shàng kàn shìpín zuìhǎo dàizhe ěrjī.", exEn: "When watching videos on the high-speed train, it's best to wear earphones." },
      { w: '充电宝', py: 'chōngdiànbǎo', pos: 'n.', en: 'power bank; portable charger', ex: '出门旅行别忘了带充电宝。', exPy: 'Chūmén lǚxíng bié wàng le dài chōngdiànbǎo.', exEn: "Don't forget to bring a power bank when traveling." },
      { w: '越', py: 'yuè', pos: 'adv.', en: 'increasingly; more and more', ex: '中国的高铁发展得越来越快。', exPy: 'Zhōngguó de gāotiě fāzhǎn de yuèláiyuè kuài.', exEn: "China's high-speed rail is developing faster and faster." },
      { w: '分开', py: 'fēnkāi', pos: 'v.', en: 'to separate; to part', ex: '安检的时候要把电脑和包分开。', exPy: 'Ānjiǎn de shíhou yào bǎ diànnǎo hé bāo fēnkāi.', exEn: 'During security check, you must separate your laptop and bag.' },
      { w: '检查', py: 'jiǎnchá', pos: 'v.', en: 'to check; to inspect', ex: '出发前再检查一下护照和手机带没带。', exPy: 'Chūfā qián zài jiǎnchá yīxià hùzhào hé shǒujī dài méi dài.', exEn: 'Before departing, check again whether you brought your passport and phone.' },
      { w: '刷', py: 'shuā', pos: 'v.', en: 'to swipe; to scan; to brush', ex: '现在坐公交车和地铁都可以刷手机。', exPy: 'Xiànzài zuò gōngjiāochē hé dìtiě dōu kěyǐ shuā shǒujī.', exEn: 'Now you can swipe your phone to take buses and subways.' },
      { w: '检票', py: 'jiǎnpiào', pos: 'v.', en: 'to check tickets', ex: '开车前十五分钟开始检票。', exPy: 'Kāichē qián shíwǔ fēnzhōng kāishǐ jiǎnpiào.', exEn: 'Ticket inspection starts 15 minutes before train departure.' },
      { w: '电梯', py: 'diàntī', pos: 'n.', en: 'elevator; escalator', ex: '拿大箱子的乘客请坐电梯。', exPy: 'Ná dà xiāngzi de chéngkè qǐng zuò diàntī.', exEn: 'Passengers carrying large suitcases, please take the elevator.' },
      { w: '放假', py: 'fàngjià', pos: 'v.', en: 'to have a holiday / vacation', ex: '下个星期我们学校就要放假了。', exPy: 'Xià gè xīngqī wǒmen xuéxiào jiù yào fàngjià le.', exEn: 'Next week our school will go on holiday.' },
      { w: '沙发', py: 'shāfā', pos: 'n.', en: 'sofa', ex: '客厅里放着一张舒服的大沙发。', exPy: 'Kètīng lǐ fàngzhe yī zhāng shūfu de dà shāfā.', exEn: 'A comfortable big sofa is placed in the living room.' },
      { w: '安静', py: 'ānjìng', pos: 'adj.', en: 'quiet; peaceful', ex: '图书馆里非常安静，大家都在认真看书。', exPy: 'Túshūguǎn lǐ fēicháng ānjìng, dàjiā dōu zài rènzhēn kàn shū.', exEn: 'The library is very quiet; everyone is reading carefully.' },
      { w: '选择', py: 'xuǎnzé', pos: 'v./n.', en: 'to choose; choice', ex: '坐高铁出行是一个很好的选择。', exPy: 'Zuò gāotiě chūxíng shì yī gè hěn hǎo de xuǎnzé.', exEn: 'Traveling by high-speed rail is a great choice.' },
      { w: '必须', py: 'bìxū', pos: 'adv.', en: 'must; have to', ex: '在静音车厢里必须保持安静。', exPy: 'Zài jìngyīn chēxiāng lǐ bìxū bǎochí ānjìng.', exEn: 'In the quiet carriage, you must stay quiet.' }
    ],
    texts: [
      {
        title: '课文一：便捷的高铁出行 (Convenient High-Speed Rail Travel)',
        context: '伊玛德和琳娜坐高铁去南京旅游，体验高铁上的智慧服务。',
        lines: [
          { spk: '伊玛德', cn: '快一点儿，过完前面那个红绿灯路口就是高铁站了，别迟到了！', py: "Kuài yīdiǎnr, guò wán qiánmiàn nàge hónglǜdēng lùkǒu jiù shì gāotiězhàn le, bié chídào le!", en: "Hurry up a bit, right after crossing that traffic light intersection ahead is the high-speed rail station—don't be late!" },
          { spk: '琳娜', cn: '别急，现在进站直接刷护照检票就行了，比以前方便多了！', py: "Bié jí, xiànzài jìn zhàn zhíjiē shuā hùzhào jiǎnpiào jiù xíng le, bǐ yǐqián fāngbiàn duō le!", en: "Don't rush, entering the station now just requires swiping a passport at the ticket gate—much more convenient than before!" },
          { spk: '伊玛德', cn: '上车以后，如果你饿了，高铁上还可以点外卖呢！下一站就会有工作人员送到座位上。', py: 'Shàng chē yǐhòu, rúguǒ nǐ è le, gāotiě shàng hái kěyǐ diǎn wàimài ne! Xià yī zhàn jiù huì yǒu gōngzuò rényuán sòng dào zuòwèi shàng.', en: 'After boarding, if you get hungry, you can even order takeout on the high-speed train! At the next stop, staff will deliver it right to your seat.' },
          { spk: '琳娜', cn: '真的吗？中国的高铁服务真是越来越贴心了！我戴着耳机听音乐，一会儿再点份午饭。', py: "Zhēn de ma? Zhōngguó de gāotiě fúwù zhēn shì yuèláiyuè tiēxīn le! Wǒ dàizhe ěrjī tīng yīnyuè, yīhuìr zài diǎn fèn wǔfàn.", en: "Really? China's high-speed rail service is truly getting more and more thoughtful! I'll wear my earphones to listen to music and order lunch in a bit." }
        ],
        questions: [
          { q: '现在进高铁站怎么检票？', a: '直接刷身份证或护照检票就行了。' },
          { q: '在高铁上点外卖怎么拿到食物？', a: '下一站会有工作人员送到座位上。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“该……了” (It\'s time to / Should...)',
        pattern: 'Subject + 该 + Verb/Clause + 了',
        explanation: 'Indicates that according to time, duty, or circumstances, an action ought to happen now.',
        examples: [
          { cn: '已经八点半了，我们该去车站检票了。', py: "Yǐjīng bā diǎn bàn le, wǒmen gāi qù chēzhàn jiǎnpiào le.", en: "It's already 8:30; it's time for us to go to the station for ticket check." },
          { cn: '你的手机没电了，该充电了。', py: "Nǐ de shǒujī méi diàn le, gāi chōngdiàn le.", en: "Your phone is out of battery; it's time to charge it." }
        ]
      },
      {
        title: '“如果……就……” (If... then...)',
        pattern: '如果 + Clause 1 (Condition), (Subject) + 就 + Clause 2 (Result)',
        explanation: 'Introduces a hypothetical condition in the first clause and its logical result in the second.',
        examples: [
          { cn: '如果你饿了，高铁上还可以点外卖。', py: "Rúguǒ nǐ è le, gāotiě shàng hái kěyǐ diǎn wàimài.", en: "If you're hungry, you can even order takeout on the high-speed train." },
          { cn: '如果明天下雨，我们就不去爬山了。', py: "Rúguǒ míngtiān xià yǔ, wǒmen jiù bù qù pá shān le.", en: "If it rains tomorrow, we won't go mountain climbing." }
        ]
      },
      {
        title: '“越来越 + Adj./Mental Verb” (More and more...)',
        pattern: 'Subject + 越来越 + Adj. / Mental Verb',
        explanation: "Expresses a continuous change in degree over time ('increasingly...'). Note: Do not add 很 before the adjective.",
        examples: [
          { cn: '中国的高铁发展得越来越快。', py: 'Zhōngguó de gāotiě fāzhǎn de yuèláiyuè kuài.', en: "China's high-speed rail is developing faster and faster." },
          { cn: '天气越来越暖和，公园里的花都开了。', py: 'Tiānqì yuèláiyuè nuǎnhuo, gōngyuán lǐ de huā dōu kāi le.', en: 'The weather is getting warmer and warmer; the flowers in the park have all bloomed.' }
        ]
      },
      {
        title: '连动句：V1 + 着 + V2 (Serial Verbs with 着)',
        pattern: 'Subject + V1 + 着 + (Obj1) + V2 + (Obj2)',
        explanation: 'Indicates that V2 is performed while maintaining the state or manner described by V1.',
        examples: [
          { cn: '她戴着耳机听音乐。', py: 'Tā dàizhe ěrjī tīng yīnyuè.', en: 'She is listening to music wearing earphones.' },
          { cn: '大家笑着走进了教室。', py: 'Dàjiā xiàozhe zǒu jìn le jiàoshì.', en: 'Everyone walked into the classroom smiling.' }
        ]
      }
    ]
  },
  {
    id: 7,
    titleCn: '那条裙子比短裤更好看',
    titlePy: 'Nà tiáo qúnzi bǐ duǎnkù gèng hǎokàn',
    titleEn: 'That skirt looks better than the shorts',
    theme: 'Shopping & Comparisons',
    vocab: [
      { w: '辆', py: 'liàng', pos: 'm.', en: 'measure word for vehicles (bikes, cars)', ex: '这辆自行车既轻便又好看。', exPy: 'Zhè liàng zìxíngchē jì qīngbiàn yòu hǎokàn.', exEn: 'This bicycle is both lightweight and good-looking.' },
      { w: '自行车', py: 'zìxíngchē', pos: 'n.', en: 'bicycle', ex: '我的旧自行车坏了，打算买一辆新的。', exPy: 'Wǒ de jiù zìxíngchē huài le, dǎsuàn mǎi yī liàng xīn de.', exEn: 'My old bicycle broke; I plan to buy a new one.' },
      { w: '旧', py: 'jiù', pos: 'adj.', en: 'old (used, not new)', ex: '这双鞋太旧了，该换一双了。', exPy: "Zhè shuāng xié tài jiù le, gāi huàn yī shuāng le.", exEn: "This pair of shoes is too old; it's time to replace them." },
      { w: '矮', py: 'ǎi', pos: 'adj.', en: 'short (in height)', ex: '弟弟比哥哥矮一点儿。', exPy: 'Dìdi bǐ gēge ǎi yīdiǎnr.', exEn: 'The younger brother is a little shorter than the older brother.' },
      { w: '试', py: 'shì', pos: 'v.', en: 'to try; to try on', ex: '这条裙子很漂亮，你去试试吧。', exPy: 'Zhè tiáo qúnzi hěn piàoliang, nǐ qù shìshi ba.', exEn: 'This skirt is very pretty; go try it on.' },
      { w: '黄色', py: 'huángsè', pos: 'n.', en: 'yellow', ex: '黄色的裙子衬得她很精神。', exPy: 'Huángsè de qúnzi chèn de tā hěn jīngshen.', exEn: 'The yellow skirt makes her look very energetic.' },
      { w: '短裤', py: 'duǎnkù', pos: 'n.', en: 'shorts', ex: '那条裙子比短裤更好看。', exPy: 'Nà tiáo qúnzi bǐ duǎnkù gèng hǎokàn.', exEn: 'That skirt looks even better than the shorts.' },
      { w: '大小', py: 'dàxiǎo', pos: 'n.', en: 'size', ex: '这件衣服大小正合适。', exPy: 'Zhè jiàn yīfu dàxiǎo zhèng héshì.', exEn: 'This piece of clothing is just the right size.' },
      { w: '合适', py: 'héshì', pos: 'adj.', en: 'suitable; fitting', ex: '这双鞋我穿着非常合适。', exPy: 'Zhè shuāng xié wǒ chuānzhe fēicháng héshì.', exEn: 'These shoes fit me very well.' },
      { w: '裙子', py: 'qúnzi', pos: 'n.', en: 'skirt; dress', ex: '她穿了一条白色的长裙子。', exPy: 'Tā chuān le yī tiáo báisè de cháng qúnzi.', exEn: 'She wore a long white skirt.' },
      { w: '更', py: 'gèng', pos: 'adv.', en: 'even more', ex: '今天比昨天更暖和了。', exPy: 'Jīntiān bǐ zuótiān gèng nuǎnhuo le.', exEn: 'Today is even warmer than yesterday.' },
      { w: '决定', py: 'juédìng', pos: 'v./n.', en: 'to decide; decision', ex: '我决定买那条黄色的裙子。', exPy: 'Wǒ juédìng mǎi nà tiáo huángsè de qúnzi.', exEn: 'I decided to buy that yellow skirt.' },
      { w: '西瓜', py: 'xīguā', pos: 'n.', en: 'watermelon', ex: '夏天的西瓜又甜又解渴。', exPy: 'Xiàtiān de xīguā yòu tián yòu jiěkě.', exEn: 'Summer watermelon is both sweet and thirst-quenching.' },
      { w: '新鲜', py: 'xīnxiān', pos: 'adj.', en: 'fresh', ex: '超市里的水果非常新鲜。', exPy: 'Chāoshì lǐ de shuǐguǒ fēicháng xīnxiān.', exEn: 'The fruit in the supermarket is very fresh.' },
      { w: '甜', py: 'tián', pos: 'adj.', en: 'sweet', ex: '这个西瓜甜极了！', exPy: 'Zhège xīguā tián jí le!', exEn: 'This watermelon is super sweet!' },
      { w: '公斤', py: 'gōngjīn', pos: 'm.', en: 'kilogram', ex: '一公斤等于两斤。', exPy: 'Yī gōngjīn děngyú liǎng jīn.', exEn: 'One kilogram equals two jin.' },
      { w: '冰', py: 'bīng', pos: 'n./adj.', en: 'ice; iced / cold', ex: '夏天吃一口冰西瓜真舒服。', exPy: 'Xiàtiān chī yī kǒu bīng xīguā zhēn shūfu.', exEn: 'Eating a bite of iced watermelon in summer feels so good.' },
      { w: '极', py: 'jí', pos: 'adv.', en: 'extremely', ex: '这道菜味道好极了。', exPy: 'Zhè dào cài wèidào hǎo jí le.', exEn: 'This dish tastes wonderful.' },
      { w: '斤', py: 'jīn', pos: 'm.', en: 'jin (500 grams / half kilogram)', ex: '香蕉三块钱一斤，我买了两斤。', exPy: 'Xiāngjiāo sān kuài qián yī jīn, wǒ mǎi le liǎng jīn.', exEn: 'Bananas are 3 yuan per jin; I bought two jin.' },
      { w: '香蕉', py: 'xiāngjiāo', pos: 'n.', en: 'banana', ex: '猴子最喜欢吃香蕉。', exPy: 'Hóuzi zuì xǐhuan chī xiāngjiāo.', exEn: 'Monkeys like eating bananas best.' },
      { w: '一共', py: 'yīgòng', pos: 'adv.', en: 'altogether; in total', ex: '西瓜和香蕉一共二十五块钱。', exPy: 'Xīguā hé xiāngjiāo yīgòng èrshíwǔ kuài qián.', exEn: 'The watermelon and bananas are 25 yuan altogether.' },
      { w: '毛', py: 'máo', pos: 'm.', en: 'jiao / dime (0.1 RMB)', ex: '一共十八块五毛。', exPy: "Yīgòng shíbā kuài wǔ máo.", exEn: "Altogether it's 18 yuan and 5 jiao." },
      { w: '结婚', py: 'jiéhūn', pos: 'v.', en: 'to get married', ex: '我姐姐下个月就要结婚了。', exPy: 'Wǒ jiějie xià gè yuè jiù yào jiéhūn le.', exEn: 'My older sister is getting married next month.' },
      { w: '不但', py: 'bùdàn', pos: 'conj.', en: 'not only', ex: '这家店的水果不但新鲜，而且便宜。', exPy: 'Zhè jiā diàn de shuǐguǒ bùdàn xīnxiān, érqiě piányi.', exEn: 'The fruit in this shop is not only fresh, but also cheap.' },
      { w: '而且', py: 'érqiě', pos: 'conj.', en: 'but also; moreover', ex: '她不但会说英语，而且汉语也说得很流利。', exPy: 'Tā bùdàn huì shuō Yīngyǔ, érqiě Hànyǔ yě shuō de hěn liúlì.', exEn: 'Not only can she speak English, she also speaks Chinese very fluently.' }
    ],
    texts: [
      {
        title: '课文一：买衣服和水果 (Shopping for Clothes & Fruit)',
        context: '安娜陪琳娜逛商场买衣服，顺便买水果。',
        lines: [
          { spk: '琳娜', cn: '安娜，下周我表姐要结婚了，我想买一件新衣服。你觉得这条短裤怎么样？', py: 'Ānnà, xià zhōu wǒ biǎojiě yào jiéhūn le, wǒ xiǎng mǎi yī jiàn xīn yīfu. Nǐ juéde zhè tiáo duǎnkù zěnmeyàng?', en: 'Anna, my cousin is getting married next week and I want to buy a new outfit. What do you think of these shorts?' },
          { spk: '安娜', cn: '我觉得那条黄色的裙子比短裤更好看，也更正式。你去试一下吧！', py: "Wǒ juéde nà tiáo huángsè de qúnzi bǐ duǎnkù gèng hǎokàn, yě gèng zhèngshì. Nǐ qù shì yīxià ba!", en: "I think that yellow skirt looks even better than the shorts, and it's more formal too. Go try it on!" },
          { spk: '琳娜', cn: '（试穿后）大小正合适，而且不比短裤贵多少，我决定就买这条裙子了！', py: "Dàxiǎo zhèng héshì, érqiě bù bǐ duǎnkù guì duōshao, wǒ juédìng jiù mǎi zhè tiáo qúnzi le!", en: "(After trying on) The size fits just right, and it's not much more expensive than the shorts—I've decided to buy this skirt!" },
          { spk: '安娜', cn: '太好了！回家的路上我们再买个西瓜和几斤香蕉吧，这里的西瓜不但新鲜，而且甜极了！', py: "Tài hǎo le! Huí jiā de lùshàng wǒmen zài mǎi gè xīguā hé jǐ jīn xiāngjiāo ba, zhèlǐ de xīguā bùdàn xīnxiān, érqiě tián jí le!", en: "Great! On the way home let's also buy a watermelon and a few jin of bananas—the watermelons here are not only fresh, they're super sweet!" }
        ],
        questions: [
          { q: '为什么琳娜最后决定买黄色的裙子？', a: '因为那条裙子比短裤更好看、更正式，大小正合适，而且不比短裤贵多少。' },
          { q: '这家店的西瓜怎么样？', a: '不但新鲜，而且甜极了。' }
        ]
      }
    ],
    grammar: [
      {
        title: '比较句的否定：“A 不比 B + Adj.” (Negative Comparison: A is not more... than B)',
        pattern: 'A + 不比 + B + Adj.',
        explanation: 'Indicates that A does not surpass B in a certain quality (A is equal to or less than B). Often used to refute an assumption.',
        examples: [
          { cn: '这条裙子不比短裤贵多少。', py: 'Zhè tiáo qúnzi bù bǐ duǎnkù guì duōshao.', en: "This skirt isn't much more expensive than the shorts." },
          { cn: '坐高铁不比坐飞机慢，而且更准时。', py: "Zuò gāotiě bù bǐ zuò fēijī màn, érqiě gèng zhǔnshí.", en: "Taking the high-speed train isn't slower than flying, and it's more punctual." }
        ]
      },
      {
        title: '程度补语“……极了” (Complement of Degree: Extremely)',
        pattern: 'Subject + Adj./Mental Verb + 极了',
        explanation: "Placed after adjectives or psychological verbs (like 喜欢, 高兴) to express the highest degree ('extremely...').",
        examples: [
          { cn: '这个西瓜甜极了！', py: 'Zhège xīguā tián jí le!', en: 'This watermelon is extremely sweet!' },
          { cn: '听到这个好消息，大家高兴极了。', py: 'Tīngdào zhège hǎo xiāoxi, dàjiā gāoxìng jí le.', en: 'Hearing this good news, everyone was extremely happy.' }
        ]
      },
      {
        title: '“不但……，而且……” (Not only..., but also...)',
        pattern: 'Subject + 不但 + Clause 1, 而且 + Clause 2 (or 不但 + Subj.1..., 而且 + Subj.2...)',
        explanation: 'Connects two progressive clauses where the second adds further weight or emphasis to the first.',
        examples: [
          { cn: '这里的西瓜不但新鲜，而且甜极了。', py: 'Zhèlǐ de xīguā bùdàn xīnxiān, érqiě tián jí le.', en: 'The watermelons here are not only fresh, but also super sweet.' },
          { cn: '他不但会骑马，而且骑得非常好。', py: 'Tā bùdàn huì qí mǎ, érqiě qí de fēicháng hǎo.', en: 'Not only can he ride horses, he rides very well.' }
        ]
      }
    ]
  },
  {
    id: 8,
    titleCn: '今天我出院了',
    titlePy: 'Jīntiān wǒ chūyuàn le',
    titleEn: 'Today I was discharged from the hospital',
    theme: 'Health & Fitness',
    vocab: [
      { w: '最近', py: 'zuìjìn', pos: 'n.', en: 'recently; lately', ex: '最近天气变化很大，要注意身体。', exPy: 'Zuìjìn tiānqì biànhuà hěn dà, yào zhùyì shēntǐ.', exEn: 'The weather has changed a lot recently; take care of your health.' },
      { w: '常', py: 'cháng', pos: 'adv.', en: 'often; frequently', ex: '他常去体育馆打羽毛球。', exPy: 'Tā cháng qù tǐyùguǎn dǎ yǔmáoqiú.', exEn: 'He often goes to the gymnasium to play badminton.' },
      { w: '体育馆', py: 'tǐyùguǎn', pos: 'n.', en: 'gymnasium; stadium', ex: '学校新建了一个很大的体育馆。', exPy: 'Xuéxiào xīnjiàn le yī gè hěn dà de tǐyùguǎn.', exEn: 'The school newly built a very large gymnasium.' },
      { w: '习惯', py: 'xíguàn', pos: 'n./v.', en: 'habit; to be accustomed to', ex: '早睡早起是一个好习惯。', exPy: 'Zǎo shuì zǎo qǐ shì yī gè hǎo xíguàn.', exEn: 'Going to bed early and waking up early is a good habit.' },
      { w: '胖', py: 'pàng', pos: 'adj.', en: 'fat; overweight', ex: '他最近吃得太多，比以前胖了五斤。', exPy: 'Tā zuìjìn chī de tài duō, bǐ yǐqián pàng le wǔ jīn.', exEn: 'He ate too much recently and gained 5 jin compared to before.' },
      { w: '健康', py: 'jiànkāng', pos: 'adj./n.', en: 'healthy; health', ex: '坚持锻炼让我们越来越健康。', exPy: 'Jiānchí duànliàn ràng wǒmen yuèláiyuè jiànkāng.', exEn: 'Persisting in exercise makes us healthier and healthier.' },
      { w: '以后', py: 'yǐhòu', pos: 'n.', en: 'after; later; in the future', ex: '出院以后，你要多休息。', exPy: 'Chūyuàn yǐhòu, nǐ yào duō xiūxi.', exEn: 'After leaving the hospital, you should rest more.' },
      { w: '羽毛球', py: 'yǔmáoqiú', pos: 'n.', en: 'badminton', ex: '星期六下午我们去打羽毛球吧。', exPy: "Xīngqīliù xiàwǔ wǒmen qù dǎ yǔmáoqiú ba.", exEn: "Let's go play badminton on Saturday afternoon." },
      { w: '耳朵', py: 'ěrduo', pos: 'n.', en: 'ear', ex: '戴耳机时间太长对耳朵不好。', exPy: 'Dài ěrjī shíjiān tài cháng duì ěrduo bù hǎo.', exEn: 'Wearing earphones for too long is bad for your ears.' },
      { w: '感冒', py: 'gǎnmào', pos: 'v./n.', en: 'to catch a cold; common cold', ex: '昨天淋了雨，今天我就感冒了。', exPy: 'Zuótiān lín le yǔ, jīntiān wǒ jiù gǎnmào le.', exEn: 'I got caught in the rain yesterday and caught a cold today.' },
      { w: '发烧', py: 'fāshāo', pos: 'v.', en: 'to have a fever', ex: '他不但感冒了，而且还在发烧。', exPy: 'Tā bùdàn gǎnmào le, érqiě hái zài fāshāo.', exEn: 'Not only did he catch a cold, he also has a fever.' },
      { w: '低', py: 'dī', pos: 'adj.', en: 'low', ex: '今天气温很低，只有零度。', exPy: "Jīntiān qìwēn hěn dī, zhǐ yǒu líng dù.", exEn: "Today's temperature is very low, only zero degrees." },
      { w: '关心', py: 'guānxīn', pos: 'v./n.', en: 'to care for; concern', ex: '谢谢朋友们对我的关心和照顾。', exPy: 'Xièxie péngyoumen duì wǒ de guānxīn hé zhàogù.', exEn: 'Thank you, friends, for your care and concern for me.' },
      { w: '注意', py: 'zhùyì', pos: 'v.', en: 'to pay attention to', ex: '学习的时候要注意保护眼睛。', exPy: 'Xuéxí de shíhou yào zhùyì bǎohù yǎnjing.', exEn: 'When studying, pay attention to protecting your eyes.' },
      { w: '突然', py: 'tūrán', pos: 'adv./adj.', en: 'suddenly; sudden', ex: '天突然下起了大雨。', exPy: 'Tiān tūrán xià qǐ le dàyǔ.', exEn: 'It suddenly started raining heavily.' },
      { w: '住院', py: 'zhùyuàn', pos: 'v.', en: 'to be hospitalized', ex: '他因为腿受伤住院住了两个星期。', exPy: 'Tā yīnwèi tuǐ shòushāng zhùyuàn zhù le liǎng gè xīngqī.', exEn: 'He was hospitalized for two weeks because of a leg injury.' },
      { w: '担心', py: 'dānxīn', pos: 'v.', en: 'to worry; to be anxious', ex: '病已经好了，请妈妈不要担心。', exPy: "Bìng yǐjīng hǎo le, qǐng māma bùyào dānxīn.", exEn: "The illness is already cured; please don't worry, Mom." },
      { w: '腿', py: 'tuǐ', pos: 'n.', en: 'leg', ex: '踢足球的时候他的腿不小心受伤了。', exPy: 'Tī zúqiú de shíhou tā de tuǐ bù xiǎoxīn shòushāng le.', exEn: 'His leg was accidentally injured while playing soccer.' },
      { w: '病人', py: 'bìngrén', pos: 'n.', en: 'patient', ex: '医生每天都要检查病人的身体情况。', exPy: "Yīshēng měitiān dōu yào jiǎnchá bìngrén de shēntǐ qíngkuàng.", exEn: "Doctors check the patients' physical condition every day." },
      { w: '差不多', py: 'chàbuduō', pos: 'adv./adj.', en: 'almost; nearly; about the same', ex: '休息了几天，我的病已经好得差不多了。', exPy: 'Xiūxi le jǐ tiān, wǒ de bìng yǐjīng hǎo de chàbuduō le.', exEn: 'After resting for a few days, my illness is almost completely better.' },
      { w: '开心', py: 'kāixīn', pos: 'adj.', en: 'happy; joyful', ex: '今天出院了，他心里开心极了。', exPy: 'Jīntiān chūyuàn le, tā xīnlǐ kāixīn jí le.', exEn: 'He was discharged from the hospital today and feels extremely happy.' },
      { w: '出院', py: 'chūyuàn', pos: 'v.', en: 'to be discharged from hospital', ex: '医生说我明天就可以出院了。', exPy: 'Yīshēng shuō wǒ míngtiān jiù kěyǐ chūyuàn le.', exEn: 'The doctor said I can be discharged from the hospital tomorrow.' },
      { w: '种', py: 'zhǒng', pos: 'm./n.', en: 'kind; type; sort', ex: '保持健康有很多种方法。', exPy: 'Bǎochí jiànkāng yǒu hěn duō zhǒng fāngfǎ.', exEn: 'There are many methods to stay healthy.' },
      { w: '方法', py: 'fāngfǎ', pos: 'n.', en: 'method; way', ex: '多运动是最好的减肥方法。', exPy: 'Duō yùndòng shì zuìhǎo de jiǎnféi fāngfǎ.', exEn: 'Exercising more is the best weight-loss method.' },
      { w: '其他', py: 'qítā', pos: 'pron.', en: 'other; else', ex: '除了跑步，我还喜欢其他运动。', exPy: 'Chúle pǎobù, wǒ hái xǐhuan qítā yùndòng.', exEn: 'Besides running, I also like other sports.' },
      { w: '心里', py: 'xīnlǐ', pos: 'n.', en: 'in the heart / mind', ex: '听到大家的关心，他心里暖暖的。', exPy: "Tīngdào dàjiā de guānxīn, tā xīnlǐ nuǎnnuǎn de.", exEn: "Hearing everyone's concern, his heart felt warm." }
    ],
    texts: [
      {
        title: '课文一：今天我出院了 (Discharged Today)',
        context: '吴素允之前踢球伤了腿住院，今天终于康复出院了。',
        lines: [
          { spk: '吴素允', cn: '告诉大家一个好消息，今天我出院了！谢谢你们这段时间一直来医院看我。', py: 'Gàosu dàjiā yī gè hǎo xiāoxi, jīntiān wǒ chūyuàn le! Xièxie nǐmen zhè duàn shíjiān yīzhí lái yīyuàn kàn wǒ.', en: 'Good news everyone—I was discharged from the hospital today! Thank you for coming to visit me at the hospital all this time.' },
          { spk: '耶顿德', cn: '太好了！刚住院的时候你腿疼得厉害，我们都替你担心。', py: "Tài hǎo le! Gāng zhùyuàn de shíhou nǐ tuǐ téng de lìhai, wǒmen dōu tì nǐ dānxīn.", en: "That's wonderful! When you were first hospitalized, your leg hurt badly and we were all worried for you." },
          { spk: '吴素允', cn: '现在已经好得差不多了。医生说以后还要注意休息，慢慢恢复锻炼。', py: "Xiànzài yǐjīng hǎo de chàbuduō le. Yīshēng shuō yǐhòu hái yào zhùyì xiūxi, mànmàn huīfù duànliàn.", en: "It's almost completely better now. The doctor said I still need to pay attention to resting and gradually resume exercise." },
          { spk: '安娜', cn: '以后运动前一定要先热身，别再突然做剧烈运动了！', py: "Yǐhòu yùndòng qián yīdìng yào xiān rèshēn, bié zài tūrán zuò jùliè yùndòng le!", en: "In the future, be sure to warm up before exercising—don't suddenly do intense workouts again!" }
        ],
        questions: [
          { q: '吴素允为什么住院？', a: '因为他的腿受伤了。' },
          { q: '医生对吴素允出院以后有什么建议？', a: '要注意休息，慢慢恢复锻炼。' }
        ]
      }
    ],
    grammar: [
      {
        title: '趋向补语的引申用法（一）：“下去” (Extended Directional Complement: 下去)',
        pattern: 'Verb + 下去',
        explanation: "Placed after a verb to indicate the continuation of an action from the present into the future ('to keep on / continue doing').",
        examples: [
          { cn: '坚持锻炼下去，你的身体一定会越来越好。', py: 'Jiānchí duànliàn xiàqù, nǐ de shēntǐ yīdìng huì yuèláiyuè hǎo.', en: 'Keep on exercising, and your health will definitely get better and better.' },
          { cn: '这个故事太精彩了，请继续讲下去吧！', py: 'Zhège gùshi tài jīngcǎi le, qǐng jìxù jiǎng xiàqù ba!', en: 'This story is so exciting; please continue telling it!' }
        ]
      },
      {
        title: '离合词的用法 (Separable Verbs: 住院, 出院, 见面, 游泳)',
        pattern: 'Verb + 了/过/着 + (Duration/Measure) + Object',
        explanation: 'Separable verbs (like 住院, 出院, 结婚, 见面, 游泳) have a V+O internal structure. Aspect particles and duration complements insert between the two characters.',
        examples: [
          { cn: '他在医院住了两个星期的院。（住院）', py: 'Tā zài yīyuàn zhù le liǎng gè xīngqī de yuàn.', en: 'He was hospitalized for two weeks.' },
          { cn: '我跟老朋友见了一次面。（见面）', py: 'Wǒ gēn lǎo péngyou jiàn le yī cì miàn.', en: 'I met up once with an old friend.' }
        ]
      },
      {
        title: '时量补语 (Complement of Duration)',
        pattern: 'Subject + Verb + (了) + Duration + (的) + Object',
        explanation: 'Expresses how long an action lasts. If the verb takes an object, either repeat the verb (V + O + V + Duration) or insert Duration before the object.',
        examples: [
          { cn: '我每天打一个小时羽毛球。', py: 'Wǒ měitiān dǎ yī gè xiǎoshí yǔmáoqiú.', en: 'I play badminton for one hour every day.' },
          { cn: '他感冒发烧，在家休息了三天。', py: 'Tā gǎnmào fāshāo, zài jiā xiūxi le sān tiān.', en: 'He caught a cold with a fever and rested at home for three days.' }
        ]
      },
      {
        title: '时间词“以前”与“以后” (Time Words 以前 Before & 以后 After)',
        pattern: 'Event / Time + 以前 / 以后',
        explanation: "Placed after a specific time or event clause (unlike English 'before/after' which come before the clause).",
        examples: [
          { cn: '出院以后，你要多注意休息。', py: 'Chūyuàn yǐhòu, nǐ yào duō zhùyì xiūxi.', en: 'After being discharged from the hospital, you should pay more attention to rest.' },
          { cn: '睡觉以前喝一杯热牛奶有助于睡眠。', py: 'Shuìjiào yǐqián hē yī bēi rè niúnǎi yǒuzhù yú shuìmián.', en: 'Drinking a glass of warm milk before sleeping helps with sleep.' }
        ]
      }
    ]
  },
  {
    id: 9,
    titleCn: '打不好没关系',
    titlePy: 'Dǎ bù hǎo méi guānxi',
    titleEn: "It doesn't matter if you don't play well",
    theme: 'Sports & Campus Life',
    vocab: [
      { w: '校园', py: 'xiàoyuán', pos: 'n.', en: 'campus', ex: '秋天的校园里到处都是金黄的树叶。', exPy: 'Qiūtiān de xiàoyuán lǐ dàochù dōu shì jīnhuáng de shùyè.', exEn: 'In the autumn campus, golden leaves are everywhere.' },
      { w: '卡', py: 'kǎ', pos: 'n.', en: 'card', ex: '在学校食堂吃饭要刷校园卡。', exPy: 'Zài xuéxiào shítáng chīfàn yào shuā xiàoyuánkǎ.', exEn: 'Eating at the school cafeteria requires swiping a campus card.' },
      { w: '球场', py: 'qiúchǎng', pos: 'n.', en: 'sports court / field', ex: '网球场上有很多同学正在练习。', exPy: 'Wǎngqiúchǎng shàng yǒu hěn duō tóngxué zhèngzài liànxí.', exEn: 'Many classmates are practicing on the tennis court.' },
      { w: '为了', py: 'wèile', pos: 'prep.', en: 'in order to; for the sake of', ex: '为了参加运动会，他每天都在练习跑步。', exPy: 'Wèile cānjiā yùndònghuì, tā měitiān dōu zài liànxí pǎobù.', exEn: 'In order to participate in the sports meet, he practices running every day.' },
      { w: '运动会', py: 'yùndònghuì', pos: 'n.', en: 'sports meet / games', ex: '下个月学校要举行秋季运动会。', exPy: 'Xià gè yuè xuéxiào yào jǔxíng qiūjì yùndònghuì.', exEn: 'Next month the school will hold the autumn sports meet.' },
      { w: '男生', py: 'nánshēng', pos: 'n.', en: 'male student; boy', ex: '班里的男生都很喜欢踢足球。', exPy: 'Bān lǐ de nánshēng dōu hěn xǐhuan tī zúqiú.', exEn: 'The boys in the class all like playing soccer.' },
      { w: '练', py: 'liàn', pos: 'v.', en: 'to practice; to train', ex: '网球要多练才能打得好。', exPy: 'Wǎngqiú yào duō liàn cái néng dǎ de hǎo.', exEn: 'Tennis requires lots of practice to play well.' },
      { w: '参加', py: 'cānjiā', pos: 'v.', en: 'to participate in; to join', ex: '你报名参加网球比赛了吗？', exPy: 'Nǐ bàomíng cānjiā wǎngqiú bǐsài le ma?', exEn: 'Did you sign up to participate in the tennis match?' },
      { w: '网球', py: 'wǎngqiú', pos: 'n.', en: 'tennis', ex: '打不好没关系，重在参与！', exPy: "Dǎ bù hǎo méi guānxi, zhòng zài cānyù!", exEn: "It doesn't matter if you don't play well; participation is what counts!" },
      { w: '比赛', py: 'bǐsài', pos: 'n./v.', en: 'match; competition; to compete', ex: '今天的篮球比赛非常精彩。', exPy: "Jīntiān de lánqiú bǐsài fēicháng jīngcǎi.", exEn: "Today's basketball match was very exciting." },
      { w: '练习', py: 'liànxí', pos: 'v./n.', en: 'to practice; exercise', ex: '学语言需要多听、多说、多练习。', exPy: 'Xué yǔyán xūyào duō tīng, duō shuō, duō liànxí.', exEn: 'Learning a language requires listening more, speaking more, and practicing more.' },
      { w: '几乎', py: 'jīhū', pos: 'adv.', en: 'almost; nearly', ex: '他每天下午几乎都在球场上练球。', exPy: 'Tā měitiān xiàwǔ jīhū dōu zài qiúchǎng shàng liàn qiú.', exEn: 'He practices on the court almost every afternoon.' },
      { w: '啤酒', py: 'píjiǔ', pos: 'n.', en: 'beer', ex: '比赛结束后，大家一起喝饮料，不喝啤酒。', exPy: 'Bǐsài jiéshù hòu, dàjiā yīqǐ hē yǐnliào, bù hē píjiǔ.', exEn: 'After the match ended, everyone drank soft drinks together, not beer.' },
      { w: '紧张', py: 'jǐnzhāng', pos: 'adj.', en: 'nervous; tense', ex: '第一次参加比赛，他心里有点儿紧张。', exPy: 'Dì-yī cì cānjiā bǐsài, tā xīnlǐ yǒudiǎnr jǐnzhāng.', exEn: 'Participating in a competition for the first time, he felt a bit nervous.' },
      { w: '主要', py: 'zhǔyào', pos: 'adj./adv.', en: 'main; primarily', ex: '输掉比赛主要是因为太紧张了。', exPy: 'Shūdiào bǐsài zhǔyào shì yīnwèi tài jǐnzhāng le.', exEn: 'Losing the match was mainly because of being too nervous.' },
      { w: '受到', py: 'shòudào', pos: 'v.', en: 'to receive; to suffer; to be influenced by', ex: '他的成绩受到了大家的一致表扬。', exPy: 'Tā de chéngjì shòudào le dàjiā de yīzhì biǎoyáng.', exEn: 'His achievement received unanimous praise from everyone.' },
      { w: '影响', py: 'yǐngxiǎng', pos: 'v./n.', en: 'to influence; influence', ex: '天气不好，比赛受到了很大影响。', exPy: 'Tiānqì bù hǎo, bǐsài shòudào le hěn dà yǐngxiǎng.', exEn: 'The weather was bad, so the match was greatly affected.' },
      { w: '体育', py: 'tǐyù', pos: 'n.', en: 'sports; physical education', ex: '体育运动能让我们结交很多新朋友。', exPy: 'Tǐyù yùndòng néng ràng wǒmen jiéjiāo hěn duō xīn péngyou.', exEn: 'Sports allow us to make many new friends.' },
      { w: '世界', py: 'shìjiè', pos: 'n.', en: 'world', ex: '世界上有许多著名的网球运动员。', exPy: 'Shìjiè shàng yǒu xǔduō zhùmíng de wǎngqiú yùndòngyuán.', exEn: 'There are many famous tennis players in the world.' },
      { w: '运动员', py: 'yùndòngyuán', pos: 'n.', en: 'athlete; sports player', ex: '运动员们在场上努力拼搏。', exPy: 'Yùndòngyuánmen zài chǎng shàng nǔlì pīnbó.', exEn: 'The athletes are striving hard on the field.' },
      { w: '得到', py: 'dédào', pos: 'v.', en: 'to get; to obtain', ex: '经过努力，他终于得到了好成绩。', exPy: 'Jīngguò nǔlì, tā zhōngyú dédào le hǎo chéngjì.', exEn: 'Through hard work, he finally achieved good results.' },
      { w: '成绩', py: 'chéngjì', pos: 'n.', en: 'grade; score; achievement', ex: '这次考试他得了第一名的好成绩。', exPy: 'Zhè cì kǎoshì tā dé le dì-yī míng de hǎo chéngjì.', exEn: 'In this exam, he achieved the top score of first place.' }
    ],
    texts: [
      {
        title: '课文一：准备校园运动会 (Preparing for the Campus Sports Meet)',
        context: '斑克和林秀炫在校园网球场上练习，准备参加运动会。',
        lines: [
          { spk: '林秀炫', cn: '斑克，为了参加下个月的校园运动会，你最近每天都在球场练网球啊！', py: 'Bānkè, wèile cānjiā xià gè yuè de xiàoyuán yùndònghuì, nǐ zuìjìn měitiān dōu zài qiúchǎng liàn wǎngqiú a!', en: "Banke, in order to participate in next month's campus sports meet, you've been practicing tennis on the court every day lately!" },
          { spk: '斑克', cn: '是啊，我以前几乎没打过网球，现在有点儿紧张，怕比赛的时候打不好。', py: "Shì a, wǒ yǐqián jīhū méi dǎguo wǎngqiú, xiànzài yǒudiǎnr jǐnzhāng, pà bǐsài de shíhou dǎ bù hǎo.", en: "Yes, I had almost never played tennis before, so I'm a bit nervous now, afraid I won't play well during the match." },
          { spk: '林秀炫', cn: '打不好没关系！你越练越熟练，而且参加比赛主要是为了锻炼身体，快乐最重要！', py: "Dǎ bù hǎo méi guānxi! Nǐ yuè liàn yuè shúliàn, érqiě cānjiā bǐsài zhǔyào shì wèile duànliàn shēntǐ, kuàilè zuì zhòngyào!", en: "It doesn't matter if you don't play well! The more you practice, the more skilled you get, and participating in the match is mainly for exercise—having fun is most important!" }
        ],
        questions: [
          { q: '斑克为什么每天去球场练网球？', a: '为了参加下个月的校园运动会。' },
          { q: '林秀炫怎么鼓励斑克？', a: '她说打不好没关系，越练越熟练，参加比赛主要是为了锻炼身体。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“为了……” (In order to / For the sake of...)',
        pattern: '为了 + Purpose (Verb Phrase / Noun), Subject + Action',
        explanation: 'Introduces the goal or purpose of an action, usually placed at the beginning of a sentence.',
        examples: [
          { cn: '为了参加运动会，他每天都在球场练习。', py: 'Wèile cānjiā yùndònghuì, tā měitiān dōu zài qiúchǎng liànxí.', en: 'In order to join the sports meet, he practices on the court every day.' },
          { cn: '为了身体健康，我们要少熬夜、多运动。', py: 'Wèile shēntǐ jiànkāng, wǒmen yào shǎo áoyè, duō yùndòng.', en: 'For physical health, we should stay up late less and exercise more.' }
        ]
      },
      {
        title: '可能补语（一）：V + 得/不 + 结果/趋向 (Potential Complements)',
        pattern: 'Verb + 得 + Complement (can) / Verb + 不 + Complement (cannot)',
        explanation: 'Indicates whether an action is possible or achievable (e.g., 打得好 / 打不好, 听得懂 / 听不懂, 搬得动 / 搬不动).',
        examples: [
          { cn: '打不好没关系，重在参与！', py: "Dǎ bù hǎo méi guānxi, zhòng zài cānyù!", en: "It doesn't matter if you can't play well; participation is what counts!" },
          { cn: '黑板上的字太小了，我看不清楚。', py: "Hēibǎn shàng de zì tài xiǎo le, wǒ kàn bù qīngchu.", en: "The characters on the blackboard are too small; I can't see them clearly." }
        ]
      },
      {
        title: '“越 A 越 B” (The more A, the more B)',
        pattern: 'Subject + 越 + Verb1/Adj.1 + 越 + Verb2/Adj.2',
        explanation: "Indicates that degree B changes in proportion to degree A ('the more..., the more...').",
        examples: [
          { cn: '网球越练越熟练。', py: 'Wǎngqiú yuè liàn yuè shúliàn.', en: 'The more you practice tennis, the more skilled you become.' },
          { cn: '雨越下越大，我们快找地方躲雨吧。', py: "Yǔ yuè xià yuè dà, wǒmen kuài zhǎo dìfang duǒ yǔ ba.", en: "The rain is falling heavier and heavier; let's quickly find shelter." }
        ]
      }
    ]
  },
  {
    id: 10,
    titleCn: '你明天再把书还给我',
    titlePy: 'Nǐ míngtiān zài bǎ shū huán gěi wǒ',
    titleEn: 'You can return the book to me tomorrow',
    theme: 'Study & Classroom',
    vocab: [
      { w: '数学', py: 'shùxué', pos: 'n.', en: 'mathematics', ex: '他觉得数学题很有意思。', exPy: 'Tā juéde shùxué tí hěn yǒuyìsi.', exEn: 'He thinks math problems are very interesting.' },
      { w: '认真', py: 'rènzhēn', pos: 'adj.', en: 'serious; earnest; careful', ex: '安娜上课听讲非常认真。', exPy: 'Ānnà shàngkè tīngjiǎng fēicháng rènzhēn.', exEn: 'Anna listens very attentively in class.' },
      { w: '笔记', py: 'bǐjì', pos: 'n.', en: 'notes', ex: '她把老师讲的重点都记在笔记本上了。', exPy: 'Tā bǎ lǎoshī jiǎng de zhòngdiǎn dōu jì zài bǐjìběn shàng le.', exEn: 'She wrote all the key points the teacher explained in her notebook.' },
      { w: '清楚', py: 'qīngchu', pos: 'adj.', en: 'clear; distinct', ex: '她的笔记写得又整齐又清楚。', exPy: 'Tā de bǐjì xiě de yòu zhěngqí yòu qīngchu.', exEn: 'Her notes are written neatly and clearly.' },
      { w: '黑板', py: 'hēibǎn', pos: 'n.', en: 'blackboard', ex: '老师把生词写在黑板上。', exPy: 'Lǎoshī bǎ shēngcí xiě zài hēibǎn shàng.', exEn: 'The teacher wrote the new words on the blackboard.' },
      { w: '把', py: 'bǎ', pos: 'prep.', en: 'disposal marker (brings object before verb)', ex: '请把今天的作业交到办公室。', exPy: "Qǐng bǎ jīntiān de zuòyè jiāo dào bàngōngshì.", exEn: "Please hand in today's homework to the office." },
      { w: '作业', py: 'zuòyè', pos: 'n.', en: 'homework; assignment', ex: '我每天晚上先把作业做完再看电视。', exPy: 'Wǒ měitiān wǎnshang xiān bǎ zuòyè zuò wán zài kàn diànshì.', exEn: 'Every evening I finish my homework first before watching TV.' },
      { w: '遍', py: 'biàn', pos: 'm.', en: 'time (a complete action from start to end)', ex: '这篇课文我已经读了三遍了。', exPy: 'Zhè piān kèwén wǒ yǐjīng dú le sān biàn le.', exEn: 'I have already read this text three times through.' },
      { w: '提高', py: 'tígāo', pos: 'v.', en: 'to improve; to raise', ex: '多和中国人聊天能很快提高口语水平。', exPy: 'Duō hé Zhōngguórén liáotiān néng hěn kuài tígāo kǒuyǔ shuǐpíng.', exEn: 'Chatting more with Chinese people can quickly improve spoken proficiency.' },
      { w: '历史', py: 'lìshǐ', pos: 'n.', en: 'history', ex: '南京是一座有着悠久历史的城市。', exPy: 'Nánjīng shì yī zuò yǒuzhe yōujiǔ lìshǐ de chéngshì.', exEn: 'Nanjing is a city with a long history.' },
      { w: '难', py: 'nán', pos: 'adj.', en: 'difficult; hard', ex: '只要认真复习，这次考试就不难。', exPy: "Zhǐyào rènzhēn fùxí, zhè cì kǎoshì jiù bù nán.", exEn: "As long as you review carefully, this exam won't be difficult." },
      { w: '要求', py: 'yāoqiú', pos: 'v./n.', en: 'to require; requirement', ex: '老师对学生的作业要求很严格。', exPy: "Lǎoshī duì xuésheng de zuòyè yāoqiú hěn yángé.", exEn: "The teacher has strict requirements for students' homework." },
      { w: '差', py: 'chà', pos: 'adj./v.', en: 'poor; lacking; short of', ex: '现在差五分八点，快进教室吧。', exPy: "Xiànzài chà wǔ fēn bā diǎn, kuài jìn jiàoshì ba.", exEn: "It's five to eight now; hurry into the classroom." },
      { w: '复习', py: 'fùxí', pos: 'v.', en: 'to review', ex: '每天睡觉前都要复习当天学的生词。', exPy: 'Měitiān shuìjiào qián dōu yào fùxí dàngtiān xué de shēngcí.', exEn: 'Every day before bed, review the new words learned that day.' },
      { w: '外语', py: 'wàiyǔ', pos: 'n.', en: 'foreign language', ex: '学好一门外语需要坚持不懈的努力。', exPy: 'Xué hǎo yī mén wàiyǔ xūyào jiānchí bùxiè de nǔlì.', exEn: 'Mastering a foreign language requires persistent effort.' },
      { w: '当然', py: 'dāngrán', pos: 'adv.', en: 'of course; naturally', ex: '你借我的笔记本当然可以，明天再还给我吧。', exPy: 'Nǐ jiè wǒ de bǐjìběn dāngrán kěyǐ, míngtiān zài huán gěi wǒ ba.', exEn: 'Of course you can borrow my notebook; return it to me tomorrow.' },
      { w: '遇到', py: 'yùdào', pos: 'v.', en: 'to encounter; to run into', ex: '学习上遇到困难时，可以去办公室问老师。', exPy: 'Xuéxí shàng yùdào kùnnan shí, kěyǐ qù bàngōngshì wèn lǎoshī.', exEn: 'When encountering difficulties in study, you can go to the office to ask the teacher.' },
      { w: '办公室', py: 'bàngōngshì', pos: 'n.', en: 'office', ex: '李老师现在在办公室里备课。', exPy: 'Lǐ lǎoshī xiànzài zài bàngōngshì lǐ bèikè.', exEn: 'Teacher Li is preparing lessons in the office right now.' },
      { w: '页', py: 'yè', pos: 'm.', en: 'page', ex: '请大家把书翻到第五十八页。', exPy: 'Qǐng dàjiā bǎ shū fān dào dì-wǔshíbā yè.', exEn: 'Everyone please turn your books to page 58.' },
      { w: '对话', py: 'duìhuà', pos: 'n./v.', en: 'dialogue; conversation', ex: '这段对话的内容很贴近日常生活。', exPy: 'Zhè duàn duìhuà de nèiróng hěn tiējìn rìcháng shēnghuó.', exEn: 'The content of this dialogue is very close to daily life.' },
      { w: '明白', py: 'míngbai', pos: 'v./adj.', en: 'to understand; clear', ex: '老师讲得很清楚，我完全听明白了。', exPy: 'Lǎoshī jiǎng de hěn qīngchu, wǒ wánquán tīng míngbai le.', exEn: 'The teacher explained very clearly; I understood completely.' },
      { w: '讲', py: 'jiǎng', pos: 'v.', en: 'to explain; to speak; to tell', ex: '你能再给我讲一遍这道语法题吗？', exPy: 'Nǐ néng zài gěi wǒ jiǎng yī biàn zhè dào yǔfǎ tí ma?', exEn: 'Can you explain this grammar question to me one more time?' },
      { w: '句子', py: 'jùzi', pos: 'n.', en: 'sentence', ex: '请用“把”字造两个句子。', exPy: "Qǐng yòng 'bǎ' zì zào liǎng gè jùzi.", exEn: "Please make two sentences using the character '把'." },
      { w: '年级', py: 'niánjí', pos: 'n.', en: 'grade / year in school', ex: '他是大学三年级的学生。', exPy: 'Tā shì dàxué sān niánjí de xuésheng.', exEn: 'He is a third-year university student.' },
      { w: '一般', py: 'yībān', pos: 'adv./adj.', en: 'generally; usually; ordinary', ex: '我一般晚上七点开始复习功课。', exPy: 'Wǒ yībān wǎnshang qī diǎn kāishǐ fùxí gōngkè.', exEn: 'I generally start reviewing my lessons at 7 PM.' },
      { w: '努力', py: 'nǔlì', pos: 'adj./v.', en: 'hardworking; to strive', ex: '只要努力学习，就一定能取得好成绩。', exPy: 'Zhǐyào nǔlì xuéxí, jiù yīdìng néng qǔdé hǎo chéngjì.', exEn: 'As long as you study hard, you will definitely achieve good results.' }
    ],
    texts: [
      {
        title: '课文一：借笔记与复习 (Borrowing Notes & Reviewing)',
        context: '吴素允昨天请假没来上数学课，向安娜借笔记复习。',
        lines: [
          { spk: '吴素允', cn: '安娜，昨天我没来上数学课，能把你的笔记本借我看一下吗？', py: "Ānnà, zuótiān wǒ méi lái shàng shùxué kè, néng bǎ nǐ de bǐjìběn jiè wǒ kàn yīxià ma?", en: "Anna, I didn't come to math class yesterday—could you lend me your notebook to take a look?" },
          { spk: '安娜', cn: '当然可以！我把老师写在黑板上的重点都记在上面了，你自己看吧。', py: 'Dāngrán kěyǐ! Wǒ bǎ lǎoshī xiě zài hēibǎn shàng de zhòngdiǎn dōu jì zài shàngmiàn le, nǐ zìjǐ kàn ba.', en: 'Of course! I wrote down all the key points the teacher wrote on the blackboard in it—go ahead and read it.' },
          { spk: '吴素允', cn: '你的笔记写得真清楚！我今晚回去好好复习几遍，明天再把本子和书还给你。', py: "Nǐ de bǐjì xiě de zhēn qīngchu! Wǒ jīnwǎn huíqù hǎohǎo fùxí jǐ biàn, míngtiān zài bǎ běnzi hé shū huán gěi nǐ.", en: "Your notes are written so clearly! I'll go back tonight and review them several times carefully, and return the notebook and book to you tomorrow." },
          { spk: '安娜', cn: '不急，如果遇到不明白的地方，咱们还可以一起去办公室问老师。', py: "Bù jí, rúguǒ yùdào bù míngbai de dìfang, zánmen hái kěyǐ yīqǐ qù bàngōngshì wèn lǎoshī.", en: "No rush; if you run into parts you don't understand, we can also go to the office together to ask the teacher." }
        ],
        questions: [
          { q: '安娜把什么记在了笔记本上？', a: '把老师写在黑板上的重点都记在上面了。' },
          { q: '吴素允什么时候把书和本子还给安娜？', a: '明天复习完以后再还给她。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“把”字句（一）：Subject + 把 + Object + Verb + Result/Direction',
        pattern: 'Subject + (Neg./Modal) + 把 + Definite Object + Verb + Complement',
        explanation: 'Used when an action disposes of, handles, or changes the state/location of a specific object. The verb cannot be bare; it must have a complement (like 完, 清楚, 在…, 给…).',
        examples: [
          { cn: '我把老师讲的重点都记在笔记本上了。', py: 'Wǒ bǎ lǎoshī jiǎng de zhòngdiǎn dōu jì zài bǐjìběn shàng le.', en: 'I wrote all the key points the teacher explained into my notebook.' },
          { cn: '你明天再把书还给我吧。', py: 'Nǐ míngtiān zài bǎ shū huán gěi wǒ ba.', en: 'You can return the book to me tomorrow.' },
          { cn: '请把今天的作业做完。', py: "Qǐng bǎ jīntiān de zuòyè zuò wán.", en: "Please finish doing today's homework." }
        ]
      },
      {
        title: '“在……上 / 中 / 下” (Abstract Scope: In terms of / Under)',
        pattern: '在 + Noun/Verb Phrase + 上 / 中 / 下',
        explanation: "Indicates an abstract domain, aspect, or condition ('in study', 'in daily life', 'under the teacher's help').",
        examples: [
          { cn: '在学习上遇到困难时，要多问老师。', py: 'Zài xuéxí shàng yùdào kùnnan shí, yào duō wèn lǎoshī.', en: 'When encountering difficulties in study, ask the teacher more.' },
          { cn: '在日常生活中，手机给人们带来了很多方便。', py: 'Zài rìcháng shēnghuó zhōng, shǒujī gěi rénmen dàilái le hěn duō fāngbiàn.', en: 'In daily life, mobile phones have brought people much convenience.' },
          { cn: '在大家的帮助下，他的汉语水平提高得很快。', py: "Zài dàjiā de bāngzhù xià, tā de Hànyǔ shuǐpíng tígāo de hěn kuài.", en: "With everyone's help, his Chinese proficiency improved very fast." }
        ]
      }
    ]
  },
  {
    id: 11,
    titleCn: '看来我没办法解决这个问题',
    titlePy: 'Kànlái wǒ méi bànfǎ jiějué zhège wèntí',
    titleEn: "It seems I can't solve this problem",
    theme: 'Office & Problem Solving',
    vocab: [
      { w: '会议', py: 'huìyì', pos: 'n.', en: 'meeting; conference', ex: '下午两点在三楼会议室开会。', exPy: 'Xiàwǔ liǎng diǎn zài sān lóu huìyìshì kāihuì.', exEn: 'There is a meeting at 2 PM in the 3rd-floor conference room.' },
      { w: '经理', py: 'jīnglǐ', pos: 'n.', en: 'manager', ex: '张经理正在和客户谈工作。', exPy: 'Zhāng jīnglǐ zhèngzài hé kèhù tán gōngzuò.', exEn: 'Manager Zhang is talking about work with a client.' },
      { w: '开会', py: 'kāihuì', pos: 'v.', en: 'to have a meeting', ex: '经理正在开会，请您稍等一会儿。', exPy: 'Jīnglǐ zhèngzài kāihuì, qǐng nín shāoděng yīhuìr.', exEn: 'The manager is in a meeting right now; please wait a moment.' },
      { w: '后天', py: 'hòutiān', pos: 'n.', en: 'the day after tomorrow', ex: '今天的会改到后天上午了。', exPy: "Jīntiān de huì gǎi dào hòutiān shàngwǔ le.", exEn: "Today's meeting has been rescheduled to the morning of the day after tomorrow." },
      { w: '地点', py: 'dìdiǎn', pos: 'n.', en: 'location; venue', ex: '请把会议的时间和地点发到工作群里。', exPy: 'Qǐng bǎ huìyì de shíjiān hé dìdiǎn fā dào gōngzuò qún lǐ.', exEn: 'Please send the meeting time and venue to the work group chat.' },
      { w: '发', py: 'fā', pos: 'v.', en: 'to send; to emit', ex: '我把文件发到你的邮箱里了。', exPy: 'Wǒ bǎ wénjiàn fā dào nǐ de yóuxiāng lǐ le.', exEn: 'I sent the document to your email inbox.' },
      { w: '笔记本电脑', py: 'bǐjìběn diànnǎo', pos: 'n.', en: 'laptop computer', ex: '我的笔记本电脑突然打不开了。', exPy: "Wǒ de bǐjìběn diànnǎo tūrán dǎ bù kāi le.", exEn: "My laptop suddenly won't turn on." },
      { w: '或者', py: 'huòzhě', pos: 'conj.', en: 'or (used in statements)', ex: '你可以发邮件，或者直接打电话给我。', exPy: 'Nǐ kěyǐ fā yóujiàn, huòzhě zhíjiē dǎ diànhuà gěi wǒ.', exEn: 'You can send an email, or call me directly.' },
      { w: '声音', py: 'shēngyīn', pos: 'n.', en: 'sound; voice', ex: '电脑没有声音了，不知道怎么回事。', exPy: "Diànnǎo méiyǒu shēngyīn le, bù zhīdào zěnme huí shì.", exEn: "The computer has no sound; I don't know what's going on." },
      { w: '看来', py: 'kànlái', pos: 'conj./v.', en: 'it seems; apparently', ex: '看来我没办法自己解决这个问题了。', exPy: 'Kànlái wǒ méi bànfǎ zìjǐ jiějué zhège wèntí le.', exEn: 'It seems I have no way to solve this problem by myself.' },
      { w: '办法', py: 'bànfǎ', pos: 'n.', en: 'way; method; solution', ex: '别着急，我们一起想办法。', exPy: "Bié zháojí, wǒmen yīqǐ xiǎng bànfǎ.", exEn: "Don't worry; let's think of a solution together." },
      { w: '解决', py: 'jiějué', pos: 'v.', en: 'to solve; to resolve', ex: '这个问题已经顺利解决了。', exPy: 'Zhège wèntí yǐjīng shùnlì jiějué le.', exEn: 'This problem has already been smoothly resolved.' },
      { w: '只能', py: 'zhǐnéng', pos: 'aux.v.', en: 'can only; have no choice but to', ex: '电脑坏了，今天只能用手机办公了。', exPy: 'Diànnǎo huài le, jīntiān zhǐnéng yòng shǒujī bàngōng le.', exEn: 'The computer broke, so today I can only work using my phone.' },
      { w: '别人', py: 'biérén', pos: 'pron.', en: 'other people; others', ex: '遇到困难时，向别人请教很正常。', exPy: 'Yùdào kùnnan shí, xiàng biérén qǐngjiào hěn zhèngcháng.', exEn: 'When facing difficulties, asking others for advice is very normal.' },
      { w: '请假', py: 'qǐngjià', pos: 'v.', en: 'to ask for leave', ex: '哈达生病了，今天向经理请了半天假。', exPy: "Hādá shēngbìng le, jīntiān xiàng jīnglǐ qǐng le bàntiān jià.", exEn: "Hada got sick and asked the manager for half a day's leave today." },
      { w: '同事', py: 'tóngshì', pos: 'n.', en: 'colleague; coworker', ex: '公司里的同事们都很热情，经常互相帮助。', exPy: 'Gōngsī lǐ de tóngshìmen dōu hěn rèqíng, jīngcháng hùxiāng bāngzhù.', exEn: 'The colleagues in the company are all very warm and often help each other.' },
      { w: '休假', py: 'xiūjià', pos: 'v.', en: 'to take a vacation / holiday', ex: '下个月我打算休假一周去旅游。', exPy: "Xià gè yuè wǒ dǎsuàn xiūjià yī zhōu qù lǚyóu.", exEn: "Next month I plan to take a week's vacation to travel." },
      { w: '邮箱', py: 'yóuxiāng', pos: 'n.', en: 'email box; mailbox', ex: '请把你的邮箱地址发给我。', exPy: 'Qǐng bǎ nǐ de yóuxiāng dìzhǐ fā gěi wǒ.', exEn: 'Please send me your email address.' },
      { w: '愿意', py: 'yuànyi', pos: 'aux.v.', en: 'to be willing to', ex: '他非常愿意帮助新来的同事。', exPy: 'Tā fēicháng yuànyi bāngzhù xīnlái de tóngshì.', exEn: 'He is very willing to help newly arrived colleagues.' },
      { w: '城市', py: 'chéngshì', pos: 'n.', en: 'city', ex: '对我来说，这是一座充满机会的城市。', exPy: 'Duì wǒ láishuō, zhè shì yī zuò chōngmǎn jīhuì de chéngshì.', exEn: 'For me, this is a city full of opportunities.' },
      { w: '离开', py: 'líkāi', pos: 'v.', en: 'to leave; to depart from', ex: '他去年离开家乡，来到上海工作。', exPy: 'Tā qùnián líkāi jiāxiāng, láidào Shànghǎi gōngzuò.', exEn: 'He left his hometown last year and came to Shanghai to work.' },
      { w: '机会', py: 'jīhuì', pos: 'n.', en: 'opportunity; chance', ex: '这次实习是一个很好的学习机会。', exPy: 'Zhè cì shíxí shì yī gè hěn hǎo de xuéxí jīhuì.', exEn: 'This internship is a great learning opportunity.' },
      { w: '生活', py: 'shēnghuó', pos: 'n./v.', en: 'life; to live', ex: '大城市的生活节奏比较快。', exPy: 'Dà chéngshì de shēnghuó jiézòu bǐjiào kuài.', exEn: 'The pace of life in big cities is relatively fast.' }
    ],
    texts: [
      {
        title: '课文一：办公室里的电脑问题 (Computer Trouble at the Office)',
        context: '林秀炫在公司准备开会资料时，笔记本电脑出了问题。',
        lines: [
          { spk: '林秀炫', cn: '哎呀，后天就要开会了，我的笔记本电脑突然没有声音了！试了好几次都不行，看来我没办法解决这个问题。', py: "Āiyā, hòutiān jiù yào kāihuì le, wǒ de bǐjìběn diànnǎo tūrán méiyǒu shēngyīn le! Shì le hǎo jǐ cì dōu bù xíng, kànlái wǒ méi bànfǎ jiějué zhège wèntí.", en: "Oh no, the meeting is the day after tomorrow and my laptop suddenly has no sound! I tried several times and none worked—it seems I can't solve this problem." },
          { spk: '同事陈氏雪梅', cn: '别着急，我帮你看看。是不是耳机没拔出来，或者声音被关掉了？', py: "Bié zháojí, wǒ bāng nǐ kànkan. Shì bù shì ěrjī méi bá chūlái, huòzhě shēngyīn bèi guāndiào le?", en: "Don't worry, let me take a look for you. Are the earphones not unplugged, or was the sound muted?" },
          { spk: '林秀炫', cn: '我检查过了，还是不行。负责技术的李同事今天休假了，我只能先借别人的电脑用一下了。', py: "Wǒ jiǎnchá guò le, háishi bù xíng. Fùzé jìshù de Lǐ tóngshì jīntiān xiūjià le, wǒ zhǐnéng xiān jiè biérén de diànnǎo yòng yīxià le.", en: "I checked, and it still doesn't work. Colleague Li who handles IT is on vacation today, so I can only borrow someone else's computer to use for now." },
          { spk: '同事陈氏雪梅', cn: '对我来说，用哪台电脑都一样，我的笔记本电脑借给你吧，你把资料发到我邮箱就行！', py: "Duì wǒ láishuō, yòng nǎ tái diànnǎo dōu yīyàng, wǒ de bǐjìběn diànnǎo jiè gěi nǐ ba, nǐ bǎ zīliào fā dào wǒ yóuxiāng jiù xíng!", en: "For me, using any computer is the same—borrow my laptop, just send the materials to my email!" }
        ],
        questions: [
          { q: '林秀炫的笔记本电脑出了什么问题？', a: '突然没有声音了，而且她自己没办法解决。' },
          { q: '同事陈氏雪梅是怎么帮她的？', a: '陈氏雪梅把自己的笔记本电脑借给林秀炫用。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“还是” vs “或者” (Or: Interrogative vs Declarative)',
        pattern: 'A + 还是 + B (Questions) vs. A + 或者 + B (Statements)',
        explanation: "Both mean 'or', but 还是 is used in alternative questions (and embedded questions after 知道/问), whereas 或者 is used in declarative statements.",
        examples: [
          { cn: '后天的会议在三楼还是四楼开？（疑问）', py: 'Hòutiān de huìyì zài sān lóu háishi sì lóu kāi?', en: "Is the day-after-tomorrow's meeting held on the 3rd floor or 4th floor?" },
          { cn: '你可以发邮件，或者直接打电话。（陈述）', py: 'Nǐ kěyǐ fā yóujiàn, huòzhě zhíjiē dǎ diànhuà.', en: 'You can send an email, or make a phone call directly.' }
        ]
      },
      {
        title: '“看来” (It seems / Apparently)',
        pattern: '看来 + Clause (Conclusion/Inference)',
        explanation: 'Used to introduce a judgment or conclusion drawn from observed facts or circumstances.',
        examples: [
          { cn: '看来我没办法解决这个问题了。', py: 'Kànlái wǒ méi bànfǎ jiějué zhège wèntí le.', en: 'It seems I have no way to solve this problem.' },
          { cn: '天空乌云密布，看来马上要下大雨了。', py: "Tiānkōng wūyún mìbù, kànlái mǎshàng yào xià dàyǔ le.", en: "The sky is covered with dark clouds; apparently it's going to rain heavily soon." }
        ]
      },
      {
        title: '“对……来说” (For... / From ...\'s perspective)',
        pattern: '对 + Person/Entity + 来说，Clause',
        explanation: 'Indicates the perspective or standpoint from which a statement is evaluated.',
        examples: [
          { cn: '对我来说，在大城市生活既有挑战也有机会。', py: 'Duì wǒ láishuō, zài dà chéngshì shēnghuó jì yǒu tiǎozhàn yě yǒu jīhuì.', en: 'For me, living in a big city has both challenges and opportunities.' },
          { cn: '对外国人来说，汉字刚开始有点儿难。', py: 'Duì wàiguórén láishuō, Hànzì gāng kāishǐ yǒudiǎnr nán.', en: 'For foreigners, Chinese characters are a bit difficult at first.' }
        ]
      }
    ]
  },
  {
    id: 12,
    titleCn: '这个季节天气变化很快',
    titlePy: 'Zhège jìjié tiānqì biànhuà hěn kuài',
    titleEn: 'The weather changes rapidly in this season',
    theme: 'Seasons & Climate',
    vocab: [
      { w: '街', py: 'jiē', pos: 'n.', en: 'street', ex: '春天来了，大街两边开满了鲜花。', exPy: 'Chūntiān lái le, dàjiē liǎngbiān kāi mǎn le xiānhuā.', exEn: 'Spring has arrived, and both sides of the main street are full of blooming flowers.' },
      { w: '开花', py: 'kāihuā', pos: 'v.', en: 'to bloom; to blossom', ex: '每年三月，公园里的樱花就开花了。', exPy: 'Měinián sānyuè, gōngyuán lǐ de yīnghuā jiù kāihuā le.', exEn: 'Every March, the cherry blossoms in the park bloom.' },
      { w: '公园', py: 'gōngyuán', pos: 'n.', en: 'park', ex: '周末很多家庭喜欢去公园散步。', exPy: 'Zhōumò hěn duō jiātíng xǐhuan qù gōngyuán sànbù.', exEn: 'On weekends many families like to take a walk in the park.' },
      { w: '船', py: 'chuán', pos: 'n.', en: 'boat; ship', ex: '湖面上划过来几条小船。', exPy: 'Húmiàn shàng huá guòlái jǐ tiáo xiǎochuán.', exEn: 'Several small boats rowed across the lake.' },
      { w: '工作日', py: 'gōngzuòrì', pos: 'n.', en: 'workday; weekday', ex: '工作日大家都很忙，周末才有空聚会。', exPy: 'Gōngzuòrì dàjiā dōu hěn máng, zhōumò cái yǒukòng jùhuì.', exEn: 'Everyone is busy on weekdays; only on weekends do we have free time to gather.' },
      { w: '地方', py: 'dìfang', pos: 'n.', en: 'place; region', ex: '你去过中国的哪些地方？', exPy: 'Nǐ qùguo Zhōngguó de nǎxiē dìfang?', exEn: 'Which places in China have you been to?' },
      { w: '季节', py: 'jìjié', pos: 'n.', en: 'season', ex: '一年有春、夏、秋、冬四个季节。', exPy: 'Yī nián yǒu chūn, xià, qiū, dōng sì gè jìjié.', exEn: 'There are four seasons in a year: spring, summer, autumn, and winter.' },
      { w: '变化', py: 'biànhuà', pos: 'v./n.', en: 'to change; change', ex: '这个季节天气变化很快，早晚温差大。', exPy: 'Zhège jìjié tiānqì biànhuà hěn kuài, zǎowǎn wēnchā dà.', exEn: 'The weather changes quickly in this season, with a big temperature difference between morning and night.' },
      { w: '春天', py: 'chūntiān', pos: 'n.', en: 'spring', ex: '春天天气暖和，小草绿了，花也开了。', exPy: 'Chūntiān tiānqì nuǎnhuo, xiǎocǎo lǜ le, huā yě kāi le.', exEn: 'In spring the weather is warm, the grass turns green, and flowers bloom.' },
      { w: '夏天', py: 'xiàtiān', pos: 'n.', en: 'summer', ex: '夏天虽然热，但是可以游泳、吃冰西瓜。', exPy: 'Xiàtiān suīrán rè, dànshì kěyǐ yóuyǒng, chī bīng xīguā.', exEn: 'Although summer is hot, you can swim and eat iced watermelon.' },
      { w: '秋天', py: 'qiūtiān', pos: 'n.', en: 'autumn; fall', ex: '秋天不冷也不热，是旅游最好的季节。', exPy: "Qiūtiān bù lěng yě bù rè, shì lǚyóu zuìhǎo de jìjié.", exEn: "Autumn is neither cold nor hot; it's the best season for traveling." },
      { w: '冬天', py: 'dōngtiān', pos: 'n.', en: 'winter', ex: '北方冬天经常下雪，孩子们喜欢堆雪人。', exPy: 'Běifāng dōngtiān jīngcháng xià xuě, háizimen xǐhuan duī xuěrén.', exEn: 'In the north it often snows in winter, and children love making snowmen.' },
      { w: '刮风', py: 'guā fēng', pos: 'v.', en: 'to be windy; wind blows', ex: '春天有时候会刮风，出门要戴好帽子。', exPy: "Chūntiān yǒushíhou huì guā fēng, chūmén yào dài hǎo màozi.", exEn: "In spring it's sometimes windy; wear a hat when going out." },
      { w: '下雪', py: 'xià xuě', pos: 'v.', en: 'to snow', ex: '昨天夜里下雪了，外面一片白。', exPy: 'Zuótiān yèlǐ xià xuě le, wàimiàn yīpiàn bái.', exEn: 'It snowed last night; outside is a blanket of white.' },
      { w: '雨伞', py: 'yǔsǎn', pos: 'n.', en: 'umbrella', ex: '书包里放一把雨伞，刮风下雨都不怕。', exPy: "Shūbāo lǐ fàng yī bǎ yǔsǎn, guā fēng xià yǔ dōu bù pà.", exEn: "Keep an umbrella in your bag so you don't worry about wind or rain." },
      { w: '雨衣', py: 'yǔyī', pos: 'n.', en: 'raincoat', ex: '骑自行车的时候穿雨衣比打雨伞更安全。', exPy: 'Qí zìxíngchē de shíhou chuān yǔyī bǐ dǎ yǔsǎn gèng ānquán.', exEn: 'When riding a bicycle, wearing a raincoat is safer than holding an umbrella.' },
      { w: '气候', py: 'qìhòu', pos: 'n.', en: 'climate', ex: '南方和北方的气候有很大的不同。', exPy: 'Nánfāng hé běifāng de qìhòu yǒu hěn dà de bùtóng.', exEn: 'The climates of southern and northern China have big differences.' },
      { w: '温度', py: 'wēndù', pos: 'n.', en: 'temperature', ex: '今天白天最高温度二十二度。', exPy: "Jīntiān báitiān zuìgāo wēndù èrshí'èr dù.", exEn: "Today's daytime high temperature is 22 degrees." }
    ],
    texts: [
      {
        title: '课文一：多变的春季天气 (Changeable Spring Weather)',
        context: '周末安娜和琳娜在公园划船，聊起当地的气候。',
        lines: [
          { spk: '琳娜', cn: '春天的公园真美啊！街上的花都开了，湖里还有这么多小船。', py: 'Chūntiān de gōngyuán zhēn měi a! Jiē shàng de huā dōu kāi le, hú lǐ hái yǒu zhème duō xiǎochuán.', en: 'The park in spring is so beautiful! The flowers on the streets have all bloomed, and there are so many small boats on the lake.' },
          { spk: '安娜', cn: '是啊，不过这个季节天气变化很快，上午还出太阳，下午就可能刮风下雨。', py: 'Shì a, bùguò zhège jìjié tiānqì biànhuà hěn kuài, shàngwǔ hái chū tàiyáng, xiàwǔ jiù kěnéng guā fēng xià yǔ.', en: 'Yes, though the weather changes very quickly in this season—sunny in the morning, and by afternoon it might get windy and rainy.' },
          { spk: '琳娜', cn: '幸好我听你的话，包里带了一把雨伞！要是骑车出门的话，穿雨衣就更方便了。', py: 'Xìnghǎo wǒ tīng nǐ de huà, bāo lǐ dài le yī bǎ yǔsǎn! Yàoshi qíchē chūmén de huà, chuān yǔyī jiù gèng fāngbiàn le.', en: 'Good thing I listened to you and brought an umbrella in my bag! If going out by bike, wearing a raincoat is even more convenient.' },
          { spk: '安娜', cn: '对，等到了秋天，气候就稳定多了，温度不冷也不热，那时候咱们再去爬山！', py: "Duì, děng dào le qiūtiān, qìhòu jiù wěndìng duō le, wēndù bù lěng yě bù rè, nà shíhou zánmen zài qù pá shān!", en: "Right, once autumn arrives, the climate is much more stable—neither cold nor hot—let's go mountain climbing again then!" }
        ],
        questions: [
          { q: '为什么安娜说这个季节天气变化很快？', a: '因为上午还出太阳，下午就可能刮风下雨。' },
          { q: '他们打算哪个季节再去爬山？为什么？', a: '秋天，因为秋天气候稳定，温度不冷也不热。' }
        ]
      }
    ],
    grammar: [
      {
        title: '范围副词“就” (Scope Adverb: Just / Only)',
        pattern: 'Subject + 就 + Verb/Number/Noun',
        explanation: "Stressed before a verb or quantity to emphasize that the scope is small or limited ('only', 'just').",
        examples: [
          { cn: '我包里就带了一把雨伞，没带雨衣。', py: 'Wǒ bāo lǐ jiù dài le yī bǎ yǔsǎn, méi dài yǔyī.', en: 'I only brought an umbrella in my bag, not a raincoat.' },
          { cn: '今天气温很低，就两度。', py: "Jīntiān qìwēn hěn dī, jiù liǎng dù.", en: "Today's temperature is very low, just 2 degrees." }
        ]
      },
      {
        title: '“……的话，就……” (If... then...)',
        pattern: '(如果/要是) + Condition + 的话，(Subject) + 就 + Result',
        explanation: "A very natural spoken way to express a conditional clause ('if..., then...').",
        examples: [
          { cn: '要是骑车出门的话，穿雨衣就更方便了。', py: 'Yàoshi qíchē chūmén de huà, chuān yǔyī jiù gèng fāngbiàn le.', en: 'If going out by bike, wearing a raincoat is even more convenient.' },
          { cn: '明天下雪的话，我们就在家吃火锅。', py: "Míngtiān xià xuě de huà, wǒmen jiù zài jiā chī huǒguō.", en: "If it snows tomorrow, we'll eat hotpot at home." }
        ]
      },
      {
        title: '存现句（二）：动态出现或消失 (Existential Sentences: Appearance / Disappearance)',
        pattern: 'Location + Verb + Directional/Result Complement + Noun',
        explanation: 'Describes someone or something appearing at or disappearing from a location.',
        examples: [
          { cn: '湖面上划过来几条小船。', py: 'Húmiàn shàng huá guòlái jǐ tiáo xiǎochuán.', en: 'Several small boats rowed over across the lake.' },
          { cn: '前面走过来一位年轻的老师。', py: 'Qiánmiàn zǒu guòlái yī wèi niánqīng de lǎoshī.', en: 'A young teacher walked over from ahead.' }
        ]
      }
    ]
  },
  {
    id: 13,
    titleCn: '我的新邻居来自英国',
    titlePy: 'Wǒ de xīn línjū láizì Yīngguó',
    titleEn: 'My new neighbors come from the UK',
    theme: 'Neighbors & Cultural Exchange',
    vocab: [
      { w: '邻居', py: 'línjū', pos: 'n.', en: 'neighbor', ex: '我的新邻居来自英国，非常友好。', exPy: 'Wǒ de xīn línjū láizì Yīngguó, fēicháng yǒuhǎo.', exEn: 'My new neighbor comes from the UK and is very friendly.' },
      { w: '英国', py: 'Yīngguó', pos: 'n.', en: 'United Kingdom; Britain', ex: '他在英国留学了三年。', exPy: 'Tā zài Yīngguó liúxué le sān nián.', exEn: 'He studied abroad in the UK for three years.' },
      { w: '来自', py: 'láizì', pos: 'v.', en: 'to come from; to originate from', ex: '班里的同学来自世界各地。', exPy: 'Bān lǐ de tóngxué láizì shìjiè gèdì.', exEn: 'The classmates in the class come from all over the world.' },
      { w: '搬来', py: 'bānlái', pos: 'v.', en: 'to move here', ex: '他们一家人是上个星期刚搬来的。', exPy: 'Tāmen yījiārén shì shàng gè xīngqī gāng bānlái de.', exEn: 'Their whole family just moved here last week.' },
      { w: '礼物', py: 'lǐwù', pos: 'n.', en: 'gift; present', ex: '邻居给我们送了一盒英国红茶作为礼物。', exPy: 'Línjū gěi wǒmen sòng le yī hé Yīngguó hóngchá zuòwéi lǐwù.', exEn: 'Our neighbor gave us a box of British black tea as a gift.' },
      { w: '一边', py: 'yībiān', pos: 'adv.', en: 'at the same time; while', ex: '我们一边喝茶，一边聊天，开心极了。', exPy: 'Wǒmen yībiān hē chá, yībiān liáotiān, kāixīn jí le.', exEn: 'We chatted while drinking tea and were extremely happy.' },
      { w: '聊天', py: 'liáotiān', pos: 'v.', en: 'to chat', ex: '晚饭后家人喜欢坐在一起聊天。', exPy: 'Wǎnfàn hòu jiārén xǐhuan zuò zài yīqǐ liáotiān.', exEn: 'After dinner, family members like to sit together and chat.' },
      { w: '文化', py: 'wénhuà', pos: 'n.', en: 'culture', ex: '他对中国的茶文化很感兴趣。', exPy: 'Tā duì Zhōngguó de chá wénhuà hěn gǎn xìngqù.', exEn: 'He is very interested in Chinese tea culture.' },
      { w: '友好', py: 'yǒuhǎo', pos: 'adj.', en: 'friendly', ex: '远亲不如近邻，邻里之间要友好相处。', exPy: 'Yuǎnqīn bùrú jìnlín, línlǐ zhījiān yào yǒuhǎo xiāngchǔ.', exEn: 'A close neighbor is better than a distant relative; neighbors should get along friendly.' },
      { w: '认识', py: 'rènshi', pos: 'v.', en: 'to know; to get acquainted with', ex: '很高兴认识你，以后请多关照！', exPy: 'Hěn gāoxìng rènshi nǐ, yǐhòu qǐng duō guānzhào!', exEn: 'Nice to meet you; please look out for each other in the future!' }
    ],
    texts: [
      {
        title: '课文一：新搬来的英国邻居 (New Neighbors from the UK)',
        context: '吴素允家对面搬来了新邻居，双方互相认识并赠送礼物。',
        lines: [
          { spk: '吴素允', cn: '妈，咱们对门的新邻居是昨天刚搬来的，他们一家来自英国！', py: 'Mā, zánmen duìmén de xīn línjū shì zuótiān gāng bānlái de, tāmen yījiā láizì Yīngguó!', en: 'Mom, our new neighbors across the hall just moved in yesterday—their family comes from the UK!' },
          { spk: '邻居秋妆', cn: '你们好！我叫秋妆，刚搬到这里，这是一点儿英国红茶，送给你们做礼物。', py: 'Nǐmen hǎo! Wǒ jiào Qiūzhuāng, gāng bān dào zhèlǐ, zhè shì yīdiǎnr Yīngguó hóngchá, sòng gěi nǐmen zuò lǐwù.', en: 'Hello! My name is Qiuzhuang, I just moved here; this is some British black tea for you as a gift.' },
          { spk: '吴素允', cn: '太客气了，快请进！我们一边喝茶，一边聊聊小区周围的生活吧！', py: "Tài kèqi le, kuài qǐng jìn! Wǒmen yībiān hē chá, yībiān liáoliao xiǎoqū zhōuwéi de shēnghuó ba!", en: "You're too polite, please come in! Let's drink tea while chatting about life around the neighborhood!" }
        ],
        questions: [
          { q: '新邻居秋妆来自哪里？送了什么礼物？', a: '来自英国，送了一点儿英国红茶。' },
          { q: '吴素允邀请秋妆做什么？', a: '请他进屋一边喝茶，一边聊小区周围的生活。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“一边……，一边……” (Simultaneous Actions: While doing A, doing B)',
        pattern: 'Subject + 一边 + Verb1 + (Obj1), 一边 + Verb2 + (Obj2)',
        explanation: 'Indicates two actions occurring simultaneously performed by the same subject. In spoken Chinese, 一 can sometimes be omitted (边…边…).',
        examples: [
          { cn: '我们一边喝茶，一边聊天。', py: 'Wǒmen yībiān hē chá, yībiān liáotiān.', en: 'We chatted while drinking tea.' },
          { cn: '他喜欢一边听音乐一边做作业。', py: 'Tā xǐhuan yībiān tīng yīnyuè yībiān zuò zuòyè.', en: 'He likes listening to music while doing homework.' }
        ]
      },
      {
        title: '趋向补语引申用法（二）：“出来” (Extended Directional Complement: 出来)',
        pattern: 'Verb + 出来',
        explanation: "Used after verbs of perception or creation (如 看, 听, 认, 想, 写) to indicate recognition, discovery, or bringing something into existence ('to figure out', 'to recognize').",
        examples: [
          { cn: '我听出来了，这是我老同学的声音！', py: "Wǒ tīng chūlái le, zhè shì wǒ lǎo tóngxué de shēngyīn!", en: "I recognized it—this is my old classmate's voice!" },
          { cn: '这道数学题的办法他终于想出来了。', py: 'Zhè dào shùxué tí de bànfǎ tā zhōngyú xiǎng chūlái le.', en: 'He finally figured out the solution to this math problem.' }
        ]
      }
    ]
  },
  {
    id: 14,
    titleCn: '这本书被别人借走了',
    titlePy: 'Zhè běn shū bèi biérén jiè zǒu le',
    titleEn: 'This book is checked out',
    theme: 'Library & Reading',
    vocab: [
      { w: '借', py: 'jiè', pos: 'v.', en: 'to borrow; to lend', ex: '我从图书馆借了两本中文小说。', exPy: 'Wǒ cóng túshūguǎn jiè le liǎng běn Zhōngwén xiǎoshuō.', exEn: 'I borrowed two Chinese novels from the library.' },
      { w: '图书馆', py: 'túshūguǎn', pos: 'n.', en: 'library', ex: '周末我喜欢去图书馆看书学习。', exPy: 'Zhōumò wǒ xǐhuan qù túshūguǎn kàn shū xuéxí.', exEn: 'On weekends I like to go to the library to read and study.' },
      { w: '杂志', py: 'zázhì', pos: 'n.', en: 'magazine', ex: '阅览室里有很多最新的体育杂志。', exPy: 'Yuèlǎnshì lǐ yǒu hěn duō zuìxīn de tǐyù zázhì.', exEn: 'There are many latest sports magazines in the reading room.' },
      { w: '字典', py: 'zìdiǎn', pos: 'n.', en: 'dictionary', ex: '遇到不认识的汉字可以查字典。', exPy: 'Yùdào bù rènshi de Hànzì kěyǐ chá zìdiǎn.', exEn: 'When encountering unfamiliar Chinese characters, you can look them up in a dictionary.' },
      { w: '然后', py: 'ránhòu', pos: 'conj.', en: 'then; after that', ex: '先在电脑上查书号，然后再去书架找。', exPy: 'Xiān zài diànnǎo shàng chá shūhào, ránhòu zài qù shūjià zhǎo.', exEn: 'First look up the call number on the computer, and then go to the bookshelf to find it.' },
      { w: '被', py: 'bèi', pos: 'prep.', en: 'by (passive voice marker)', ex: '那本历史书已经被别人借走了。', exPy: 'Nà běn lìshǐ shū yǐjīng bèi biérén jiè zǒu le.', exEn: 'That history book has already been checked out by someone else.' },
      { w: '借走', py: 'jièzǒu', pos: 'v.', en: 'to borrow away / check out', ex: '你要找的杂志刚刚被同学借走了。', exPy: "Nǐ yào zhǎo de zázhì gānggāng bèi tóngxué jièzǒu le.", exEn: "The magazine you're looking for was just checked out by a classmate." },
      { w: '归还', py: 'guīhuán', pos: 'v.', en: 'to return (borrowed items)', ex: '借书时间是一个月，到期请按时归还。', exPy: 'Jiè shū shíjiān shì yī gè yuè, dàoqī qǐng ànshí guīhuán.', exEn: 'The borrowing period is one month; please return on time when due.' },
      { w: '查', py: 'chá', pos: 'v.', en: 'to look up; to check; to search', ex: '我帮你查一下这本书什么时候还回来。', exPy: 'Wǒ bāng nǐ chá yīxià zhè běn shū shénme shíhou huán huílái.', exEn: 'Let me check for you when this book will be returned.' }
    ],
    texts: [
      {
        title: '课文一：在图书馆借书 (Borrowing Books at the Library)',
        context: '斑克去学校图书馆借历史书，发现已经被借走了。',
        lines: [
          { spk: '斑克', cn: '老师您好，请问《中国历史故事》这本书放在哪儿？我找了半天没找到。', py: "Lǎoshī nín hǎo, qǐngwèn 'Zhōngguó Lìshǐ Gùshi' zhè běn shū fàng zài nǎr? Wǒ zhǎo le bàntiān méi zhǎodào.", en: "Hello teacher, may I ask where the book 'Stories of Chinese History' is kept? I looked for a long time and couldn't find it." },
          { spk: '图书管理员', cn: '我帮你查一下……哎呀，真不巧，这本书昨天刚被别人借走了！', py: 'Wǒ bāng nǐ chá yīxià... Āiyā, zhēn bùqiǎo, zhè běn shū zuótiān gāng bèi biérén jiè zǒu le!', en: 'Let me check for you... Oh, what bad luck, this book was just checked out by someone else yesterday!' },
          { spk: '斑克', cn: '那它什么时候能还回来？有什么办法先预约吗？', py: 'Nà tā shénme shíhou néng huán huílái? Yǒu shénme bànfǎ xiān yùyuē ma?', en: 'Then when can it be returned? Is there a way to reserve it first?' },
          { spk: '图书管理员', cn: '你先刷一下校园卡，然后在电脑上登记预约，书一还回来系统就会发邮件通知你。', py: 'Nǐ xiān shuā yīxià xiàoyuánkǎ, ránhòu zài diànnǎo shàng dēngjì yùyuē, shū yī huán huílái xìtǒng jiù huì fā yóujiàn tōngzhī nǐ.', en: 'First swipe your campus card, then register a reservation on the computer; as soon as the book is returned, the system will email you.' }
        ],
        questions: [
          { q: '斑克为什么没找到那本历史书？', a: '因为那本书昨天刚被别人借走了。' },
          { q: '图书管理员告诉他怎么预约？', a: '先刷校园卡，然后在电脑上登记预约。' }
        ]
      }
    ],
    grammar: [
      {
        title: '被动句：“被”字句 (Passive Sentences with 被)',
        pattern: 'Patient (Receiver) + 被 + (Agent) + Verb + Complement/了',
        explanation: 'Expresses that the subject undergoes an action performed by an agent (which can be omitted if unknown or unimportant). Like 把-sentences, the verb needs a complement.',
        examples: [
          { cn: '这本书被别人借走了。', py: 'Zhè běn shū bèi biérén jiè zǒu le.', en: 'This book was checked out by someone else.' },
          { cn: '桌上的蛋糕被弟弟吃完了。', py: 'Zhuō shàng de dàngāo bèi dìdi chī wán le.', en: 'The cake on the table was finished by my younger brother.' },
          { cn: '我的雨伞被人拿错了。', py: 'Wǒ de yǔsǎn bèi rén ná cuò le.', en: 'My umbrella was taken by mistake by someone.' }
        ]
      },
      {
        title: '“先……，再 / 然后……” (Sequence of Actions: First..., then...)',
        pattern: '先 + Action 1, 再 / 然后 + Action 2',
        explanation: 'Indicates chronological order of two actions. 再 is often used for planned/future actions, while 然后 works for both past and future.',
        examples: [
          { cn: '你先刷校园卡，然后在电脑上登记预约。', py: 'Nǐ xiān shuā xiàoyuánkǎ, ránhòu zài diànnǎo shàng dēngjì yùyuē.', en: 'First swipe your campus card, then register a reservation on the computer.' },
          { cn: '我们先去图书馆还书，再去食堂吃午饭。', py: "Wǒmen xiān qù túshūguǎn huán shū, zài qù shítáng chī wǔfàn.", en: "Let's first go to the library to return books, and then go to the cafeteria for lunch." }
        ]
      },
      {
        title: '“× 什么（啊）” (Rhetorical Refutation: What ...? / Why ...?)',
        pattern: 'Verb/Adj. + 什么（啊）！',
        explanation: "Used in colloquial speech to express disagreement, dismissal, or surprise ('What do you mean...?').",
        examples: [
          { cn: '还早呢，急什么啊！', py: "Hái zǎo ne, jí shénme a!", en: "It's still early—what's the rush!" },
          { cn: '这题这么简单，难什么呀！', py: "Zhè tí zhème jiǎndān, nán shénme ya!", en: "This question is so simple—what's difficult about it!" }
        ]
      }
    ]
  },
  {
    id: 15,
    titleCn: '我是半个南京人',
    titlePy: 'Wǒ shì bàn gè Nánjīngrén',
    titleEn: 'I am basically half a Nanjing local',
    theme: 'Local Culture & City Life',
    vocab: [
      { w: '南京', py: 'Nánjīng', pos: 'n.', en: 'Nanjing (city in Jiangsu)', ex: '我在南京生活了五年，算是半个南京人了。', exPy: "Wǒ zài Nánjīng shēnghuó le wǔ nián, suànshì bàn gè Nánjīngrén le.", exEn: "I've lived in Nanjing for five years and am basically half a Nanjing local." },
      { w: '了解', py: 'liǎojiě', pos: 'v.', en: 'to understand; to know well', ex: '他对南京的历史和美食非常了解。', exPy: "Tā duì Nánjīng de lìshǐ hé měishí fēicháng liǎojiě.", exEn: "He knows Nanjing's history and cuisine very well." },
      { w: '根据', py: 'gēnjù', pos: 'prep./n.', en: 'according to; based on', ex: '根据天气预报，明天南京会放晴。', exPy: 'Gēnjù tiānqì yùbào, míngtiān Nánjīng huì fàngqíng.', exEn: 'According to the weather forecast, Nanjing will clear up tomorrow.' },
      { w: '小吃', py: 'xiǎochī', pos: 'n.', en: 'local snacks; street food', ex: '夫子庙有很多有名的南京小吃。', exPy: 'Fūzǐmiào yǒu hěn duō yǒumíng de Nánjīng xiǎochī.', exEn: 'Confucius Temple has many famous Nanjing local snacks.' },
      { w: '风景', py: 'fēngjǐng', pos: 'n.', en: 'scenery; landscape', ex: '秋天的紫金山风景美极了。', exPy: 'Qiūtiān de Zǐjīnshān fēngjǐng měi jí le.', exEn: 'The scenery of Purple Mountain in autumn is gorgeous.' },
      { w: '差不多', py: 'chàbuduō', pos: 'adv./adj.', en: 'almost; nearly', ex: '南京的著名景点我差不多都去过了。', exPy: "Nánjīng de zhùmíng jǐngdiǎn wǒ chàbuduō dōu qùguo le.", exEn: "I have been to almost all of Nanjing's famous scenic spots." },
      { w: '熟悉', py: 'shúxi', pos: 'v./adj.', en: 'to be familiar with; familiar', ex: '她对这里的每一条街道都很熟悉。', exPy: 'Tā duì zhèlǐ de měi yī tiáo jiēdào dōu hěn shúxi.', exEn: 'She is very familiar with every street here.' },
      { w: '热情', py: 'rèqíng', pos: 'adj.', en: 'warmhearted; hospitable', ex: '南京人非常热情好客。', exPy: 'Nánjīngrén fēicháng rèqíng hàokè.', exEn: 'Nanjing people are very warm and hospitable.' }
    ],
    texts: [
      {
        title: '课文一：我眼中的南京 (Nanjing in My Eyes)',
        context: '伊玛德向朋友介绍自己在南京生活多年的感受。',
        lines: [
          { spk: '琳娜', cn: '伊玛德，你对南京怎么这么熟悉啊？连老街里的小吃店都知道！', py: 'Yīmǎdé, nǐ duì Nánjīng zěnme zhème shúxi a? Lián lǎojiē lǐ de xiǎochīdiàn dōu zhīdào!', en: 'Imad, how are you so familiar with Nanjing? You even know the snack shops in the old alleys!' },
          { spk: '伊玛德', cn: '哈哈，我在南京上大学、工作，前后住了快六年了，在我看来，我已经算半个南京人了！', py: "Hāhā, wǒ zài Nánjīng shàng dàxué, gōngzuò, qiánhòu zhù le kuài liù nián le, zài wǒ kànlái, wǒ yǐjīng suàn bàn gè Nánjīngrén le!", en: "Haha, I went to university and worked in Nanjing—I've lived here for nearly six years in total; in my view, I already count as half a Nanjing local!" },
          { spk: '琳娜', cn: '那太好了！根据你的经验，今天下午咱们先去夫子庙还是先去中山陵？', py: "Nà tài hǎo le! Gēnjù nǐ de jīngyàn, jīntiān xiàwǔ zánmen xiān qù Fūzǐmiào háishi xiān qù Zhōngshānlíng?", en: "That's awesome! Based on your experience, should we go to Confucius Temple or Sun Yat-sen Mausoleum first this afternoon?" },
          { spk: '伊玛德', cn: '下午先去中山陵看风景，一会儿天黑了再去夫子庙看花灯、尝小吃，这样安排最合适！', py: 'Xiàwǔ xiān qù Zhōngshānlíng kàn fēngjǐng, yīhuìr tiān hēi le zài qù Fūzǐmiào kàn huādēng, cháng xiǎochī, zhèyàng ānpái zuì héshì!', en: "In the afternoon let's first go to Sun Yat-sen Mausoleum for scenery, and later when it gets dark go to Confucius Temple to see lanterns and taste snacks—this arrangement is best!" }
        ],
        questions: [
          { q: '为什么伊玛德说自己是“半个南京人”？', a: '因为他在南京上大学和工作，前后住了快六年，对南京非常熟悉。' },
          { q: '他们下午和晚上的旅游安排是什么？', a: '下午先去中山陵看风景，天黑后再去夫子庙看花灯、尝小吃。' }
        ]
      }
    ],
    grammar: [
      {
        title: '介词“根据” (Preposition: According to / Based on)',
        pattern: '根据 + Basis/Source (经验/天气预报/要求), Clause',
        explanation: 'Introduces the basis, evidence, or standard upon which an action or judgment is made.',
        examples: [
          { cn: '根据你的经验，咱们先去哪儿玩比较好？', py: 'Gēnjù nǐ de jīngyàn, zánmen xiān qù nǎr wán bǐjiào hǎo?', en: 'Based on your experience, where is it better for us to visit first?' },
          { cn: '根据学校的规定，图书馆里不能大声说话。', py: 'Gēnjù xuéxiào de guīdìng, túshūguǎn lǐ bù néng dàshēng shuōhuà.', en: 'According to school rules, you cannot speak loudly in the library.' }
        ]
      },
      {
        title: '数量重叠 (Reduplication of Numeral-Measure Phrases: One by one)',
        pattern: '一 + MW + 一 + MW (+ 的/地) + Noun/Verb',
        explanation: "Reduplicating '一 + Measure Word' (e.g., 一条一条, 一张一张, 一个一个) emphasizes quantity or sequential action ('one by one', 'row upon row').",
        examples: [
          { cn: '公园里种着一排一排的绿树。', py: 'Gōngyuán lǐ zhòngzhe yī pái yī pái de lǜshù.', en: 'Rows upon rows of green trees are planted in the park.' },
          { cn: '请大家一个一个地上车，不要挤。', py: "Qǐng dàjiā yī gè yī gè de shàng chē, bùyào jǐ.", en: "Everyone please board the bus one by one; don't push." }
        ]
      },
      {
        title: '“在……看来” (In ...\'s opinion / From ...\'s viewpoint)',
        pattern: '在 + Person/Group + 看来，Clause',
        explanation: "Used to introduce someone's personal opinion or perspective ('in my view...').",
        examples: [
          { cn: '在我看来，我已经算半个南京人了。', py: 'Zài wǒ kànlái, wǒ yǐjīng suàn bàn gè Nánjīngrén le.', en: 'In my view, I already count as half a Nanjing local.' },
          { cn: '在老师看来，学习方法比死记硬背更重要。', py: "Zài lǎoshī kànlái, xuéxí fāngfǎ bǐ sǐjìyìngbèi gèng zhòngyào.", en: "In the teacher's opinion, study methods are more important than rote memorization." }
        ]
      },
      {
        title: '“不一会儿” & “一会儿……一会儿……” (In a moment & Now..., now...)',
        pattern: '不一会儿 + Clause / 一会儿 + A, 一会儿 + B',
        explanation: "不一会儿 means 'after a short while'. 一会儿…一会儿… describes two actions or states alternating rapidly.",
        examples: [
          { cn: '不一会儿，服务员就把菜端上来了。', py: 'Bù yīhuìr, fúwùyuán jiù bǎ cài duān shànglái le.', en: 'After a short while, the waiter brought the dishes out.' },
          { cn: '春天的天气一会儿晴，一会儿阴。', py: 'Chūntiān de tiānqì yīhuìr qíng, yīhuìr yīn.', en: 'Spring weather is sunny one moment and overcast the next.' }
        ]
      }
    ]
  },
  {
    id: 16,
    titleCn: '我听说有的熊猫出国了',
    titlePy: 'Wǒ tīngshuō yǒude xióngmāo chūguó le',
    titleEn: 'I heard that some pandas have gone abroad',
    theme: 'Animals & Nature Conservation',
    vocab: [
      { w: '熊猫', py: 'xióngmāo', pos: 'n.', en: 'panda', ex: '大熊猫是中国的国宝，深受全世界人民喜爱。', exPy: "Dàxióngmāo shì Zhōngguó de guóbǎo, shēn shòu quán shìjiè rénmín xǐ'ài.", exEn: "The giant panda is China's national treasure and is deeply loved by people all over the world." },
      { w: '可爱', py: "kě'ài", pos: 'adj.', en: 'cute; lovely', ex: '小熊猫吃竹子的样子可爱极了！', exPy: "Xiǎo xióngmāo chī zhúzi de yàngzi kě'ài jí le!", exEn: 'The way the little panda eats bamboo is super cute!' },
      { w: '动物园', py: 'dòngwùyuán', pos: 'n.', en: 'zoo', ex: '周末爸爸妈妈带孩子去动物园看大熊猫。', exPy: 'Zhōumò bàba māma dài háizi qù dòngwùyuán kàn dàxióngmāo.', exEn: 'On weekends parents take their kids to the zoo to see giant pandas.' },
      { w: '出国', py: 'chūguó', pos: 'v.', en: 'to go abroad', ex: '我听说有的大熊猫作为友好使者出国了。', exPy: 'Wǒ tīngshuō yǒude dàxióngmāo zuòwéi yǒuhǎo shǐzhě chūguó le.', exEn: 'I heard that some giant pandas have gone abroad as goodwill ambassadors.' },
      { w: '关于', py: 'guānyú', pos: 'prep.', en: 'about; regarding; concerning', ex: '最近我看了一部关于大熊猫的纪录片。', exPy: 'Zuìjìn wǒ kàn le yī bù guānyú dàxióngmāo de jìlùpiàn.', exEn: 'Recently I watched a documentary about giant pandas.' },
      { w: '竹子', py: 'zhúzi', pos: 'n.', en: 'bamboo', ex: '大熊猫每天要吃很多新鲜的竹子。', exPy: 'Dàxióngmāo měitiān yào chī hěn duō xīnxiān de zhúzi.', exEn: 'Giant pandas eat a lot of fresh bamboo every day.' },
      { w: '动物', py: 'dòngwù', pos: 'n.', en: 'animal', ex: '保护野生动物是每个人的责任。', exPy: "Bǎohù yěshēng dòngwù shì měi gè rén de zérèn.", exEn: "Protecting wild animals is everyone's responsibility." },
      { w: '保护', py: 'bǎohù', pos: 'v./n.', en: 'to protect; protection', ex: '四川建立了许多大熊猫自然保护区。', exPy: 'Sìchuān jiànlì le xǔduō dàxióngmāo zìrán bǎohùqū.', exEn: 'Sichuan has established many giant panda nature reserves.' }
    ],
    texts: [
      {
        title: '课文一：可爱的大熊猫 (Lovely Giant Pandas)',
        context: '耶顿德和琳娜在动物园看熊猫，聊起熊猫在国外受欢迎的故事。',
        lines: [
          { spk: '琳娜', cn: '快看那只大熊猫！它正抱着竹子吃呢，圆滚滚的，可爱极了！', py: "Kuài kàn nà zhī dàxióngmāo! Tā zhèng bàozhe zhúzi chī ne, yuángǔngǔn de, kě'ài jí le!", en: "Look quickly at that giant panda! It's holding bamboo and eating—so round and chubby, super cute!" },
          { spk: '耶顿德', cn: '是啊，我听说有的大熊猫还出国了，在英国、法国、日本等国家的动物园生活呢。', py: 'Shì a, wǒ tīngshuō yǒude dàxióngmāo hái chūguó le, zài Yīngguó, Fǎguó, Rìběn děng guójiā de dòngwùyuán shēnghuó ne.', en: 'Yes, I heard that some giant pandas have even gone abroad and live in zoos in countries like the UK, France, and Japan.' },
          { spk: '琳娜', cn: '对！在英国的时候，我就看过关于中国大熊猫的新闻，大家排队好几个小时就为了看它一眼！', py: 'Duì! Zài Yīngguó de shíhou, wǒ jiù kànguo guānyú Zhōngguó dàxióngmāo de xīnwén, dàjiā páiduì hǎo jǐ gè xiǎoshí jiù wèile kàn tā yī yǎn!', en: 'Right! When I was in the UK, I saw news about Chinese giant pandas—people queued for hours just to catch a glimpse of one!' },
          { spk: '耶顿德', cn: '一般来说，上午九点左右熊猫最有精神，那时候来动物园看它们最合适。', py: 'Yībān láishuō, shàngwǔ jiǔ diǎn zuǒyòu xióngmāo zuì yǒu jīngshen, nà shíhou lái dòngwùyuán kàn tāmen zuì héshì.', en: 'Generally speaking, around 9 AM pandas are most energetic; coming to the zoo to see them at that time is best.' }
        ],
        questions: [
          { q: '为什么很多外国游客排队好几个小时去动物园？', a: '为了看一眼中国的大熊猫。' },
          { q: '一般来说，什么时候看大熊猫最合适？', a: '上午九点左右，因为那时候熊猫最有精神。' }
        ]
      }
    ],
    grammar: [
      {
        title: '介词“关于” (Preposition: About / Regarding)',
        pattern: '关于 + Topic/Noun, Clause OR 关于 + Topic + 的 + Noun',
        explanation: 'Introduces the subject matter or topic of a discussion, book, news, or opinion.',
        examples: [
          { cn: '我最近看了一部关于大熊猫的电影。', py: 'Wǒ zuìjìn kàn le yī bù guānyú dàxióngmāo de diànyǐng.', en: 'I recently watched a movie about giant pandas.' },
          { cn: '关于明天的活动安排，大家还有什么问题吗？', py: "Guānyú míngtiān de huódòng ānpái, dàjiā hái yǒu shénme wèntí ma?", en: "Regarding tomorrow's activity arrangements, does everyone still have any questions?" }
        ]
      },
      {
        title: '插入语“一般来说” (Parenthetical Expression: Generally speaking)',
        pattern: '一般来说，Clause',
        explanation: 'Used at the beginning of a sentence or clause to state a general rule or common situation.',
        examples: [
          { cn: '一般来说，上午九点左右熊猫最有精神。', py: 'Yībān láishuō, shàngwǔ jiǔ diǎn zuǒyòu xióngmāo zuì yǒu jīngshen.', en: 'Generally speaking, pandas are most energetic around 9 AM.' },
          { cn: '一般来说，南方的冬天没有北方那么冷。', py: "Yībān láishuō, nánfāng de dōngtiān méiyǒu běifāng nàme lěng.", en: "Generally speaking, winter in the south isn't as cold as in the north." }
        ]
      },
      {
        title: '比较句的多种形式 (Comparative Sentences: A 比 B + Adj. + Quantity/Complement)',
        pattern: 'A + 比 + B + Adj. + 一点儿 / 得多 / 多了 / Specific Quantity',
        explanation: 'When specifying the degree of difference in a 比 sentence, add 一点儿/一些 (a little) or 得多/多了 (much more) AFTER the adjective. Never put 很 before the adjective.',
        examples: [
          { cn: '这只大熊猫比那只胖得多。', py: 'Zhè zhī dàxióngmāo bǐ nà zhī pàng de duō.', en: 'This giant panda is much fatter than that one.' },
          { cn: '今天比昨天暖和了五度。', py: 'Jīntiān bǐ zuótiān nuǎnhuo le wǔ dù.', en: 'Today is five degrees warmer than yesterday.' }
        ]
      }
    ]
  },
  {
    id: 17,
    titleCn: '我要多向认真的人学习',
    titlePy: 'Wǒ yào duō xiàng rènzhēn de rén xuéxí',
    titleEn: 'I will learn from people who are careful',
    theme: 'Role Models & Perseverance',
    vocab: [
      { w: '向', py: 'xiàng', pos: 'prep.', en: 'from; toward; to', ex: '我们要多向认真努力的人学习。', exPy: 'Wǒmen yào duō xiàng rènzhēn nǔlì de rén xuéxí.', exEn: 'We should learn more from careful and hardworking people.' },
      { w: '仔细', py: 'zǐxì', pos: 'adj.', en: 'careful; attentive; thorough', ex: '写完试卷以后一定要仔细检查。', exPy: 'Xiě wán shìjuàn yǐhòu yīdìng yào zǐxì jiǎnchá.', exEn: 'After finishing the exam paper, be sure to check it carefully.' },
      { w: '只有', py: 'zhǐyǒu', pos: 'conj.', en: 'only (paired with 才)', ex: '只有坚持不懈地努力，才能取得成功。', exPy: 'Zhǐyǒu jiānchí bùxiè de nǔlì, cái néng qǔdé chénggōng.', exEn: 'Only through persistent effort can one achieve success.' },
      { w: '进步', py: 'jìnbù', pos: 'v./n.', en: 'to make progress; progress', ex: '这个学期他的汉语进步特别大。', exPy: 'Zhège xuéqī tā de Hànyǔ jìnbù tèbié dà.', exEn: 'His Chinese made especially great progress this semester.' },
      { w: '优秀', py: 'yōuxiù', pos: 'adj.', en: 'outstanding; excellent', ex: '安娜是我们班最优秀的学生之一。', exPy: 'Ānnà shì wǒmen bān zuì yōuxiù de xuésheng zhī yī.', exEn: 'Anna is one of the most outstanding students in our class.' },
      { w: '态度', py: 'tàidù', pos: 'n.', en: 'attitude', ex: '学习态度认真的人往往更容易成功。', exPy: 'Xuéxí tàidù rènzhēn de rén wǎngwǎng gèng róngyì chénggōng.', exEn: 'People with a serious attitude toward study often succeed more easily.' },
      { w: '粗心', py: 'cūxīn', pos: 'adj.', en: 'careless; negligent', ex: '他这次考试丢分主要是因为太粗心了。', exPy: 'Tā zhè cì kǎoshì diū fēn zhǔyào shì yīnwèi tài cūxīn le.', exEn: 'He lost points on this exam mainly because he was too careless.' }
    ],
    texts: [
      {
        title: '课文一：向优秀的人学习 (Learning from Role Models)',
        context: '考试成绩公布后，吴素允和安娜交流学习心得。',
        lines: [
          { spk: '吴素允', cn: '安娜，这次汉语和数学考试你又考了第一名，真厉害！', py: 'Ānnà, zhè cì Hànyǔ hé shùxué kǎoshì nǐ yòu kǎo le dì-yī míng, zhēn lìhai!', en: 'Anna, in this Chinese and math exam you got first place again—so impressive!' },
          { spk: '安娜', cn: '其实没什么秘诀，就是平时多听、多练，做题的时候仔细一点儿。', py: "Qíshí méi shénme mìjué, jiùshì píngshí duō tīng, duō liàn, zuò tí de shíhou zǐxì yīdiǎnr.", en: "Actually there's no secret—just listen more and practice more daily, and be a bit more careful when doing problems." },
          { spk: '吴素允', cn: '不是只有聪明才能学好吗？我这次就是因为太粗心，看错了好几道题。', py: "Bù shì zhǐyǒu cōngming cái néng xué hǎo ma? Wǒ zhè cì jiùshì yīnwèi tài cūxīn, kàn cuò le hǎo jǐ dào tí.", en: "Isn't it that only being smart allows one to learn well? This time I misread several questions just because I was too careless." },
          { spk: '安娜', cn: '哪里啊！只有态度认真、不怕困难的人，才能不断进步。我们互相帮助，下次你一定考得更好！', py: "Nǎlǐ a! Zhǐyǒu tàidù rènzhēn, bù pà kùnnan de rén, cái néng bùduàn jìnbù. Wǒmen hùxiāng bāngzhù, xià cì nǐ yīdìng kǎo de gèng hǎo!", en: "Not at all! Only people with a serious attitude who don't fear difficulties can continuously improve. Let's help each other, and next time you'll definitely score even better!" }
        ],
        questions: [
          { q: '吴素允这次考试为什么丢了分？', a: '因为他太粗心，看错了好几道题。' },
          { q: '安娜认为什么样的人才能不断进步？', a: '只有态度认真、不怕困难的人，才能不断进步。' }
        ]
      }
    ],
    grammar: [
      {
        title: '介词“向” (Preposition: From / Toward)',
        pattern: 'Subject + 向 + Person/Direction + Verb',
        explanation: 'Indicates the target from whom one learns/borrows/asks (向…学习/请教/借) or the direction of movement (向前走/向右拐).',
        examples: [
          { cn: '我要多向认真仔细的人学习。', py: 'Wǒ yào duō xiàng rènzhēn zǐxì de rén xuéxí.', en: 'I want to learn more from careful and thorough people.' },
          { cn: '遇到不懂的问题，要主动向老师请教。', py: "Yùdào bù dǒng de wèntí, yào zhǔdòng xiàng lǎoshī qǐngjiào.", en: "When encountering questions you don't understand, proactively ask the teacher." }
        ]
      },
      {
        title: '反问句：“不是……吗？” (Rhetorical Question: Isn\'t it...?)',
        pattern: '不是 + Clause + 吗？',
        explanation: 'Used to remind the listener of an obvious fact or express mild surprise/confirmation.',
        examples: [
          { cn: '你不是昨天就已经把作业交了吗？', py: "Nǐ bù shì zuótiān jiù yǐjīng bǎ zuòyè jiāo le ma?", en: "Didn't you already hand in your homework yesterday?" },
          { cn: '他不是来自英国吗？怎么汉语说得这么地道！', py: "Tā bù shì láizì Yīngguó ma? Zěnme Hànyǔ shuō de zhème dìdao!", en: "Isn't he from the UK? How does he speak Chinese so authentically!" }
        ]
      },
      {
        title: '“只有……，才……” (Necessary Condition: Only if..., then...)',
        pattern: '只有 + Condition, (Subject) + 才 + Result',
        explanation: 'Introduces the sole necessary condition required to achieve a result.',
        examples: [
          { cn: '只有态度认真、不怕困难的人，才能不断进步。', py: "Zhǐyǒu tàidù rènzhēn, bù pà kùnnan de rén, cái néng bùduàn jìnbù.", en: "Only people with a serious attitude who don't fear difficulties can continuously improve." },
          { cn: '只有多听多说，口语水平才能提高。', py: 'Zhǐyǒu duō tīng duō shuō, kǒuyǔ shuǐpíng cái néng tígāo.', en: 'Only by listening and speaking more can spoken proficiency improve.' }
        ]
      },
      {
        title: '概数表达法 (Approximate Numbers: 左右, 多, 几, 相邻数字)',
        pattern: 'Number + 左右 / Number + MW + 多 / Two Adjacent Numbers (两三个)',
        explanation: 'Ways to express approximate quantities in Chinese: placing 左右 after a number, 多 after a measure word (or tens), or pairing adjacent numbers.',
        examples: [
          { cn: '他身高一米七五左右，体重六十多公斤。', py: 'Tā shēngāo yī mǐ qīwǔ zuǒyòu, tǐzhòng liùshí duō gōngjīn.', en: 'He is about 1.75m tall and weighs over 60 kilograms.' },
          { cn: '这个班大概有二十几个学生。', py: 'Zhège bān dàgài yǒu èrshí jǐ gè xuésheng.', en: 'This class has roughly twenty-some students.' }
        ]
      }
    ]
  },
  {
    id: 18,
    titleCn: '我学会了包饺子',
    titlePy: 'Wǒ xuéhuì le bāo jiǎozi',
    titleEn: "I've learned how to make jiaozi",
    theme: 'Chinese Cuisine & Celebrations',
    vocab: [
      { w: '包饺子', py: 'bāo jiǎozi', pos: 'v.phr.', en: 'to make / wrap dumplings', ex: '过年的时候全家人一起包饺子，特别热闹。', exPy: "Guònián de shíhou quánjiārén yīqǐ bāo jiǎozi, tèbié rènào.", exEn: "During Chinese New Year, the whole family makes dumplings together; it's especially lively." },
      { w: '饺子', py: 'jiǎozi', pos: 'n.', en: 'dumpling; jiaozi', ex: '我学会了包饺子，味道好极了！', exPy: "Wǒ xuéhuì le bāo jiǎozi, wèidào hǎo jí le!", exEn: "I've learned how to make dumplings, and they taste wonderful!" },
      { w: '厨房', py: 'chúfáng', pos: 'n.', en: 'kitchen', ex: '大家正在厨房里忙着准备晚饭。', exPy: 'Dàjiā zhèngzài chúfáng lǐ mángzhe zhǔnbèi wǎnfàn.', exEn: 'Everyone is busy in the kitchen preparing dinner.' },
      { w: '味道', py: 'wèidào', pos: 'n.', en: 'taste; flavor; smell', ex: '自己亲手包的饺子味道就是香！', exPy: 'Zìjǐ qīnshǒu bāo de jiǎozi wèidào jiùshì xiāng!', exEn: 'Dumplings wrapped with your own hands truly taste delicious!' },
      { w: '刚才', py: 'gāngcái', pos: 'n.', en: 'just now (a few minutes ago)', ex: '刚才谁在厨房里找勺子？', exPy: 'Gāngcái shéi zài chúfáng lǐ zhǎo sháozi?', exEn: 'Who was looking for a spoon in the kitchen just now?' },
      { w: '刚刚', py: 'gānggāng', pos: 'adv.', en: 'just; a moment ago (adverb)', ex: '饺子刚刚煮好，快趁热吃吧！', exPy: 'Jiǎozi gānggāng zhǔ hǎo, kuài chènrè chī ba!', exEn: 'The dumplings were just boiled; hurry and eat them while hot!' },
      { w: '只要', py: 'zhǐyào', pos: 'conj.', en: 'as long as; provided that', ex: '只要多练习几次，谁都能学会包饺子。', exPy: 'Zhǐyào duō liànxí jǐ cì, shéi dōu néng xuéhuì bāo jiǎozi.', exEn: 'As long as you practice a few more times, anyone can learn to make dumplings.' },
      { w: '熟练', py: 'shúliàn', pos: 'adj.', en: 'skilled; proficient', ex: '包了十几个以后，她的动作越来越熟练了。', exPy: 'Bāo le shí jǐ gè yǐhòu, tā de dòngzuò yuèláiyuè shúliàn le.', exEn: 'After wrapping a dozen or so, her movements became more and more skilled.' }
    ],
    texts: [
      {
        title: '课文一：学会包饺子 (Learning to Make Dumplings)',
        context: '周末大家聚在安娜家，一起在厨房里学包饺子庆祝。',
        lines: [
          { spk: '琳娜', cn: '太棒了！我终于学会包饺子了！你看我包的这个，像不像一个小月亮？', py: "Tài bàng le! Wǒ zhōngyú xuéhuì bāo jiǎozi le! Nǐ kàn wǒ bāo de zhège, xiàng bù xiàng yī gè xiǎo yuèliang?", en: "Awesome! I finally learned how to make dumplings! Look at this one I wrapped—doesn't it look like a little moon?" },
          { spk: '安娜', cn: '真漂亮！你刚才包的第一个还有点儿漏馅，现在已经包得这么熟练了！', py: 'Zhēn piàoliang! Nǐ gāngcái bāo de dì-yī gè hái yǒudiǎnr lòuxiàn, xiànzài yǐjīng bāo de zhème shúliàn le!', en: 'So pretty! The first one you wrapped just now was leaking filling a bit, and now you wrap them so skillfully!' },
          { spk: '琳娜', cn: '只要掌握了方法，其实一点儿也不难！从今天起，我也能给家人做中国菜了！', py: "Zhǐyào zhǎngwò le fāngfǎ, qíshí yīdiǎnr yě bù nán! Cóng jīntiān qǐ, wǒ yě néng gěi jiārén zuò Zhōngguó cài le!", en: "As long as you master the method, it's actually not hard at all! Starting from today, I can also cook Chinese food for my family!" },
          { spk: '吴素允', cn: '饺子刚刚出锅，大家快拿着筷子和勺子来尝尝味道吧！', py: "Jiǎozi gānggāng chūguō, dàjiā kuài názhe kuàizi hé sháozi lái chángchang wèidào ba!", en: "The dumplings just came out of the pot—everyone grab chopsticks and spoons and come taste them!" }
        ],
        questions: [
          { q: '琳娜包的饺子长得像什么？', a: '像一个小月亮。' },
          { q: '琳娜觉得学包饺子难不难？为什么？', a: '不难，因为只要掌握了方法就很容易学会。' }
        ]
      }
    ],
    grammar: [
      {
        title: '“刚才” vs “刚刚” (Time Noun 刚才 vs Adverb 刚刚)',
        pattern: '刚才 + Subject + Verb (Noun) vs. Subject + 刚刚 + Verb (Adverb)',
        explanation: "刚才 is a time noun meaning 'a few minutes ago' (can appear before or after the subject, and takes negation). 刚刚 is an adverb meaning 'just now' (only placed right before the verb).",
        examples: [
          { cn: '刚才谁在厨房里？ / 你刚才去哪儿了？', py: 'Gāngcái shéi zài chúfáng lǐ? / Nǐ gāngcái qù nǎr le?', en: 'Who was in the kitchen just now? / Where did you go just now?' },
          { cn: '饺子刚刚煮好，快趁热吃吧！', py: 'Jiǎozi gānggāng zhǔ hǎo, kuài chènrè chī ba!', en: 'The dumplings were just cooked; hurry and eat them while hot!' }
        ]
      },
      {
        title: '“只要……，就……” (Sufficient Condition: As long as..., then...)',
        pattern: '只要 + Condition, (Subject) + 就 + Result',
        explanation: 'Introduces a sufficient condition: meeting this condition is enough to produce the stated result (contrast with 只有…才… which expresses a sole/necessary condition).',
        examples: [
          { cn: '只要掌握了方法，包饺子一点儿也不难。', py: "Zhǐyào zhǎngwò le fāngfǎ, bāo jiǎozi yīdiǎnr yě bù nán.", en: "As long as you master the method, making dumplings isn't hard at all." },
          { cn: '只要天气好，我们就去公园划船。', py: "Zhǐyào tiānqì hǎo, wǒmen jiù qù gōngyuán huáchuán.", en: "As long as the weather is nice, we'll go boating in the park." }
        ]
      },
      {
        title: '“从……起” (Starting from...)',
        pattern: '从 + Time/Place + 起，Clause',
        explanation: 'Marks the starting point in time or space from which an action or state begins and continues.',
        examples: [
          { cn: '从今天起，我也能给家人做中国菜了！', py: 'Cóng jīntiān qǐ, wǒ yě néng gěi jiārén zuò Zhōngguó cài le!', en: 'Starting from today, I can also cook Chinese food for my family!' },
          { cn: '从下个星期一起，我们早上八点开始上课。', py: 'Cóng xià gè xīngqīyī qǐ, wǒmen zǎoshang bā diǎn kāishǐ shàngkè.', en: 'Starting from next Monday, we begin classes at 8:00 AM.' }
        ]
      }
    ]
  }
];
