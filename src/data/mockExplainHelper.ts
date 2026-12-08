import type { LocaleCode } from '../types/hsk';

export type MockReasonType =
  | 'listen_dialogue'
  | 'listen_tf_true'
  | 'listen_tf_false'
  | 'listen_long'
  | 'read_match'
  | 'read_fill'
  | 'read_passage'
  | 'write_order'
  | 'write_hanzi';

const REASON_TEMPLATES: Record<MockReasonType, Record<LocaleCode, string>> = {
  listen_dialogue: {
    en: 'Key clue in the dialogue: “{focusCn}” ({focusPy}).',
    'en-NG': 'Key clue in the dialogue: “{focusCn}” ({focusPy}).',
    zh: '对话核心信息为“{focusCn}”({focusPy})，据此即可选出正确选项。',
    km: 'ព័ត៌មានសំខាន់ក្នុងការសន្ទនាគឺ “{focusCn}” ({focusPy})។',
    vi: 'Chi tiết quyết định trong hội thoại là “{focusCn}” ({focusPy}).',
    ru: 'Ключевая фраза в диалоге: «{focusCn}» ({focusPy}).',
    ko: '대화의 핵심 단서는 “{focusCn}” ({focusPy})입니다.',
    lo: 'ຂໍ້ມູນສຳຄັນໃນບົດສົນທະນາແມ່ນ “{focusCn}” ({focusPy}).',
    'ar-DZ': 'الدليل الرئيسي في الحوار هو «{focusCn}» ({focusPy}).',
    'ha-NG': 'Muhimmin bayani a tattaunawar shi ne “{focusCn}” ({focusPy}).',
    'ur-PK': 'مکالمے میں بنیادی اشارہ “{focusCn}” ({focusPy}) ہے۔',
    'fr-TD': 'L’indice clé du dialogue est « {focusCn} » ({focusPy}).',
  },
  listen_tf_true: {
    en: 'True: the statement directly matches “{focusCn}” ({focusPy}) from the recording.',
    'en-NG': 'True: the statement directly matches “{focusCn}” ({focusPy}) from the recording.',
    zh: '正确：题干表述与录音中的“{focusCn}”({focusPy})完全一致。',
    km: 'ត្រូវ៖ ប្រយោគត្រូវគ្នានឹងអ្វីដែលបានឮ “{focusCn}” ({focusPy})។',
    vi: 'Đúng: câu nhận định khớp hoàn toàn với thông tin “{focusCn}” ({focusPy}).',
    ru: 'Верно: утверждение точно соответствует услышанному «{focusCn}» ({focusPy}).',
    ko: '맞음: 녹음 내용의 “{focusCn}” ({focusPy})와 일치합니다.',
    lo: 'ຖືກ: ເນື້ອໃນກົງກັບສິ່ງທີ່ຟັງ “{focusCn}” ({focusPy}).',
    'ar-DZ': 'صحيح: العبارة تطابق ما ورد في التسجيل «{focusCn}» ({focusPy}).',
    'ha-NG': 'Daidai ne: maganar ta yi daidai da “{focusCn}” ({focusPy}) a cikin sauti.',
    'ur-PK': 'صحیح: بیان آڈیو میں سنی گئی بات “{focusCn}” ({focusPy}) سے عین مطابق ہے۔',
    'fr-TD': 'Vrai : l’énoncé correspond directement à « {focusCn} » ({focusPy}).',
  },
  listen_tf_false: {
    en: 'False: the recording actually states “{focusCn}” ({focusPy}), which contradicts the sentence.',
    'en-NG': 'False: the recording actually states “{focusCn}” ({focusPy}), which contradicts the sentence.',
    zh: '错误：录音实际表述为“{focusCn}”({focusPy})，与题干句子不符。',
    km: 'ខុស៖ ក្នុងសំឡេងនិយាយថា “{focusCn}” ({focusPy}) ដែលខុសពីប្រយោគ។',
    vi: 'Sai: trong băng thực tế nói “{focusCn}” ({focusPy}), trái ngược với câu đã cho.',
    ru: 'Неверно: в записи звучит «{focusCn}» ({focusPy}), что противоречит утверждению.',
    ko: '틀림: 실제 녹음에서는 “{focusCn}” ({focusPy})라고 말했습니다.',
    lo: 'ຜິດ: ໃນສຽງບອກວ່າ “{focusCn}” ({focusPy}) ເຊິ່ງບໍ່ກົງກັບປະໂຫຍກ.',
    'ar-DZ': 'خطأ: التسجيل يذكر في الواقع «{focusCn}» ({focusPy}) مما يخالف الجملة.',
    'ha-NG': 'Kuskure ne: sautin ya faɗi “{focusCn}” ({focusPy}), wanda ya saɓa wa jimlar.',
    'ur-PK': 'غلط: ریکارڈنگ میں دراصل “{focusCn}” ({focusPy}) کہا گیا ہے جو جملے کے خلاف ہے۔',
    'fr-TD': 'Faux : l’enregistrement indique en réalité « {focusCn} » ({focusPy}).',
  },
  listen_long: {
    en: 'From the conversation detail “{focusCn}” ({focusPy}), this option accurately answers the question.',
    'en-NG': 'From the conversation detail “{focusCn}” ({focusPy}), this option accurately answers the question.',
    zh: '根据长对话中的关键信息“{focusCn}”({focusPy})，可以确定正确答案。',
    km: 'ផ្អែកតាមព័ត៌មានលម្អិត “{focusCn}” ({focusPy}) ក្នុងការសន្ទនា។',
    vi: 'Dựa vào chi tiết “{focusCn}” ({focusPy}) trong bài hội thoại dài.',
    ru: 'Исходя из детали диалога «{focusCn}» ({focusPy}), этот ответ точный.',
    ko: '대화 속 세부 내용 “{focusCn}” ({focusPy})을 통해 정답을 확인할 수 있습니다.',
    lo: 'ອີງຕາມລາຍລະອຽດ “{focusCn}” ({focusPy}) ໃນບົດສົນທະນາ.',
    'ar-DZ': 'بناءً على تفصيل الحوار «{focusCn}» ({focusPy})، هذه هي الإجابة الدقيقة.',
    'ha-NG': 'Daga bayanin tattaunawar “{focusCn}” ({focusPy}), wannan ita ce amsar da ta dace.',
    'ur-PK': 'طویل مکالمے کی تفصیل “{focusCn}” ({focusPy}) کے مطابق یہ درست جواب ہے۔',
    'fr-TD': 'Selon le détail « {focusCn} » ({focusPy}) dans le dialogue, c’est la bonne réponse.',
  },
  read_match: {
    en: 'Best contextual reply using “{focusCn}” ({focusPy}).',
    'en-NG': 'Best contextual reply using “{focusCn}” ({focusPy}).',
    zh: '语义衔接最自然：“{focusCn}”({focusPy})正好回应上句内容。',
    km: 'ប្រយោគឆ្លើយតបសមស្របបំផុតតាមបរិបទ៖ “{focusCn}” ({focusPy})។',
    vi: 'Câu đối đáp tự nhiên và sát ngữ cảnh nhất: “{focusCn}” ({focusPy}).',
    ru: 'Наиболее логичный ответ по смыслу с использованием «{focusCn}» ({focusPy}).',
    ko: '앞 문장과 가장 자연스럽게 이어지는 응답은 “{focusCn}” ({focusPy})입니다.',
    lo: 'ປະໂຫຍກຕອບຮັບທີ່ເຂົ້າກັບບໍລິບົດທີ່ສຸດ: “{focusCn}” ({focusPy}).',
    'ar-DZ': 'الرد الأنسب للسياق باستخدام «{focusCn}» ({focusPy}).',
    'ha-NG': 'Amsar da ta fi dacewa da maganar ita ce “{focusCn}” ({focusPy}).',
    'ur-PK': 'سیاق و سباق کے مطابق بہترین جواب “{focusCn}” ({focusPy}) ہے۔',
    'fr-TD': 'Réponse la plus naturelle dans ce contexte avec « {focusCn} » ({focusPy}).',
  },
  read_fill: {
    en: '“{focusCn}” ({focusPy}) fits both the grammar pattern and sentence meaning here.',
    'en-NG': '“{focusCn}” ({focusPy}) fits both the grammar pattern and sentence meaning here.',
    zh: '填入“{focusCn}”({focusPy})符合该句的固定搭配与语境逻辑。',
    km: 'ពាក្យ “{focusCn}” ({focusPy}) សមស្របទាំងវេយ្យាករណ៍ និងអត្ថន័យ។',
    vi: 'Từ “{focusCn}” ({focusPy}) phù hợp cả về ngữ pháp lẫn ý nghĩa câu.',
    ru: 'Слово «{focusCn}» ({focusPy}) идеально подходит по грамматике и смыслу.',
    ko: '“{focusCn}” ({focusPy})가 문법 구조와 문맥 의미에 가장 알맞습니다.',
    lo: 'ຄຳວ່າ “{focusCn}” ({focusPy}) ເໝາະສົມທັງໄວຍາກອນ ແລະ ຄວາມໝາຍ.',
    'ar-DZ': 'الكلمة «{focusCn}» ({focusPy}) تناسب القاعدة والمعنى في هذه الجملة.',
    'ha-NG': 'Kalmar “{focusCn}” ({focusPy}) ta dace da tsarin nahawu da ma’anar jimlar.',
    'ur-PK': 'لفظ “{focusCn}” ({focusPy}) اس جملے کی گرامر اور مفہوم دونوں کے مطابق ہے۔',
    'fr-TD': '« {focusCn} » ({focusPy}) convient à la fois à la grammaire et au sens.',
  },
  read_passage: {
    en: 'The passage specifically supports “{focusCn}” ({focusPy}).',
    'en-NG': 'The passage specifically supports “{focusCn}” ({focusPy}).',
    zh: '短文中明确提到“{focusCn}”({focusPy})，因此选此项。',
    km: 'អត្ថបទបានបញ្ជាក់យ៉ាងច្បាស់ពី “{focusCn}” ({focusPy})។',
    vi: 'Đoạn văn nêu rõ thông tin “{focusCn}” ({focusPy}).',
    ru: 'Текст прямо подтверждает: «{focusCn}» ({focusPy}).',
    ko: '지문에 명시된 “{focusCn}” ({focusPy}) 내용과 정확히 일치합니다.',
    lo: 'ບົດຄວາມໄດ້ລະບຸຢ່າງຊັດເຈນເຖິງ “{focusCn}” ({focusPy}).',
    'ar-DZ': 'تؤكد الفقرة بوضوح على «{focusCn}» ({focusPy}).',
    'ha-NG': 'Sakin layin ya tabbatar da “{focusCn}” ({focusPy}) kai tsaye.',
    'ur-PK': 'عبارت واضح طور پر “{focusCn}” ({focusPy}) کی تصدیق کرتی ہے۔',
    'fr-TD': 'Le texte confirme précisément « {focusCn} » ({focusPy}).',
  },
  write_order: {
    en: 'Standard Chinese word order (Subject + Adverbial/Time + Verb + Object/Complement): “{focusCn}” ({focusPy}).',
    'en-NG': 'Standard Chinese word order (Subject + Adverbial/Time + Verb + Object/Complement): “{focusCn}” ({focusPy}).',
    zh: '符合现代汉语语序（主语+状语/介词结构+谓语+宾语/补语）：“{focusCn}”({focusPy})。',
    km: 'លំដាប់ពាក្យត្រឹមត្រូវក្នុងភាសាចិន៖ “{focusCn}” ({focusPy})។',
    vi: 'Trật tự câu chuẩn (Chủ ngữ + Trạng ngữ + Động từ + Tân ngữ/Bổ ngữ): “{focusCn}” ({focusPy}).',
    ru: 'Правильный порядок слов в китайском предложении: «{focusCn}» ({focusPy}).',
    ko: '올바른 중국어 어순(주어 + 부사어 + 술어 + 목적어/보어): “{focusCn}” ({focusPy}).',
    lo: 'ລຳດັບຄຳສັບມາດຕະຖານພາສາຈີນ: “{focusCn}” ({focusPy}).',
    'ar-DZ': 'الترتيب النحوي القياسي للجملة الصينية: «{focusCn}» ({focusPy}).',
    'ha-NG': 'Daidaitaccen tsarin jimlar Sinanci: “{focusCn}” ({focusPy}).',
    'ur-PK': 'معیاری چینی جملے کی ترتیب: “{focusCn}” ({focusPy})۔',
    'fr-TD': 'Ordre syntaxique chinois standard : « {focusCn} » ({focusPy}).',
  },
  write_hanzi: {
    en: 'Target Chinese word for {focusPy}: “{focusCn}”.',
    'en-NG': 'Target Chinese word for {focusPy}: “{focusCn}”.',
    zh: '拼音 {focusPy} 在本句语境中对应的标准汉字为“{focusCn}”。',
    km: 'អក្សរចិនត្រឹមត្រូវសម្រាប់ {focusPy} គឺ “{focusCn}”។',
    vi: 'Chữ Hán chuẩn cho phiên âm {focusPy} trong câu là “{focusCn}”.',
    ru: 'Правильные иероглифы для {focusPy} в этом контексте: «{focusCn}».',
    ko: '문맥상 {focusPy}에 해당하는 정확한 한자는 “{focusCn}”입니다.',
    lo: 'ຕົວອັກສອນຈີນທີ່ຖືກຕ້ອງສຳລັບ {focusPy} ແມ່ນ “{focusCn}”.',
    'ar-DZ': 'الرموز الصينية الصحيحة لـ {focusPy} هنا هي «{focusCn}».',
    'ha-NG': 'Haruffan Hanzi na {focusPy} su ne “{focusCn}”.',
    'ur-PK': 'اس جملے میں {focusPy} کے لیے درست چینی الفاظ “{focusCn}” ہیں۔',
    'fr-TD': 'Les sinogrammes exacts pour {focusPy} sont « {focusCn} ».',
  },
};

export function explainMockReason(
  type: MockReasonType,
  focusCn: string,
  focusPy: string
): Record<LocaleCode, string> {
  const tpl = REASON_TEMPLATES[type];
  const out = {} as Record<LocaleCode, string>;
  (Object.keys(tpl) as LocaleCode[]).forEach((loc) => {
    out[loc] = tpl[loc]
      .replace(/\{focusCn\}/g, focusCn)
      .replace(/\{focusPy\}/g, focusPy);
  });
  return out;
}
