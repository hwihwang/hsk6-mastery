// Giáo trình chuẩn HSK 6 Thượng (HSK标准教程 6上) — Bài 5 đến Bài 20
// Khớp 100% Mục lục, 综合注释, 词语辨析 & 扩展 trong file HSK 6 chuẩn上.pdf

const mkVocab = (lid, items) =>
  items.map(([hanzi, pinyin, hanViet, pos, meaning, coll, exZh, exVi], i) => ({
    id: `l${lid}-v${i + 1}`,
    hanzi,
    pinyin,
    hanViet,
    pos,
    meaning,
    collocations: coll,
    example: { zh: exZh, vi: exVi },
  }));

export const HSK6_SHANG_REST = [
  {
    id: 'lesson-5',
    book: 'shang',
    number: 5,
    page: 54,
    unit: 'Chủ đề 2: Không cam chịu tầm thường (不甘平庸)',
    titleZh: '学一门外语需要理由吗？',
    titlePinyin: 'Xué yī mén wàiyǔ xūyào lǐyóu ma?',
    titleVi: 'Học ngoại ngữ cần lý do ư?',
    summaryVi: 'Học một ngoại ngữ không chỉ vì thi cử hay công việc — nó mở ra một thế giới văn hóa mới, thay đổi tư duy và làm giàu trải nghiệm sống.',
    vocab: mkVocab(5, [
      ['而已', 'éryǐ', 'Nhi dĩ', 'trợ.', 'mà thôi, chỉ vậy thôi', ['说说而已', '不过如此而已'], '学外语绝不仅仅是多掌握一种工具而已。', 'Học ngoại ngữ tuyệt đối không chỉ là nắm thêm một công cụ mà thôi.'],
      ['固然', 'gùrán', 'Cố nhiên', 'liên.', 'cố nhiên là, tuy rằng', ['固然重要，但...'], '为了升职加薪而学习固然无可厚非，但兴趣才是最持久的动力。', 'Học để thăng chức tăng lương cố nhiên không đáng trách, nhưng hứng thú mới là động lực bền nhất.'],
      ['无非', 'wúfēi', 'Vô phi', 'phó.', 'chẳng qua chỉ là', ['无非是...罢了'], '很多人放弃学外语，无非是因为害怕开口犯错罢了。', 'Nhiều người bỏ học ngoại ngữ chẳng qua chỉ vì sợ mở miệng nói sai mà thôi.'],
      ['专程', 'zhuānchéng', 'Chuyên trình', 'phó.', 'cất công, đi một chuyến riêng vì việc gì', ['专程拜访', '专程来华'], '她为了提高汉语口语，专程来北京留学一年。', 'Cô ấy vì muốn nâng cao khẩu ngữ tiếng Trung đã cất công sang Bắc Kinh du học một năm.'],
      ['平庸', 'píngyōng', 'Bình dung', 'tt.', 'tầm thường, xoàng xĩnh', ['不甘平庸', '拒绝平庸'], '不甘平庸的人总会主动给自己设定更高的挑战。', 'Người không cam chịu tầm thường luôn chủ động đặt ra thử thách cao hơn cho mình.'],
      ['门槛', 'ménkǎn', 'Môn hạm', 'dt.', 'ngưỡng cửa, điều kiện bước vào', ['跨过门槛', '语言门槛'], '跨过最初的语法门槛后，阅读外文原著会变得充满乐趣。', 'Vượt qua ngưỡng cửa ngữ pháp ban đầu, đọc nguyên tác ngoại ngữ sẽ vô cùng thú vị.'],
    ]),
    textParagraphs: [
      { zh: '每当有人听说我在业余时间自学一门新外语，总会好奇地问：“你是为了出国还是为了换工作？”在不少人看来，成年人花大量精力去学外语，无非是为了考证或升职而已。', pinyin: 'Měidāng yǒurén tīngshuō wǒ zài yèyú shíjiān zìxué yī mén xīn wàiyǔ...', vi: 'Mỗi khi có người nghe tôi tự học thêm một ngoại ngữ ngoài giờ làm, họ lại hỏi có phải để đi nước ngoài hay đổi việc không. Trong mắt nhiều người, người lớn học ngoại ngữ chẳng qua chỉ để lấy bằng hoặc thăng chức.' },
      { zh: '实用目的固然重要，但学一门外语其实不需要功利的理由。每掌握一种语言，就等于为自己打开了一扇观察世界的新窗口——你可以直接读懂另一种文化背后的幽默与哲理，甚至专程去那个国度与当地人深度对话，让不甘平庸的生命多出几倍的宽度。', pinyin: 'Shíyòng mùdì gùrán zhòngyào, dàn xué yī mén wàiyǔ qíshí bù xūyào gōnglì de lǐyóu.', vi: 'Mục đích thực dụng cố nhiên quan trọng, nhưng học ngoại ngữ kỳ thực không cần lý do vụ lợi. Nắm thêm một ngôn ngữ là mở thêm một ô cửa nhìn thế giới, giúp cuộc đời không cam chịu tầm thường thêm rộng mở.' },
    ],
    grammarNotes: [
      { title: '1. 而已 (éryǐ — mà thôi)', rule: 'Đặt ở cuối câu trần thuật, thường đi cặp với 只/不过/仅仅...而已 để giảm nhẹ mức độ hoặc thu hẹp phạm vi.', example: '他只是稍微提醒了你一下而已，你别往心里去。' },
      { title: '2. 固然 (gùrán — cố nhiên... nhưng...)', rule: 'Thừa nhận vế 1 đúng ở mức độ nhất định, rồi dùng 但/可是/然而 chuyển trọng tâm sang vế 2.', example: '天赋固然难得，但后天的勤奋更为关键。' },
      { title: '3. 无非 (wúfēi — chẳng qua chỉ là)', rule: 'Phó từ, mang nghĩa "không ngoài phạm vi...", thường đi cùng 是 và trợ từ 罢了/而已 ở cuối câu.', example: '他来找你，无非是想听听你的真实建议罢了。' },
    ],
    synonymNote: {
      pair: ['专程', '专门'],
      common: 'Đều có nghĩa làm riêng cho một mục đích cụ thể.',
      diffA: '专程 (Chuyên trình): Nhấn mạnh việc cất công ĐI TỚI một địa điểm nào đó chỉ vì một mục đích (luôn gắn với hành trình/di chuyển). VD: 专程赶来看你。',
      diffB: '专门 (Chuyên môn): Phạm vi rộng hơn, chỉ việc làm riêng/chuyên biệt (không nhất thiết phải đi đâu). VD: 专门研究历史 / 专门为你准备的礼物。',
    },
    extensionNote: { title: '病句类型：成分残缺 (Thiếu thành phần câu)', desc: 'Thường gặp nhất là thiếu chủ ngữ do dùng thừa giới từ ở đầu câu (通过...使..., 由于...让...) hoặc thiếu tân ngữ/vị ngữ.', extraWords: ['不甘平庸', '专程拜访', '固然重要', '跨过门槛'] },
    exercises: {
      fillBlank: [
        { id: 'l5-fb1', wordBank: ['而已', '固然', '无非', '专程', '平庸'], sentence: '为了参加老同学的婚礼，他特意请假从上海_____飞回老家。', answer: '专程', explanation: 'Cất công bay một chuyến riêng để dự đám cưới → 专程.' },
        { id: 'l5-fb2', wordBank: ['而已', '固然', '无非', '专程', '平庸'], sentence: '这台设备看起来复杂，操作起来_____就是按几个按钮罢了。', answer: '无非', explanation: 'Chẳng qua chỉ là... mà thôi → 无非...罢了.' },
      ],
      multipleChoice: [
        { id: 'l5-mc1', type: '词语辨析 (专程 — 专门)', question: '这座博物馆设有_____为视障人士设计的触摸展区。', options: ['专程', '专门', '而已', '无非'], answer: 1, explanation: 'Thiết kế chuyên biệt (không phải di chuyển đi đâu) → chọn 专门.' },
        { id: 'l5-mc2', type: '病句扩展 (成分残缺)', question: 'Chọn câu MẮC LỖI thiếu thành phần câu:', options: [
          '学一门外语能让我们直接感受异国文化的魅力。',
          '通过坚持每天听半小时新闻，使她的汉语听力水平突飞猛进。',
          '实用目的固然重要，但兴趣才是持久的动力。',
          '他只是开个玩笑而已，你不必太认真。',
        ], answer: 1, explanation: 'Câu B dùng "通过...使..." làm mất chủ ngữ. Bỏ "使" hoặc bỏ "通过".' },
      ],
      ordering: [
        { id: 'l5-ord1', chunks: ['实用目的固然重要', '但学一门外语', '其实不需要', '过于功利的理由'], answer: '实用目的固然重要但学一门外语其实不需要过于功利的理由', translation: 'Mục đích thực dụng cố nhiên quan trọng, nhưng học một ngoại ngữ thực ra không cần lý do quá vụ lợi.' },
      ],
    },
    summaryGuide: {
      points: ['Quan niệm phổ biến: học ngoại ngữ chỉ để thi chứng chỉ hay thăng chức (无非...而已).', 'Góc nhìn mới: mở ra cửa sổ văn hóa, kết nối sâu sắc với thế giới và làm phong phú cuộc sống.'],
      model: '很多人以为成年人学外语无非是为了考证或升职而已。实用目的固然重要，但学习外语其实不需要功利理由。每掌握一门语言就多了一扇看世界的窗口，能让人深入了解多元文化，让不甘平庸的人生更加宽广。',
    },
  },

  {
    id: 'lesson-6',
    book: 'shang',
    number: 6,
    page: 65,
    unit: 'Chủ đề 2: Không cam chịu tầm thường (不甘平庸)',
    titleZh: '当好职场插班生',
    titlePinyin: 'Dāng hǎo zhíchǎng chābānshēng',
    titleVi: 'Hãy là học sinh giỏi tại nơi làm việc',
    summaryVi: 'Cẩm nang hòa nhập nhanh cho người mới chuyển việc hoặc sinh viên mới ra trường ("học sinh chuyển lớp" nơi công sở): khiêm tốn quan sát, chủ động học hỏi và tạo giá trị thực tế.',
    vocab: mkVocab(6, [
      ['唯独', 'wéidú', 'Duy độc', 'phó.', 'duy chỉ có, chỉ riêng', ['唯独他没来', '唯独缺少'], '大家都觉得这个方案太保守，唯独新来的实习生提出了不同看法。', 'Mọi người đều thấy phương án quá bảo thủ, duy chỉ có thực tập sinh mới đưa ra góc nhìn khác.'],
      ['明明', 'míngmíng', 'Minh minh', 'phó.', 'rõ ràng là (trái với biểu hiện/kết quả)', ['明明知道却...'], '他明明做了充分准备，上台发言时却还是有些紧张。', 'Anh ấy rõ ràng đã chuẩn bị rất kỹ, vậy mà lên phát biểu vẫn hơi căng thẳng.'],
      ['大不了', 'dàbuliǎo', 'Đại bất liễu', 'phó.', 'cùng lắm thì, tệ nhất cũng chỉ là', ['大不了重头再来'], '遇到困难别怕丢面子，大不了多向老同事请教几次。', 'Gặp khó đừng sợ mất mặt, cùng lắm thì hỏi thêm đồng nghiệp cũ vài lần.'],
      ['创立', 'chuànglì', 'Sáng lập', 'đgt.', 'sáng lập (học thuyết, tổ chức, thương hiệu, chế độ)', ['创立品牌', '创立学派'], '这位企业家白手起家，亲手创立了享誉全球的科技品牌。', 'Vị doanh nhân này lập nghiệp từ hai bàn tay trắng, tự tay sáng lập thương hiệu công nghệ vang danh toàn cầu.'],
      ['创办', 'chuàngbàn', 'Sáng biện', 'đgt.', 'sáng lập và điều hành (trường học, công ty, báo chí)', ['创办公司', '创办学校'], '毕业五年后，他和几位同学共同创办了一家设计事务所。', 'Năm năm sau tốt nghiệp, anh và vài bạn học cùng mở một văn phòng thiết kế.'],
      ['融入', 'róngrù', 'Dung nhập', 'đgt.', 'hòa nhập vào (tập thể, môi trường)', ['迅速融入团队'], '主动承担力所能及的小事，能帮新人更快融入团队。', 'Chủ động đảm nhận những việc trong khả năng giúp người mới hòa nhập tập thể nhanh hơn.'],
    ]),
    textParagraphs: [
      { zh: '跳槽进入一家新公司，就像学生时代转学成为“插班生”。很多人明明业务能力很强，却因为急于证明自己、不愿放低姿态，唯独忽略了先观察团队文化，结果处处碰壁。', pinyin: 'Tiàocáo jìnrù yī jiā xīn gōngsī, jiù xiàng xuésheng shídài zhuǎnxué chéngwéi "chābānshēng".', vi: 'Nhảy việc sang công ty mới cũng giống như làm "học sinh chuyển lớp" thời đi học. Nhiều người rõ ràng chuyên môn rất giỏi nhưng vì nóng vội thể hiện mà bỏ qua việc quan sát văn hóa đội nhóm nên vấp váp khắp nơi.' },
      { zh: '要想当好“职场插班生”，首先要保持空杯心态，虚心向老员工学习公司创立以来的核心流程；其次不怕犯错，大不了及时复盘改正。只要用靠谱的行动赢得信任，你很快就能在陌生的环境中站稳脚跟。', pinyin: 'Yào xiǎng dāng hǎo "zhíchǎng chābānshēng", shǒuxiān yào bǎochí kōngbēi xīntài...', vi: 'Muốn làm tốt vai trò "học sinh chuyển lớp" công sở, trước hết phải giữ tâm thế chiếc cốc rỗng khiêm tốn học hỏi quy trình cốt lõi; thứ hai đừng sợ sai, cùng lắm rút kinh nghiệm sửa ngay để nhanh chóng đứng vững.' },
    ],
    grammarNotes: [
      { title: '1. 唯独 (wéidú — duy chỉ có)', rule: 'Phó từ nhấn mạnh duy nhất một ngoại lệ trong tổng thể, thường đứng trước chủ ngữ hoặc trạng ngữ.', example: '所有项目都已经按期验收，唯独物流模块还需要再调试两天。' },
      { title: '2. 明明 (míngmíng — rõ ràng là... vậy mà...)', rule: 'Phó từ, vế trước nêu sự thật rõ rành rành, vế sau thường có 却/偏偏/怎么 chỉ kết quả trái ngược.', example: '我明明把钥匙放在玄关桌上，怎么转眼就不见了？' },
      { title: '3. 大不了 (dàbuliǎo — cùng lắm thì)', rule: 'Khẩu ngữ biểu thị mức độ nghiêm trọng nhất cũng không đáng sợ, dùng để trấn an hoặc tỏ thái độ dứt khoát.', example: '放手去试吧，大不了从头再来，没什么好怕的。' },
    ],
    synonymNote: {
      pair: ['创立', '创办'],
      common: 'Đều mang nghĩa bắt đầu xây dựng từ đầu (sáng lập).',
      diffA: '创立 (Sáng lập): Tân ngữ có thể trừu tượng hoặc lớn (học thuyết, chế độ, thương hiệu, tổ chức, quốc gia). VD: 创立新学说 / 创立品牌。',
      diffB: '创办 (Sáng biện): Nhấn mạnh việc mở ra và trực tiếp vận hành cơ sở cụ thể (trường học, công ty, tạp chí, bệnh viện). VD: 创办企业 / 创办期刊。',
    },
    extensionNote: { title: '词汇扩展：职场词语搭配', desc: 'Cụm từ công sở hay thi HSK 6: 融入团队 (hòa nhập nhóm), 站稳脚跟 (đứng vững), 胜任工作 (đảm đương công việc), 脱颖而出 (nổi bật vượt trội).', extraWords: ['融入团队', '站稳脚跟', '脱颖而出', '空杯心态'] },
    exercises: {
      fillBlank: [
        { id: 'l6-fb1', wordBank: ['唯独', '明明', '大不了', '创立', '融入'], sentence: '这次聚会全班同学几乎都到齐了，_____出国交流的班长没能参加。', answer: '唯独', explanation: 'Duy chỉ có một ngoại lệ → 唯独.' },
        { id: 'l6-fb2', wordBank: ['唯独', '明明', '大不了', '创立', '融入'], sentence: '别太焦虑，认真准备就行，_____下次再考一次！', answer: '大不了', explanation: 'Cùng lắm thì thi lại lần sau → 大不了.' },
      ],
      multipleChoice: [
        { id: 'l6-mc1', type: '词语辨析 (创立 — 创办)', question: '这位著名科学家早年提出并_____了全新的量子信息理论体系。', options: ['创办', '创立', '融入', '唯独'], answer: 1, explanation: 'Tân ngữ trừu tượng là "理论体系" (hệ thống lý thuyết) → chọn 创立.' },
        { id: 'l6-mc2', type: '课文理解', question: '“职场插班生”要想快速站稳脚跟，最重要的是什么？', options: ['一入职就推翻公司所有旧制度', '保持空杯心态、观察团队文化并用行动赢得信任', '尽量不和老员工沟通交流', '一旦犯错就立刻辞职'], answer: 1, explanation: 'Đoạn 2: giữ tâm thế học hỏi, hiểu quy trình và dùng hành động đáng tin cậy để hòa nhập.' },
      ],
      ordering: [
        { id: 'l6-ord1', chunks: ['要想当好', '职场插班生', '首先要保持', '谦虚学习的空杯心态'], answer: '要想当好职场插班生首先要保持谦虚学习的空杯心态', translation: 'Muốn làm tốt vai trò người mới nơi công sở, trước hết phải giữ tâm thế khiêm tốn học hỏi.' },
      ],
    },
    summaryGuide: {
      points: ['Người mới chuyển việc như "học sinh chuyển lớp", dễ vấp váp nếu chỉ nóng vội thể hiện mà bỏ qua văn hóa đội nhóm.', 'Giải pháp: giữ tâm thế học hỏi, không ngại sửa sai và dùng hành động đáng tin cậy để hòa nhập.'],
      model: '跳槽到新公司如同当“职场插班生”。许多新人明明能力很强，却唯独忽略了融入团队文化而碰壁。要想尽快站稳脚跟，必须保持空杯心态虚心学习，不怕犯错、及时复盘，用靠谱的行动赢得同事信任。',
    },
  },

  {
    id: 'lesson-7',
    book: 'shang',
    number: 7,
    page: 74,
    unit: 'Chủ đề 2: Không cam chịu tầm thường (不甘平庸)',
    titleZh: '我的人生我做主。',
    titlePinyin: 'Wǒ de rénshēng wǒ zuòzhǔ.',
    titleVi: 'Tôi làm chủ cuộc đời tôi.',
    summaryVi: 'Dám lắng nghe tiếng nói bên trong mình, thoát khỏi sự sắp đặt thụ động để tự chịu trách nhiệm với lựa chọn sự nghiệp và cuộc đời.',
    vocab: mkVocab(7, [
      ['于', 'yú', 'Ư', 'giới.', 'ở, vào, đối với (văn viết)', ['毕业于', '来源于', '归功于'], '他毕业于名牌大学，却毅然辞职投身公益教育。', 'Anh ấy tốt nghiệp đại học danh tiếng nhưng kiên quyết nghỉ việc dấn thân vào giáo dục cộng đồng.'],
      ['致使', 'zhìshǐ', 'Trí sử', 'đgt.', 'dẫn đến, khiến cho (thường kết quả xấu)', ['致使计划失败', '致使延误'], '长期盲目迎合他人期待，致使他逐渐失去了对生活的热情。', 'Lâu dài chạy theo kỳ vọng người khác khiến anh dần mất đi nhiệt huyết sống.'],
      ['并非', 'bìngfēi', 'Tịnh phi', 'đgt./phó.', 'không hề là, không phải là (văn viết)', ['并非易事', '并非偶然'], '坚持走自己的路并非任性，而是深思熟虑后的担当。', 'Kiên trì đi con đường của mình không hề là bướng bỉnh mà là bản lĩnh sau khi suy xét kỹ.'],
      ['日益', 'rìyì', 'Nhật ích', 'phó.', 'ngày càng (văn viết trang trọng)', ['日益成熟', '日益凸显'], '随着社会多元化，年轻人自主择业的意识日益增强。', 'Cùng với xã hội đa nguyên, ý thức tự chọn nghề của giới trẻ ngày càng mạnh mẽ.'],
      ['担当', 'dāndāng', 'Đảm đương', 'đgt./dt.', 'dám gánh vác trách nhiệm', ['勇于担当', '有担当'], '真正的人生做主，意味着敢于为自己的每一次选择担当后果。', 'Thực sự làm chủ cuộc đời nghĩa là dám chịu trách nhiệm cho mọi lựa chọn của mình.'],
    ]),
    textParagraphs: [
      { zh: '生活中，不少人习惯按父母规划的路线按部就班地前行，生怕偏离主流轨道。长期压抑真实想法，往往致使内心日益焦虑，甚至在多年后陷入深深的迷茫。', pinyin: 'Shēnghuó zhōng, bùshǎo rén xíguàn àn fùmǔ guīhuà de lùxiàn ànbù jiùbān de qiánxíng...', vi: 'Trong cuộc sống, nhiều người quen đi theo lộ trình sắp đặt sẵn, kìm nén mong muốn thật khiến nội tâm ngày càng lo âu và lạc lối.' },
      { zh: '其实，“我的人生我做主”并非盲目叛逆，而是源于对自我的清醒认知。当你清楚自己热爱什么、擅长什么，并愿意为选择承担全部责任时，人生的方向盘才会真正握在自己手中。', pinyin: 'Qíshí, "wǒ de rénshēng wǒ zuòzhǔ" bìngfēi mángmù pànnì, érshì yuányú duì zìwǒ de qīngxǐng rènzhī.', vi: 'Thực ra "tôi làm chủ cuộc đời tôi" không hề là nổi loạn mù quáng mà bắt nguồn từ sự tự nhận thức tỉnh táo và dám chịu trách nhiệm.' },
    ],
    grammarNotes: [
      { title: '1. Giới từ 于 (yú — ở, vào, từ)', rule: 'Dùng trong văn viết sau động từ: 出生于 (sinh tại), 毕业于 (tốt nghiệp tại), 源于 (bắt nguồn từ), 致力于 (cống hiến cho).', example: '她的成功源于十年如一日的专注与坚持。' },
      { title: '2. 致使 (zhìshǐ — dẫn đến hậu quả xấu)', rule: 'Động từ văn viết, nối nguyên nhân với kết quả tiêu cực (khác với 使得 có thể dùng cho cả tốt và xấu).', example: '由于前期调研不足，致使新产品上市后销量惨淡。' },
      { title: '3. 并非 (bìngfēi — không hề là)', rule: 'Tương đương 并不是, sắc thái văn viết trang trọng, thường đi với 而是 ở vế sau.', example: '成功并非一蹴而就，而是点滴积累的结果。' },
    ],
    synonymNote: {
      pair: ['日益', '越来越'],
      common: 'Đều chỉ mức độ tăng dần theo thời gian.',
      diffA: '日益 (Nhật ích): Văn viết trang trọng, chỉ đứng trước động từ/tính từ 2 âm tiết (日益增长, 日益完善), không đi với 很/非常.',
      diffB: '越来越 (Việt lai việt): Dùng rộng rãi cả khẩu ngữ & văn viết, đi được cả từ đơn âm tiết (越来越大, 越来越好).',
    },
    extensionNote: { title: '病句类型：语序不当 (Trật tự từ sai)', desc: 'Kiểm tra vị trí liên từ 不仅/不但 (cùng chủ ngữ đặt sau chủ ngữ), trình tự thời gian hành động, và trật tự nhiều định ngữ.', extraWords: ['按部就班', '勇于担当', '清醒认知', '日益增强'] },
    exercises: {
      fillBlank: [
        { id: 'l7-fb1', wordBank: ['于', '致使', '并非', '日益', '担当'], sentence: '这次意外停电_____整条生产线被迫中断了三个小时。', answer: '致使', explanation: 'Dẫn đến hậu quả tiêu cực → 致使.' },
        { id: 'l7-fb2', wordBank: ['于', '致使', '并非', '日益', '担当'], sentence: '面对复杂局面，他挺身而出，展现出了令人敬佩的责任与_____。', answer: '担当', explanation: 'Trách nhiệm và bản lĩnh gánh vác → 担当.' },
      ],
      multipleChoice: [
        { id: 'l7-mc1', type: '词语辨析 (日益 — 越来越)', question: '随着春节临近，商场里的顾客_____多，气氛热闹极了。', options: ['日益', '越来越', '致使', '并非'], answer: 1, explanation: 'Tính từ đơn âm tiết "多" → chỉ dùng 越来越 (越来越多), không nói 日益多.' },
        { id: 'l7-mc2', type: '病句扩展 (语序不当)', question: 'Chọn câu SAI TRẬT TỰ TỪ:', options: [
          '她毕业于北京一所知名艺术院校。',
          '不仅他精通英语和法语，而且对古典音乐颇有研究。',
          '我的人生我做主并非盲目叛逆。',
          '大家自主规划职业的意识日益增强。',
        ], answer: 1, explanation: 'Hai vế cùng chủ ngữ "他", phải đặt chủ ngữ trước "不仅": "他不仅精通..."' },
      ],
      ordering: [
        { id: 'l7-ord1', chunks: ['我的人生我做主', '并非盲目叛逆', '而是源于', '对自我的清醒认知'], answer: '我的人生我做主并非盲目叛逆而是源于对自我的清醒认知', translation: 'Làm chủ cuộc đời mình không phải nổi loạn mù quáng mà bắt nguồn từ nhận thức tỉnh táo về bản thân.' },
      ],
    },
    summaryGuide: {
      points: ['Sống thụ động theo sắp đặt dễ dẫn đến lo âu, lạc lối (致使焦虑).', 'Làm chủ cuộc đời không phải nổi loạn (并非叛逆) mà là hiểu rõ bản thân và dám chịu trách nhiệm (担当).'],
      model: '一味按他人规划前行往往致使内心日益焦虑迷茫。其实，“我的人生我做主”并非盲目叛逆，而是源于清醒的自我认知与勇于担当的精神，唯有如此才能真正掌握人生方向。',
    },
  },

  {
    id: 'lesson-8',
    book: 'shang',
    number: 8,
    page: 85,
    unit: 'Chủ đề 2: Không cam chịu tầm thường (不甘平庸)',
    titleZh: '遇见原来的我',
    titlePinyin: 'Yùjiàn yuánlái de wǒ',
    titleVi: 'Gặp lại tôi của ngày xưa',
    summaryVi: 'Hành trình nhìn lại quá khứ, đối thoại với bản thân thuở ban sơ để tìm lại ước mơ thuần khiết giữa cuộc sống trưởng thành bận rộn.',
    vocab: mkVocab(8, [
      ['而言', 'éryán', 'Nhi ngôn', 'đgt.', 'nói về, xét đối với (cấu trúc 对……而言)', ['对我而言', '就目前而言'], '对我而言，那段清贫却炽热的青春永远是最珍贵的财富。', 'Đối với tôi, tuổi trẻ nghèo khó nhưng rực cháy ấy mãi là tài sản quý nhất.'],
      ['有关', 'yǒuguān', 'Hữu quan', 'đgt.', 'liên quan đến, có quan hệ với', ['与...有关', '有关部门'], '翻开旧日记本，所有与梦想有关的记忆瞬间涌上心头。', 'Mở cuốn nhật ký cũ, mọi ký ức liên quan đến ước mơ lập tức ùa về.'],
      ['不瞒你说', 'bù mán nǐ shuō', 'Bất man nhĩ thuyết', 'cụm.', 'nói thật không giấu bạn', ['不瞒你说，我当初...'], '不瞒你说，有好几次我都差点放弃了这个梦想。', 'Nói thật không giấu bạn, có mấy lần tôi suýt từ bỏ ước mơ này.'],
      ['极端', 'jíduān', 'Cực đoan', 'tt./dt.', 'cực đoan, thái quá', ['走极端', '极端天气', '极端重要'], '看待人生得失切忌走向极端，应保持平和心态。', 'Nhìn nhận được mất đời người tránh đi vào cực đoan, nên giữ tâm thế bình hòa.'],
      ['极度', 'jídù', 'Cực độ', 'phó./tt.', 'cực độ, hết sức (mức độ tâm lý/trạng thái)', ['极度疲惫', '极度兴奋'], '连续加班一个月后，他感到身心极度疲惫。', 'Sau một tháng tăng ca liên tục, anh cảm thấy thể chất tinh thần cực độ mệt mỏi.'],
    ]),
    textParagraphs: [
      { zh: '不瞒你说，工作十年后的某一天，我在整理旧书箱时翻出了大学时期的画册。看着那些略显稚嫩却充满热爱的笔触，我仿佛穿越时空，遇见了原来的自己。', pinyin: 'Bù mán nǐ shuō, gōngzuò shínián hòu de mǒu yī tiān...', vi: 'Nói thật không giấu bạn, một ngày sau 10 năm đi làm, tôi lục lại tập tranh thời đại học và như xuyên không gặp lại chính mình thuở xưa.' },
      { zh: '对忙碌的成年人而言，我们常常在追逐物质的过程中感到极度疲惫，渐渐遗忘了最初与热爱有关的初心。停下来与原来的自己对话，能帮我们找回那份纯粹的勇气与力量。', pinyin: 'Duì mánglù de chéngniánrén éryán, wǒmen chángcháng gǎndào jídù píbèi...', vi: 'Đối với người trưởng thành bận rộn, chúng ta thường cực độ mệt mỏi mà quên đi sơ tâm ban đầu. Dừng lại đối thoại với chính mình ngày xưa giúp tìm lại dũng khí thuần khiết.' },
    ],
    grammarNotes: [
      { title: '1. 对……而言 (duì... éryán — đối với... mà nói)', rule: 'Tương đương 对……来说 nhưng trang trọng hơn, dùng nhiều trong văn nghị luận HSK 6.', example: '对初学者而言，坚持每天开口朗读至关重要。' },
      { title: '2. 有关 (yǒuguān — liên quan đến)', rule: 'Dùng làm vị ngữ (与……有关) hoặc định ngữ trực tiếp trước danh từ (有关规定, 有关部门).', example: '请仔细阅读与本次考试有关的注意事项。' },
      { title: '3. 不瞒你说 (bù mán nǐ shuō — nói thật không giấu bạn)', rule: 'Cụm thành ngữ xen kẽ đầu câu để tạo sự gần gũi, mở đầu cho một lời chia sẻ chân thành.', example: '不瞒你说，刚来中国时我连点菜都要比划半天。' },
    ],
    synonymNote: {
      pair: ['极端', '极度'],
      common: 'Đều chỉ mức độ cao đến tột đỉnh.',
      diffA: '极端 (Cực đoan): Có thể làm danh từ (走极端), tính từ mang nghĩa thiên lệch/thái quá (极端做法, 极端天气).',
      diffB: '极度 (Cực độ): Chủ yếu làm phó từ bổ nghĩa cho trạng thái tâm lý/tình trạng (极度疲惫, 极度缺水, 极度恐慌), KHÔNG dùng làm danh từ.',
    },
    extensionNote: { title: '词汇扩展：反义词辨识', desc: 'Cặp từ trái nghĩa thường gặp trong HSK 6: 稚嫩 ↔ 成熟, 纯粹 ↔ 复杂, 疲惫 ↔ 充沛, 遗忘 ↔ 铭记.', extraWords: ['初心不改', '穿越时空', '极度疲惫', '走向极端'] },
    exercises: {
      fillBlank: [
        { id: 'l8-fb1', wordBank: ['而言', '有关', '不瞒你说', '极端', '极度'], sentence: '对长期在海外生活的游子_____，一碗地道家乡面便是最好的慰藉。', answer: '而言', explanation: 'Cấu trúc 对……而言.' },
        { id: 'l8-fb2', wordBank: ['而言', '有关', '不瞒你说', '极端', '极度'], sentence: '_____，我刚开始学汉语时也曾被复杂的声调难倒过。', answer: '不瞒你说', explanation: 'Nói thật không giấu bạn → 不瞒你说.' },
      ],
      multipleChoice: [
        { id: 'l8-mc1', type: '词语辨析 (极端 — 极度)', question: '在沙漠中迷路两天后，探险队员们陷入了_____干渴与疲惫之中。', options: ['极端', '极度', '而言', '有关'], answer: 1, explanation: 'Bổ nghĩa mức độ trạng thái cơ thể/tâm lý (干渴与疲惫) → chọn 极度.' },
        { id: 'l8-mc2', type: '课文理解', question: '翻出大学画册给作者带来了什么触动？', options: ['觉得自己画得不好看想扔掉', '仿佛遇见原来的自己，重新找回初心与纯粹的勇气', '决定立刻辞职回学校读书', '发现画册可以卖很多钱'], answer: 1, explanation: 'Tập tranh giúp tác giả đối thoại với chính mình ngày xưa và tìm lại sơ tâm ban đầu.' },
      ],
      ordering: [
        { id: 'l8-ord1', chunks: ['停下来', '与原来的自己对话', '能帮我们找回', '那份纯粹的勇气'], answer: '停下来与原来的自己对话能帮我们找回那份纯粹的勇气', translation: 'Dừng lại đối thoại với bản thân ngày xưa giúp ta tìm lại dũng khí thuần khiết ấy.' },
      ],
    },
    summaryGuide: {
      points: ['Tình cờ lục lại tập tranh cũ sau 10 năm đi làm, nhớ lại đam mê thời đại học.', 'Người lớn dễ mệt mỏi cực độ (极度疲惫) và quên đi sơ tâm.', 'Đối thoại với bản thân quá khứ giúp tìm lại động lực thuần khiết.'],
      model: '工作十年后，我在旧箱中翻出大学画册，仿佛遇见了充满热爱的原来的自己。对忙碌的成年人而言，在奔波中常会感到极度疲惫而遗忘初心。适时停下来回望过往，才能找回纯粹的勇气。',
    },
  },

  {
    id: 'lesson-9',
    book: 'shang',
    number: 9,
    page: 96,
    unit: 'Chủ đề 3: Xã hội nhiều màu sắc (多彩社会)',
    titleZh: '不用手机的日子',
    titlePinyin: 'Bùyòng shǒujī de rìzi',
    titleVi: 'Một ngày không sử dụng điện thoại di động',
    summaryVi: 'Thử thách 24 giờ "cai nghiện" điện thoại: từ cảm giác bồn chồn lo lắng ban đầu đến sự thư thái bất ngờ khi thực sự nhìn ngắm thế giới xung quanh.',
    vocab: mkVocab(9, [
      ['索性', 'suǒxìng', 'Sách tính', 'phó.', 'dứt khoát, thôi thì làm luôn', ['索性关机', '索性不去'], '既然总被消息打断，我索性把手机锁进了抽屉。', 'Đã hay bị tin nhắn làm phiền, tôi dứt khoát khóa luôn điện thoại vào ngăn kéo.'],
      ['干脆', 'gāncuì', 'Can thúy', 'phó./tt.', 'dứt khoát; thẳng thắn gọn lẹ', ['干脆利落', '说话干脆'], '他办事向来干脆利落，从不拖泥带水。', 'Anh ấy làm việc xưa nay dứt khoát gọn gàng, không hề lề mề.'],
      ['要命', 'yàomìng', 'Yếu mệnh', 'tt.', 'cực kỳ, chết đi được (đứng sau 得)', ['忙得要命', '急得要命'], '刚关机那两个小时，我总觉得心里慌得要命。', 'Hai tiếng đầu vừa tắt máy, tôi cứ thấy trong lòng bồn chồn kinh khủng.'],
      ['通红', 'tōnghóng', 'Thông hồng', 'tt.', 'đỏ rực, đỏ bừng', ['脸涨得通红', '烧得通红'], '傍晚散步时，我惊喜地看到夕阳把整片云层染得通红。', 'Chiều đi dạo, tôi bất ngờ thấy hoàng hôn nhuộm đỏ rực cả tầng mây.'],
      ['依赖', 'yīlài', 'Y lại', 'đgt.', 'phụ thuộc, ỷ lại', ['过度依赖手机'], '直到关机一整天，我才发觉自己对手机的依赖有多深。', 'Mãi đến khi tắt máy cả ngày tôi mới nhận ra mình phụ thuộc điện thoại sâu đến mức nào.'],
    ]),
    textParagraphs: [
      { zh: '在这个人人低头刷屏的时代，我决定来一场说走就走的“断网实验”——周末一天不用手机。起初两个小时我焦躁得要命，手指下意识摸了好几次口袋。', pinyin: 'Zài zhège rénrén dītóu shuāpíng de shídài, wǒ juédìng lái yī chǎng "duànwǎng shíyàn"...', vi: 'Trong thời đại ai cũng cúi đầu lướt màn hình, tôi quyết định thử thách một ngày không điện thoại. Hai tiếng đầu bồn chồn đến phát sốt, tay theo phản xạ sờ túi mấy lần.' },
      { zh: '后来我索性背上包去公园散步、看书。没有了弹窗打扰，我竟然完整读完半本小说，还第一次静心欣赏了把天空映得通红的晚霞。原来离开屏幕后，真实的生活如此丰盈。', pinyin: 'Hòulái wǒ suǒxìng bēishàng bāo qù gōngyuán sànbù, kànshū...', vi: 'Sau đó tôi dứt khoát đeo balo ra công viên đi dạo đọc sách. Không còn thông báo làm phiền, tôi đọc liền nửa cuốn tiểu thuyết và ngắm ráng chiều đỏ rực — hóa ra đời sống thực phong phú đến thế.' },
    ],
    grammarNotes: [
      { title: '1. Tính từ trạng thái dạng 通红 / 雪白 / 笔直 / 冰凉', rule: 'Tiền tố nhấn mạnh mức độ (通红 = đỏ rực, 雪白 = trắng như tuyết, 笔直 = thẳng tắp). Không kết hợp với 很/非常.', example: '冬天的清晨，院子里铺了一层雪白的霜。' },
      { title: '2. Cấu trúc 说 A 就 A (nói làm là làm ngay)', rule: 'Biểu thị hành động xảy ra cực nhanh, bất ngờ hoặc dứt khoát (说走就走, 说干就干, 说哭就哭).', example: '这天气真奇怪，刚才还晴空万里，说下雨就下雨。' },
      { title: '3. Hình dung từ / Động từ + 得 + 要命', rule: 'Bổ ngữ mức độ khẩu ngữ nhấn mạnh mức độ cực cao (thường mang sắc thái khó chịu hoặc mãnh liệt): 急得要命, 累得要命, 高兴得要命.', example: '没有手机的前两个小时，我心里总觉得慌得要命。' },
    ],
    synonymNote: {
      pair: ['索性', '干脆'],
      common: 'Đều có thể làm phó từ nghĩa "dứt khoát, thôi thì... luôn". VD: 既然没车了，我们索性/干脆走回去吧。',
      diffA: '索性 (Sách tính): CHỈ là phó từ (không làm tính từ).',
      diffB: '干脆 (Can thúy): Còn là tính từ nghĩa "thẳng thắn, gọn lẹ, rõ ràng". VD: 他说话很干脆 / 办事干脆利落。(Không dùng 索性)',
    },
    extensionNote: { title: '病句类型：搭配不当 (Phối hợp từ sai)', desc: 'Kiểm tra cặp chủ-vị, động-tân (VD: 提高...数量 sai → 增加数量), và cấu trúc 2 mặt vs 1 mặt (能否...是否...).', extraWords: ['说走就走', '干脆利落', '过度依赖', '低头族'] },
    exercises: {
      fillBlank: [
        { id: 'l9-fb1', wordBank: ['索性', '干脆', '要命', '通红', '依赖'], sentence: '刚跑完三千米长跑，他累得_____，一屁股坐在草地上喘气。', answer: '要命', explanation: 'Cấu trúc 累得要命 (mệt chết đi được).' },
        { id: 'l9-fb2', wordBank: ['索性', '干脆', '要命', '通红', '依赖'], sentence: '我们应该合理利用电子设备，而不是对其产生过度_____。', answer: '依赖', explanation: 'Phụ thuộc quá mức → 过度依赖.' },
      ],
      multipleChoice: [
        { id: 'l9-mc1', type: '词语辨析 (索性 — 干脆)', question: '我最欣赏小王的地方就是他做事非常_____，从不拖泥带水。', options: ['索性', '干脆', '要命', '通红'], answer: 1, explanation: 'Đứng sau phó từ mức độ "非常" làm tính từ → bắt buộc chọn 干脆.' },
        { id: 'l9-mc2', type: '病句扩展 (搭配不当)', question: 'Chọn câu MẮC LỖI phối hợp từ (搭配不当):', options: [
          '没有手机打扰，我静心读完了半本小说。',
          '这项新措施大大提高了新能源汽车的销售数量。',
          '晚霞把西边的天空映得通红。',
          '他是个说干就干的行动派。',
        ], answer: 1, explanation: '"提高" đi với 水平/效率/质量, KHÔNG đi với 数量 (phải dùng 增加/扩大销售数量).' },
      ],
      ordering: [
        { id: 'l9-ord1', chunks: ['没有了弹窗打扰', '我才发现', '离开屏幕后的真实生活', '原来如此丰盈'], answer: '没有了弹窗打扰我才发现离开屏幕后的真实生活原来如此丰盈', translation: 'Không còn thông báo làm phiền, tôi mới nhận ra cuộc sống thực ngoài màn hình phong phú biết bao.' },
      ],
    },
    summaryGuide: {
      points: ['Thử thách một ngày không dùng điện thoại: 2 tiếng đầu bồn chồn khó chịu (焦躁得要命).', 'Dứt khoát (索性) ra công viên đọc sách ngắm hoàng hôn đỏ rực (通红).', 'Nhận ra mình phụ thuộc điện thoại quá sâu và đời sống thực rất đáng trân trọng.'],
      model: '我尝试了一天不用手机的实验。起初两小时我焦躁得要命，后来索性出门去公园看书散步。没有弹窗打扰，我不仅读完了半本书，还欣赏了通红的晚霞，深刻体会到减少对屏幕的依赖才能真正感受生活之美。',
    },
  },

  {
    id: 'lesson-10',
    book: 'shang',
    number: 10,
    page: 107,
    unit: 'Chủ đề 3: Xã hội nhiều màu sắc (多彩社会)',
    titleZh: '全球化视野中的中国饮食',
    titlePinyin: 'Quánqiúhuà shìyě zhōng de Zhōngguó yǐnshí',
    titleVi: 'Thức ăn Trung Quốc trong xu thế toàn cầu hóa',
    summaryVi: 'Ẩm thực Trung Hoa lan tỏa toàn cầu nhờ sự đa dạng phong phú và khả năng biến hóa linh hoạt phù hợp khẩu vị địa phương mà vẫn giữ hồn cốt truyền thống.',
    vocab: mkVocab(10, [
      ['以至', 'yǐzhì', 'Dĩ chí', 'liên.', 'đến mức mà, tới nỗi (chỉ kết quả tự nhiên)', ['以至于', '甚至以至'], '川菜的麻辣风味深受海外食客喜爱，以至许多城市都排起了长队。', 'Vị cay tê của ẩm thực Tứ Xuyên được thực khách quốc tế yêu thích đến mức nhiều thành phố phải xếp hàng dài.'],
      ['即便', 'jíbiàn', 'Tức tiện', 'liên.', 'cho dù, ngay cả khi (văn viết = 即使)', ['即便如此', '即便...也...'], '即便身在万里之外的异国他乡，也能轻松找到地道的中餐馆。', 'Cho dù ở nơi đất khách cách vạn dặm vẫn dễ dàng tìm thấy nhà hàng Trung Hoa chuẩn vị.'],
      ['所在', 'suǒzài', 'Sở tại', 'dt.', 'nơi, chỗ; chỗ cốt lõi của vấn đề', ['魅力所在', '问题所在', '关键所在'], '讲究色香味俱全与食材调和，正是中华美食的魅力所在。', 'Cầu kỳ đủ sắc hương vị và hài hòa nguyên liệu chính là sức hút cốt lõi của ẩm thực Trung Hoa.'],
      ['凡是', 'fánshì', 'Phàm thị', 'phó.', 'phàm là, hễ là (luôn đi cùng 都)', ['凡是...都...'], '凡是品尝过正宗北京烤鸭的外国游客，几乎都赞不绝口。', 'Phàm là du khách nước ngoài từng thưởng thức vịt quay Bắc Kinh chính gốc hầu như đều khen không ngớt lời.'],
      ['融合', 'rónghé', 'Dung hợp', 'đgt.', 'hòa quyện, dung hợp', ['文化融合', '中西融合'], '在海外落地生根的中餐巧妙融合了当地食材与传统烹调技法。', 'Ẩm thực Trung Quốc ở nước ngoài khéo léo dung hợp nguyên liệu bản địa với kỹ thuật nấu truyền thống.'],
    ]),
    textParagraphs: [
      { zh: '凡是去过欧美或东南亚旅行的人，几乎都能在繁华街区看到中餐馆的招牌。从广式早茶到四川火锅，中国饮食已走出国门，以至成为世界认识中国文化最亲切的一张名片。', pinyin: 'Fánshì qùguò Ōuměi huò Dōngnányà lǚxíng de rén, jīhū dōu néng kàndào Zhōngcānguǎn de zhāopai.', vi: 'Phàm là người từng du lịch Âu Mỹ hay Đông Nam Á đều thấy biển hiệu nhà hàng Trung Hoa. Từ điểm tâm Quảng Đông đến lẩu Tứ Xuyên, ẩm thực Trung Quốc đã trở thành danh thiếp văn hóa gần gũi nhất.' },
      { zh: '即便在食材和口味迥异的异国，中餐厨师也能因地制宜进行巧妙融合。既有原汁原味的传承，又有开放包容的创新，这正是中国饮食在全球化浪潮中经久不衰的魅力所在。', pinyin: 'Jíbiàn zài shícái hé kǒuwèi jiǒngyì de yìguó, Zhōngcān chúshī yě néng qiǎomiào rónghé.', vi: 'Cho dù ở nước ngoài có khẩu vị khác biệt, đầu bếp vẫn khéo léo biến hóa hòa quyện — vừa giữ truyền thống vừa sáng tạo cởi mở, đó chính là sức hấp dẫn bền bỉ của ẩm thực Trung Hoa.' },
    ],
    grammarNotes: [
      { title: '1. 以至 (yǐzhì — đến mức mà)', rule: 'Liên từ nối nguyên nhân/quá trình với kết quả tất yếu (phân biệt với 以致 thường chỉ kết quả xấu).', example: '这道菜香气四溢，以至路过的行人纷纷驻足。' },
      { title: '2. 即便 (jíbiàn — cho dù)', rule: 'Liên từ nhượng bộ văn viết (= 即使), thường phối hợp với 也/仍然/还是 ở vế sau.', example: '即便语言不通，美食也能瞬间拉近彼此的距离。' },
      { title: '3. 所在 (suǒzài — chỗ cốt lõi / vị trí)', rule: 'Đứng sau danh từ/cụm từ: 魅力所在 (nét cuốn hút nằm ở chỗ), 原因所在 (nguyên nhân cốt lõi), 关键所在 (mấu chốt).', example: '注重细节与品质，正是这家百年老店的成功所在。' },
    ],
    synonymNote: {
      pair: ['凡是', '所有'],
      common: 'Đều biểu thị phạm vi toàn bộ không ngoại lệ.',
      diffA: '凡是 (Phàm thị): Phó từ đặt đầu câu/mệnh đề, bắt buộc phối hợp với 都 ở sau (凡是参加比赛的人都获得了纪念品). Không làm định ngữ trực tiếp trước danh từ đơn lẻ.',
      diffB: '所有 (Sở hữu): Tính từ làm định ngữ trực tiếp trước danh từ (所有的人, 所有的问题), không cần nhất thiết phải có 都.',
    },
    extensionNote: { title: '词汇扩展：地理与饮食文化词', desc: 'Cụm từ văn hóa ẩm thực: 色香味俱全, 因地制宜, 经久不衰, 原汁原味.', extraWords: ['色香味俱全', '原汁原味', '经久不衰', '赞不绝口'] },
    exercises: {
      fillBlank: [
        { id: 'l10-fb1', wordBank: ['以至', '即便', '所在', '凡是', '融合'], sentence: '_____在本次大赛中进入前十名的选手，都将获得赴华交流的机会。', answer: '凡是', explanation: 'Cấu trúc 凡是……都……' },
        { id: 'l10-fb2', wordBank: ['以至', '即便', '所在', '凡是', '融合'], sentence: '准确找到问题的症结_____，才能制定出真正有效的改革方案。', answer: '所在', explanation: 'Cụm danh từ: 症结所在 / 问题所在.' },
      ],
      multipleChoice: [
        { id: 'l10-mc1', type: '词语辨析 (凡是 — 所有)', question: '请把桌子上_____文件整理好，下午开会时要用。', options: ['凡是', '所有', '即便', '以至'], answer: 1, explanation: 'Làm định ngữ trực tiếp trước danh từ "文件" → chọn 所有.' },
        { id: 'l10-mc2', type: '课文理解', question: '中国饮食在全球化中经久不衰的魅力所在是什么？', options: ['价格比所有当地餐厅都便宜', '既有传统精髓的传承，又能因地制宜开放融合创新', '只卖火锅和烤鸭两种菜品', '完全放弃传统做法改为西餐'], answer: 1, explanation: 'Đoạn 2: vừa kế thừa tinh hoa nguyên bản vừa cởi mở hòa quyện sáng tạo.' },
      ],
      ordering: [
        { id: 'l10-ord1', chunks: ['开放包容的创新', '正是中国饮食', '在全球化浪潮中', '经久不衰的魅力所在'], answer: '开放包容的创新正是中国饮食在全球化浪潮中经久不衰的魅力所在', translation: 'Sự sáng tạo cởi mở bao dung chính là sức hút bền bỉ của ẩm thực Trung Quốc trong làn sóng toàn cầu hóa.' },
      ],
    },
    summaryGuide: {
      points: ['Ẩm thực Trung Quốc phổ biến khắp thế giới, trở thành danh thiếp văn hóa thân thiện.', 'Sức hút cốt lõi (魅力所在): vừa giữ truyền thống nguyên bản vừa dung hợp linh hoạt (融合) với địa phương.'],
      model: '凡是出国旅行的人几乎都能见到中餐馆，中国饮食已成为世界了解中国的重要名片。即便在口味迥异的异国，中餐依然既能坚守传统又善于因地制宜地融合创新，这正是其经久不衰的魅力所在。',
    },
  },

  {
    id: 'lesson-11',
    book: 'shang',
    number: 11,
    page: 116,
    unit: 'Chủ đề 3: Xã hội nhiều màu sắc (多彩社会)',
    titleZh: '我不在时，猫在干什么？',
    titlePinyin: 'Wǒ bùzài shí, māo zài gàn shénme?',
    titleVi: 'Các chú mèo làm gì khi tôi đi vắng?',
    summaryVi: 'Câu chuyện thú vị khi chủ nuôi lắp camera quan sát chú mèo lúc vắng nhà — khám phá thế giới nội tâm độc lập nhưng đầy tình cảm của loài mèo.',
    vocab: mkVocab(11, [
      ['统统', 'tǒngtǒng', 'Thống thống', 'phó.', 'tất thảy, toàn bộ sạch sành sanh', ['统统搬走', '统统打翻'], '主人一出门，调皮的小猫把桌上的纸巾统统扯了出来。', 'Chủ vừa ra khỏi cửa, chú mèo tinh nghịch lôi sạch giấy ăn trên bàn ra.'],
      ['以……为……', 'yǐ...wéi...', 'Dĩ... vi...', 'cấu trúc', 'lấy... làm..., coi... là...', ['以家为领地', '以诚为本'], '猫总是以整个客厅为自己的领地，巡视每一个角落。', 'Mèo luôn coi cả phòng khách là lãnh địa của mình, đi tuần từng ngóc ngách.'],
      ['急切', 'jíqiè', 'Cấp thiết', 'tt.', 'nóng lòng, tha thiết, khẩn thiết (tâm trạng)', ['急切盼望', '心情急切'], '透过监控画面，我看到它急切地守在门口等待我归来。', 'Qua camera tôi thấy nó nóng lòng ngồi canh trước cửa đợi tôi về.'],
      ['急忙', 'jímáng', 'Cấp mang', 'phó.', 'vội vã, hấp tấp (hành động)', ['急忙跑过来', '急忙解释'], '一听见门外有钥匙声，小猫便急忙从沙发上跳下来迎接。', 'Vừa nghe tiếng chìa khóa ngoài cửa, mèo liền vội vàng nhảy từ sofa xuống đón.'],
      ['自得其乐', 'zìdé-qílè', 'Tự đắc kỳ lạc', 'thành ngữ', 'tự tìm niềm vui cho riêng mình', ['晒着太阳自得其乐'], '就算独自在家，猫咪也能追着一束阳光自得其乐。', 'Dù ở nhà một mình, mèo vẫn có thể đuổi theo tia nắng tự vui một mình.'],
    ]),
    textParagraphs: [
      { zh: '养猫的人大概都有过好奇：白天我出门上班后，独自在家的猫咪到底在干什么？为了解开谜团，我特意在客厅装了摄像头。', pinyin: 'Yǎng māo de rén dàgài dōu yǒuguò hàoqí: báitiān wǒ chūmén shàngbān hòu, māo zài gàn shénme?', vi: 'Người nuôi mèo hẳn ai cũng từng tò mò ban ngày mình đi làm thì mèo ở nhà làm gì? Để giải đáp, tôi lắp camera ở phòng khách.' },
      { zh: '回看录像让我忍俊不禁：它先是把沙发垫统统巡视一遍，以窗台为王座晒太阳，该吃吃该睡睡，自得其乐。可到了傍晚五点半，原本高冷的它竟急切地趴在门缝边倾听脚步声——原来它一直用自己的方式默默想念着主人。', pinyin: 'Huíkàn lùxiàng ràng wǒ rěnjùn bùjīn... dào le bàngwǎn tā jìng jíqiè de pāzài ménfèng biān qīngtīng jiǎobùshēng.', vi: 'Xem lại video khiến tôi bật cười: ban ngày nó đi tuần khắp nhà, phơi nắng, đến giờ thì ăn ngủ tự vui một mình; nhưng cứ 5h30 chiều lại nóng lòng nằm sát khe cửa lắng nghe tiếng bước chân — hóa ra nó vẫn âm thầm nhớ chủ.' },
    ],
    grammarNotes: [
      { title: '1. Phó từ 统统 (tǒngtǒng — toàn bộ, tất thảy)', rule: 'Dùng trước động từ, nhấn mạnh gom hết tất cả không chừa một cái nào (thiên về khẩu ngữ sinh động).', example: '临走前他把旧资料统统整理装箱寄回了老家。' },
      { title: '2. Cấu trúc 以 A 为 B (lấy A làm B)', rule: 'Cấu trúc văn viết cực phổ biến HSK 6: 以人为本, 以和为贵, 以大局为重.', example: '企业经营应当以消费者体验为核心。' },
      { title: '3. Khẩu ngữ 该干吗干吗 (việc ai nấy làm / tới lúc làm gì thì cứ làm)', rule: 'Biểu thị cứ tiếp tục theo nếp bình thường, không bị xáo trộn.', example: '外面虽然下着雨，猫却不受影响，照样该干吗干吗。' },
    ],
    synonymNote: {
      pair: ['急切', '急忙'],
      common: 'Đều có sắc thái gấp gáp, nôn nóng.',
      diffA: '急切 (Cấp thiết): Tính từ miêu tả TÂM TRẠNG mong mỏi tha thiết (心情急切, 急切盼望). Làm được định ngữ và vị ngữ.',
      diffB: '急忙 (Cấp mang): Phó từ miêu tả HÀNH ĐỘNG vội vàng gấp gáp (急忙起身, 急忙赶去). Chỉ làm trạng ngữ trước động từ.',
    },
    extensionNote: { title: '病句类型：表意不明 (Diễn đạt mơ hồ, dễ hiểu nhầm)', desc: 'Tránh đại từ nhân xưng "他/她" không rõ chỉ ai khi có 2 người, hoặc cấu trúc gây 2 cách hiểu.', extraWords: ['自得其乐', '忍俊不禁', '以……为……', '高冷'] },
    exercises: {
      fillBlank: [
        { id: 'l11-fb1', wordBank: ['统统', '急切', '急忙', '自得其乐'], sentence: '听到门铃响，妈妈放下手里的锅铲，_____跑去开门。', answer: '急忙', explanation: 'Hành động vội vã chạy ra mở cửa → phó từ 急忙.' },
        { id: 'l11-fb2', wordBank: ['统统', '急切', '急忙', '自得其乐'], sentence: '考完试一走出考场，大家都把之前的紧张情绪_____抛到了脑后。', answer: '统统', explanation: 'Quẳng sạch toàn bộ căng thẳng → 统统.' },
      ],
      multipleChoice: [
        { id: 'l11-mc1', type: '词语辨析 (急切 — 急忙)', question: '灾区群众正以十分_____的心情等待救援物资的到来。', options: ['急忙', '急切', '统统', '凡是'], answer: 1, explanation: 'Đứng làm định ngữ trước "的心情" (tâm trạng nóng lòng) → chọn 急切.' },
        { id: 'l11-mc2', type: '课文理解', question: '监控录像让作者发现了猫咪的哪一面？', options: ['猫咪整天都在破坏家具', '白天自得其乐，傍晚却会急切地在门口等主人回家', '猫咪白天完全不睡觉', '猫咪非常害怕摄像头'], answer: 1, explanation: 'Ban ngày mèo tự vui, nhưng cứ gần giờ tan làm lại nóng lòng nằm sát cửa đợi chủ.' },
      ],
      ordering: [
        { id: 'l11-ord1', chunks: ['原来高冷的小猫', '一直用自己的方式', '在门口默默地', '等待主人回家'], answer: '原来高冷的小猫一直用自己的方式在门口默默地等待主人回家', translation: 'Hóa ra chú mèo tưởng lạnh lùng ấy vẫn luôn âm thầm đợi chủ về theo cách riêng.' },
      ],
    },
    summaryGuide: {
      points: ['Chủ nuôi lắp camera xem mèo làm gì lúc mình đi làm.', 'Ban ngày mèo tự do ăn ngủ, phơi nắng tự vui (自得其乐).', 'Gần giờ tan làm lại nóng lòng nằm sát cửa nghe tiếng bước chân — mèo vẫn rất tình cảm với chủ.'],
      model: '为了知道上班后猫在家干什么，我装了摄像头。录像显示它白天把客厅巡视一遍，晒太阳自得其乐；可一到傍晚，它就急切地趴在门边听脚步声，原来高冷的猫咪也在默默想念主人。',
    },
  },

  {
    id: 'lesson-12',
    book: 'shang',
    number: 12,
    page: 126,
    unit: 'Chủ đề 3: Xã hội nhiều màu sắc (多彩社会)',
    titleZh: '我们都爱白噪音。',
    titlePinyin: 'Wǒmen dōu ài bái zàoyīn.',
    titleVi: 'Chúng ta đều yêu tiếng ồn trắng.',
    summaryVi: 'Giải mã khoa học vì sao tiếng mưa rơi, sóng biển, tiếng quạt quay (tiếng ồn trắng) lại giúp người hiện đại dễ ngủ và tập trung học tập hơn.',
    vocab: mkVocab(12, [
      ['不妨', 'bùfáng', 'Bất phương', 'phó.', 'chẳng ngại gì, cứ thử... xem sao', ['不妨一试', '你不妨听听'], '晚上失眠睡不着时，你不妨放一段雨声白噪音试试。', 'Tối mất ngủ bạn cứ thử bật một đoạn tiếng mưa ồn trắng xem sao.'],
      ['务必', 'wùbì', 'Vụ tất', 'phó.', 'nhất định phải, nhớ kỹ phải', ['务必注意', '务必调低音量'], '戴耳机听白噪音助眠时，务必将音量控制在安全范围内。', 'Khi đeo tai nghe tiếng ồn trắng dễ ngủ, nhất định phải chỉnh âm lượng ở mức an toàn.'],
      ['鉴于', 'jiànyú', 'Giám ư', 'giới.', 'xét thấy, căn cứ vào', ['鉴于此', '鉴于现代人失眠多发'], '鉴于都市人普遍存在睡眠困扰，白噪音助眠应用越来越受欢迎。', 'Xét thấy người đô thị phổ biến bị rối loạn giấc ngủ, ứng dụng tiếng ồn trắng ngày càng được ưa chuộng.'],
      ['不得已', 'bùdéyǐ', 'Bất đắc dĩ', 'tt./đgt.', 'bất đắc dĩ, không còn cách nào khác', ['迫不得已', '万不得已'], '在嘈杂的咖啡馆里，他不得已戴上降噪耳机开启了白噪音。', 'Trong quán cà phê ồn ào, anh bất đắc dĩ phải đeo tai nghe chống ồn bật tiếng ồn trắng.'],
      ['屏障', 'píngzhàng', 'Bình chướng', 'dt.', 'bức tường chắn, rào chắn bảo vệ', ['声音屏障', '生态屏障'], '均匀舒缓的白噪音能形成一道声音屏障，屏蔽突发噪音的干扰。', 'Tiếng ồn trắng đều đặn tạo thành bức màn âm thanh che chắn các tạp âm đột ngột.'],
    ]),
    textParagraphs: [
      { zh: '窗外细密的雨声、海浪拍岸的节拍，或是老风扇均匀的转动声——这些频谱均匀的“白噪音”，为何总能让人迅速平静下来？科学家解释，白噪音像一道柔和的声音屏障，能有效掩盖环境中突如其来的尖锐杂音。', pinyin: 'Zhèxiē pínpǔ jūnyún de "bái zàoyīn", wèihé zǒng néng ràng rén xùnsù píngjìng xiàlái?', vi: 'Tiếng mưa rơi, sóng vỗ hay quạt quay đều đặn — những "tiếng ồn trắng" này như bức màn âm thanh dịu nhẹ che lấp tạp âm đột ngột giúp não bộ nhanh chóng bình tĩnh.' },
      { zh: '鉴于现代人工作压力大、容易分心，当你失眠或难以专注时，不妨借助白噪音来营造安心的氛围。不过专家也提醒，长期使用耳机时务必控制好音量与时长，以免损伤听力。', pinyin: 'Jiànyú xiàndàirén gōngzuò yālì dà, dāng nǐ shīmián shí bùfáng jièzhù bái zàoyīn...', vi: 'Xét thấy người hiện đại áp lực cao dễ mất tập trung, lúc mất ngủ bạn cứ thử dùng tiếng ồn trắng; nhưng nhất định phải kiểm soát âm lượng và thời lượng để bảo vệ thính lực.' },
    ],
    grammarNotes: [
      { title: '1. 不妨 (bùfáng — cứ thử... xem, chẳng hại gì)', rule: 'Phó từ dùng để đưa ra lời khuyên nhẹ nhàng, lịch sự.', example: '既然两种方法各有利弊，我们不妨先做个小规模测试。' },
      { title: '2. 务必 (wùbì — nhất thiết phải, nhất định phải)', rule: 'Phó từ văn viết mang sắc thái nhắc nhở nghiêm túc, hay dùng trong thông báo, hướng dẫn.', example: '出发前务必检查护照和签证是否带齐。' },
      { title: '3. 鉴于 (jiànyú — xét thấy)', rule: 'Giới từ đặt đầu câu nêu bối cảnh/căn cứ cho quyết định ở vế sau.', example: '鉴于目前交通拥堵，会议决定推迟半小时开始。' },
    ],
    synonymNote: {
      pair: ['不得已', '不得不'],
      common: 'Đều chỉ tình huống bị ép buộc không còn lựa chọn khác.',
      diffA: '不得已 (Bất đắc dĩ): Có thể dùng độc lập làm vị ngữ, bổ ngữ hoặc định ngữ (万不得已的情况下 / 实在不得已才这样做).',
      diffB: '不得不 (Bất đắc bất): Chỉ đứng trước động từ làm trạng ngữ (不得不承认, 不得不取消), KHÔNG đứng một mình.',
    },
    extensionNote: { title: '词汇扩展：词语搭配', desc: 'Cụm từ cố định: 声音屏障 (rào chắn âm thanh), 掩盖杂音 (che lấp tạp âm), 缓解焦虑, 控制音量.', extraWords: ['声音屏障', '迫不得已', '务必注意', '不妨一试'] },
    exercises: {
      fillBlank: [
        { id: 'l12-fb1', wordBank: ['不妨', '务必', '鉴于', '不得已', '屏障'], sentence: '_____近期流感高发，学校建议同学们在室内保持通风。', answer: '鉴于', explanation: 'Xét thấy tình hình gần đây → 鉴于.' },
        { id: 'l12-fb2', wordBank: ['不妨', '务必', '鉴于', '不得已', '屏障'], sentence: '请各位考生_____在开考前三十分钟到达考场候考。', answer: '务必', explanation: 'Nhắc nhở nghiêm túc trong thông báo → 务必.' },
      ],
      multipleChoice: [
        { id: 'l12-mc1', type: '词语辨析 (不得已 — 不得不)', question: '如果不是到了万_____的地步，他绝不会开口向朋友借钱。', options: ['不得不', '不得已', '不妨', '务必'], answer: 1, explanation: 'Cụm cố định "万不得已" (bất đắc dĩ cùng đường) → chọn 不得已.' },
        { id: 'l12-mc2', type: '课文理解', question: '白噪音之所以能帮助人们平静和入睡，主要原理是什么？', options: ['它能完全消除房间里所有声音', '它形成均匀的声音屏障，掩盖突发尖锐杂音的干扰', '它的音量比普通音乐大得多', '它能直接改变人的大脑结构'], answer: 1, explanation: 'Đoạn 1: tạo lớp màng âm thanh đều đặn giúp che lấp tạp âm đột ngột.' },
      ],
      ordering: [
        { id: 'l12-ord1', chunks: ['长期使用耳机听白噪音时', '务必控制好', '音量与时长', '以免损伤听力'], answer: '长期使用耳机听白噪音时务必控制好音量与时长以免损伤听力', translation: 'Khi đeo tai nghe tiếng ồn trắng lâu dài, nhất định phải kiểm soát âm lượng và thời lượng kẻo hại thính giác.' },
      ],
    },
    summaryGuide: {
      points: ['Tiếng ồn trắng (mưa rơi, sóng biển) có tần số đều tạo thành bức màn âm thanh (声音屏障) che lấp tạp âm đột ngột.', 'Rất hữu ích cho người hiện đại khi mất ngủ hoặc cần tập trung (不妨一试), nhưng nhất định phải giữ âm lượng an toàn (务必).'],
      model: '雨声、海浪等白噪音能形成柔和的声音屏障，掩盖突发杂音让人平静。鉴于现代人压力大，失眠或分心时不妨借助白噪音放松，但使用耳机时务必控制音量和时长，以免损伤听力。',
    },
  },

  {
    id: 'lesson-13',
    book: 'shang',
    number: 13,
    page: 136,
    unit: 'Chủ đề 4: Đi khắp thế giới (走遍天下)',
    titleZh: '从旅游指南看世事变迁',
    titlePinyin: 'Cóng lǚyóu zhǐnán kàn shìshì biànqiān',
    titleVi: 'Nhìn thế sự đổi thay qua trang sách cẩm nang du lịch',
    summaryVi: 'So sánh những cuốn sách cẩm nang du lịch giấy xưa kia với ứng dụng bản đồ số ngày nay để thấy tốc độ thay đổi chóng mặt của thế giới và ngành du lịch.',
    vocab: mkVocab(13, [
      ['便于', 'biànyú', 'Tiện ư', 'đgt.', 'thuận tiện cho việc...', ['便于携带', '便于查询'], '电子旅游指南体积小、更新快，极大便于游客随时查询路线。', 'Cẩm nang du lịch điện tử nhỏ gọn cập nhật nhanh, cực kỳ thuận tiện cho du khách tra tuyến đường.'],
      ['犹如', 'yóurú', 'Do như', 'đgt.', 'hệt như, tựa như (văn viết)', ['犹如一面镜子', '犹如仙境'], '一本本不同年代的旅游指南，犹如记录时代变迁的历史镜子。', 'Từng cuốn cẩm nang du lịch qua các thời kỳ tựa như tấm gương lịch sử ghi lại sự đổi thay thời đại.'],
      ['一向', 'yīxiàng', 'Nhất hướng', 'phó.', 'xưa nay vẫn luôn (từ trước tới nay không đổi)', ['一向准时', '一向热爱旅行'], '他一向喜欢收集各地的旧版纸质旅行地图。', 'Anh ấy xưa nay vẫn luôn thích sưu tầm bản đồ du lịch giấy bản cũ các vùng miền.'],
      ['一度', 'yīdù', 'Nhất độ', 'phó.', 'đã từng có một thời gian (nay có thể đã khác)', ['一度盛行', '一度中断'], '纸质旅游攻略曾一度风靡全球，如今却逐渐被手机应用取代。', 'Sách cẩm nang giấy từng một thời thịnh hành toàn cầu, nay dần bị ứng dụng điện thoại thay thế.'],
      ['变迁', 'biànqiān', 'Biến thiên', 'đgt./dt.', 'sự đổi thay, biến chuyển (thời đại, lịch sử)', ['世事变迁', '时代变迁'], '翻看三十年前的旅行手册，能清晰感受到城市的巨大变迁。', 'Lật xem sổ tay du lịch 30 năm trước có thể cảm nhận rõ rệt sự đổi thay to lớn của thành phố.'],
    ]),
    textParagraphs: [
      { zh: '和过去厚重的纸质旅游指南相比，如今装在手机里的智能导航不仅便于携带，还能实时更新餐厅评分与交通路况。曾经一度人手一册的纸质攻略，正在淡出年轻背包客的视野。', pinyin: 'Hé guòqù hòuzhòng de zhǐzhì lǚyóu zhǐnán xiāngbǐ, rújīn de zhìnéng dǎoháng bùjǐn biànyú xiédài...', vi: 'So với sách cẩm nang giấy dày cộp ngày xưa, ứng dụng chỉ đường thông minh ngày nay vừa tiện mang theo vừa cập nhật thời gian thực.' },
      { zh: '然而，翻开那些泛黄的旧指南，字里行间犹如一幅幅凝固的时代画卷：消失的老车站、改建的胡同、物价的涨跌，都在静静诉说着几十年来的世事变迁。', pinyin: 'Fānkāi nàxiē fànhuáng de jiù zhǐnán, zìlǐ hángjiān yóurú yī fúfú nínggù de shídài huàjuàn.', vi: 'Tuy nhiên, mở những cuốn cẩm nang ố vàng ấy ra, từng dòng chữ tựa như bức tranh thời đại lắng đọng kể lại bao đổi thay thế sự.' },
    ],
    grammarNotes: [
      { title: '1. 便于 (biànyú — thuận tiện cho)', rule: 'Động từ văn viết, theo sau là động từ 2 âm tiết: 便于理解, 便于保存, 便于管理.', example: '文章分条列举要点，非常便于读者快速抓住重点。' },
      { title: '2. 犹如 (yóurú — tựa như, giống như)', rule: 'Từ so sánh văn viết trang trọng (= 好像), hay dùng trong văn miêu tả.', example: '秋夜的湖面平静无波，犹如一面巨大的银镜。' },
      { title: '3. 和……相比 (so với...)', rule: 'Cấu trúc đặt đầu câu để đối chiếu sự khác biệt giữa hai đối tượng.', example: '和十年前相比，高铁让跨省旅行节省了一半以上时间。' },
    ],
    synonymNote: {
      pair: ['一向', '一度'],
      common: 'Đều là phó từ chỉ thời gian liên quan đến quá khứ.',
      diffA: '一向 (Nhất hướng): Từ trước tới nay VẪN LUÔN như vậy (liên tục đến hiện tại). VD: 他一向待人诚恳。',
      diffB: '一度 (Nhất độ): Đã từng có MỘT THỜI GIAN như vậy trong quá khứ (nhấn mạnh hiện tại đã thay đổi). VD: 这家老厂曾一度濒临倒闭，如今却焕发新生。',
    },
    extensionNote: { title: '病句类型：逻辑不通 (Sai logic)', desc: 'Kiểm tra mâu thuẫn ngữ nghĩa, phủ định kép sai (防止...不再), giảm đi số lần (下降了两倍 → sai), hay bao hàm lẫn nhau.', extraWords: ['世事变迁', '人手一册', '便于携带', '风靡全球'] },
    exercises: {
      fillBlank: [
        { id: 'l13-fb1', wordBank: ['便于', '犹如', '一向', '一度', '变迁'], sentence: '将常用资料按主题分类整理，_____日后快速检索。', answer: '便于', explanation: 'Thuận tiện cho việc tra cứu → 便于检索.' },
        { id: 'l13-fb2', wordBank: ['便于', '犹如', '一向', '一度', '变迁'], sentence: '这座古桥历经百年风霜，见证了沿岸水乡的沧桑_____。', answer: '变迁', explanation: 'Chứng kiến sự đổi thay dâu bể → 沧桑变迁.' },
      ],
      multipleChoice: [
        { id: 'l13-mc1', type: '词语辨析 (一向 — 一度)', question: '这座小镇曾_____因矿产枯竭而衰落，但转型生态旅游后又重新热闹起来。', options: ['一向', '一度', '便于', '犹如'], answer: 1, explanation: 'Từng suy thoái một thời gian trong quá khứ nhưng nay đã thay đổi → chọn 一度.' },
        { id: 'l13-mc2', type: '课文理解', question: '作者为什么依然珍视泛黄的旧版纸质旅游指南？', options: ['因为手机在国外不能使用', '因为旧指南犹如历史画卷，记录着时代的世事变迁', '因为旧指南比手机应用更新更快', '因为旧指南的价格很便宜'], answer: 1, explanation: 'Đoạn 2: sách cũ như bức tranh thời đại ghi lại sự đổi thay của phố xá và vật giá.' },
      ],
      ordering: [
        { id: 'l13-ord1', chunks: ['和厚重的纸质指南相比', '电子导航不仅便于携带', '还能实时更新', '各地的交通路况'], answer: '和厚重的纸质指南相比电子导航不仅便于携带还能实时更新各地的交通路况', translation: 'So với sách cẩm nang giấy dày cộp, chỉ đường điện tử vừa tiện mang theo vừa cập nhật giao thông thời gian thực.' },
      ],
    },
    summaryGuide: {
      points: ['So với cẩm nang giấy từng thịnh hành một thời (一度), ứng dụng điện tử tiện mang theo và cập nhật tức thì (便于).', 'Nhưng sách cẩm nang cũ vẫn tựa như tấm gương thời đại (犹如) lưu giữ ký ức thế sự đổi thay (世事变迁).'],
      model: '和纸质指南相比，现代手机导航便于携带且信息实时更新，使曾一度流行的纸质攻略逐渐淡出。但旧版旅游指南犹如时代画卷，静静记录着城市风貌与世事变迁，依然具有独特价值。',
    },
  },

  {
    id: 'lesson-14',
    book: 'shang',
    number: 14,
    page: 147,
    unit: 'Chủ đề 4: Đi khắp thế giới (走遍天下)',
    titleZh: '背着电饭锅拍北极',
    titlePinyin: 'Bēizhe diànfànguō pāi Běijí',
    titleVi: 'Vác nồi cơm điện đi chụp ảnh Bắc Cực',
    summaryVi: 'Câu chuyện dí dỏm và đầy nghị lực về nhiếp ảnh gia Trung Quốc vác cả nồi cơm điện sang vùng cực băng giá để tiết kiệm chi phí, giữ sức khỏe và ghi lại những khung hình Bắc Cực tuyệt đẹp.',
    vocab: mkVocab(14, [
      ['难以', 'nányǐ', 'Nan dĩ', 'phó.', 'khó mà, khó có thể', ['难以置信', '难以想象', '难以忍受'], '北极圈内零下三十度的严寒，是常人难以想象的考验。', 'Cái lạnh âm 30 độ ở vòng Bắc Cực là thử thách người thường khó mà tưởng tượng nổi.'],
      ['免得', 'miǎnde', 'Miễn đắc', 'liên.', 'kẻo, để tránh', ['免得着凉', '免得吃不惯'], '他特意背了个迷你电饭锅，免得在野外吃不惯冷餐伤了胃。', 'Anh cố ý vác theo nồi cơm điện mini kẻo ra thực địa ăn đồ nguội không quen hại dạ dày.'],
      ['鼓动', 'gǔdòng', 'Cổ động', 'đgt.', 'xúi giục, kích động, rủ rê lôi kéo (trung tính/tiêu cực)', ['在朋友鼓动下', '鼓动大家'], '在几位摄影发烧友的鼓动下，他决定踏上北极探险之旅。', 'Dưới sự rủ rê lôi kéo của vài người mê nhiếp ảnh, anh quyết định lên đường thám hiểm Bắc Cực.'],
      ['鼓励', 'gǔlì', 'Cổ lệ', 'đgt.', 'khích lệ, động viên (tích cực)', ['互相鼓励', '鼓励创新'], '每当遇到暴风雪想放弃时，队友们总会互相鼓励坚持下去。', 'Mỗi khi gặp bão tuyết muốn bỏ cuộc, đồng đội lại động viên nhau kiên trì tiếp.'],
      ['震撼', 'zhènhàn', 'Chấn hám', 'đgt.', 'chấn động mạnh mẽ, lay động tâm hồn', ['令人震撼', '心灵震撼'], '当绚丽的极光划破夜空时，所有人都被大自然的壮美深深震撼。', 'Khi cực quang rực rỡ xé toạc bầu trời đêm, ai nấy đều bị vẻ tráng lệ của thiên nhiên làm chấn động.'],
    ]),
    textParagraphs: [
      { zh: '去北极拍摄冰川与极光，听起来浪漫非凡，实际条件却艰苦得难以想象。为了能吃上一口热乎饭、免得在极寒环境下体力透支，这位摄影师竟背着一只小电饭锅踏上了征程。', pinyin: 'Qù Běijí pāishè bīngchuān yǔ jíguāng, shíjì tiáojiàn què jiānkǔ de nányǐ xiǎngxiàng...', vi: 'Đi Bắc Cực chụp sông băng và cực quang nghe thật lãng mạn nhưng thực tế gian khổ khó tưởng. Để có bữa cơm nóng kẻo kiệt sức giữa băng giá, nhiếp ảnh gia này đã vác cả chiếc nồi cơm điện nhỏ lên đường.' },
      { zh: '一路上，他顶着刺骨寒风，拍下了一张张令人震撼的极地大片。在恶劣天气里，正是那一锅热气腾腾的白米饭和队友间的不断鼓励，支撑着他完成了这场难忘的视觉盛宴。', pinyin: 'Zhèng shì nà yī guō rèqì téngténg de báimǐfàn hé duìyǒu jiān de gǔlì, zhīchēng zhe tā wánchéng le zhè chǎng shìjué shèngyàn.', vi: 'Chính nồi cơm trắng nóng hổi và lời động viên của đồng đội đã nâng đỡ anh vượt qua gió rét, chụp nên từng bức ảnh cực địa chấn động lòng người.' },
    ],
    grammarNotes: [
      { title: '1. Lặp lại cụm số lượng từ (一张张 / 一座座 / 一阵阵)', rule: 'Nhấn mạnh số lượng nhiều và tạo cảm giác sống động, nối tiếp nhau (一张张照片, 一座座冰山).', example: '看着镜头里一张张珍贵的照片，一路的辛劳瞬间烟消云散。' },
      { title: '2. 难以 (nányǐ — khó mà)', rule: 'Phó từ văn viết đứng trước động từ 2 âm tiết: 难以置信, 难以理解, 难以忘怀.', example: '极光在漆黑夜空中舞动的奇景，令人终身难以忘怀。' },
      { title: '3. 免得 (miǎnde — kẻo)', rule: 'Nối biện pháp ở vế 1 với kết quả xấu muốn tránh ở vế 2.', example: '给相机套上防寒保护套，免得低温导致电池瞬间耗尽。' },
    ],
    synonymNote: {
      pair: ['鼓动', '鼓励'],
      common: 'Đều có nghĩa dùng lời nói thúc đẩy người khác hành động.',
      diffA: '鼓动 (Cổ động): Rủ rê, kích động, lôi kéo (trung tính hoặc mang sắc thái tiêu cực "xúi giục"). VD: 鼓动大家闹事 / 在朋友鼓动下去蹦极。',
      diffB: '鼓励 (Cổ lệ): Luôn mang nghĩa TÍCH CỰC "động viên, khích lệ tinh thần vượt khó". VD: 鼓励孩子勇敢尝试。',
    },
    extensionNote: { title: '词汇扩展：反义词', desc: 'Các cặp từ trái nghĩa hay gặp: 严寒 ↔ 酷暑, 艰苦 ↔ 舒适, 鼓舞 ↔ 打击.', extraWords: ['难以置信', '热气腾腾', '令人震撼', '视觉盛宴'] },
    exercises: {
      fillBlank: [
        { id: 'l14-fb1', wordBank: ['难以', '免得', '鼓动', '鼓励', '震撼'], sentence: '出发前记得给备用电池充好电，_____关键时刻拍不到精彩画面。', answer: '免得', explanation: 'Kẻo lúc quan trọng hết pin → 免得.' },
        { id: 'l14-fb2', wordBank: ['难以', '免得', '鼓动', '鼓励', '震撼'], sentence: '站在奔腾不息的瀑布脚下，大自然的磅礴气势让人深受_____。', answer: '震撼', explanation: 'Bị lay động chấn động sâu sắc → 深受震撼.' },
      ],
      multipleChoice: [
        { id: 'l14-mc1', type: '词语辨析 (鼓动 — 鼓励)', question: '老师始终以温和而坚定的话语_____学生敢于质疑、大胆创新。', options: ['鼓动', '鼓励', '免得', '难以'], answer: 1, explanation: 'Động viên khích lệ mang nghĩa tích cực giáo dục → chọn 鼓励.' },
        { id: 'l14-mc2', type: '课文理解', question: '摄影师为什么特意背着电饭锅去北极？', options: ['为了在当地把电饭锅卖掉赚钱', '为了在极寒环境下能吃上热乎饭，免得体力透支', '因为北极酒店禁止使用任何电器', '因为电饭锅可以当三脚架用'], answer: 1, explanation: 'Để có cơm nóng ăn giữ sức trong điều kiện cực lạnh.' },
      ],
      ordering: [
        { id: 'l14-ord1', chunks: ['正是热气腾腾的米饭', '和队友的鼓励', '支撑着他拍下了', '一张张震撼的极地大片'], answer: '正是热气腾腾的米饭和队友的鼓励支撑着他拍下了一张张震撼的极地大片', translation: 'Chính nồi cơm nóng hổi và lời động viên đồng đội đã nâng đỡ anh chụp nên những bức ảnh cực địa chấn động.' },
      ],
    },
    summaryGuide: {
      points: ['Điều kiện chụp ảnh ở Bắc Cực khắc nghiệt khó tưởng (难以想象).', 'Nhiếp ảnh gia vác nồi cơm điện mini để ăn cơm nóng giữ sức (免得体力透支).', 'Nhờ sự kiên trì và động viên (鼓励), anh đã ghi lại những tác phẩm cực địa chấn động (震撼).'],
      model: '北极拍摄条件艰苦得难以想象。为了能吃上热乎饭、免得在严寒中体力透支，摄影师特意背着电饭锅出发。凭借热米饭与队友的鼓励，他克服困难拍下了一张张令人震撼的极地大片。',
    },
  },

  {
    id: 'lesson-15',
    book: 'shang',
    number: 15,
    page: 156,
    unit: 'Chủ đề 4: Đi khắp thế giới (走遍天下)',
    titleZh: '山脉上的雕刻',
    titlePinyin: 'Shānmài shàng de diāokè',
    titleVi: 'Các tác phẩm điêu khắc trên dãy núi',
    summaryVi: 'Chiêm ngưỡng kỳ quan điêu khắc vĩ đại tạc thẳng vào vách núi đá — kết tinh của thiên nhiên hùng vĩ và ý chí bền bỉ qua nhiều thế hệ nghệ nhân.',
    vocab: mkVocab(15, [
      ['时而', 'shí\'ér', 'Thời nhi', 'phó.', 'lúc thì... lúc thì... (luôn đi thành cặp 时而……时而……)', ['时而高亢，时而低沉'], '山间云雾缭绕，远处的岩雕时而隐没，时而清晰显现。', 'Mây mù giăng kín núi, bức điêu khắc đá lúc ẩn lúc hiện.'],
      ['不禁', 'bùjīn', 'Bất cấm', 'phó.', 'không kìm được, bất giác', ['不禁赞叹', '不禁落泪'], '仰望绝壁上宏伟的巨型石像，游人无不禁心生敬畏。', 'Ngước nhìn tượng đá khổng lồ trên vách dựng đứng, du khách bất giác nảy sinh lòng kính phục.'],
      ['无不', 'wúbù', 'Vô bất', 'phó.', 'không ai không, thảy đều (phủ định kép nhấn mạnh 100%)', ['无不惊叹', '无不感动'], '亲眼目睹这座山脉奇观的人，无不为工匠的毅力所折服。', 'Những ai tận mắt chứng kiến kỳ quan núi đá này không ai là không khâm phục nghị lực của nghệ nhân.'],
      ['拥有', 'yōngyǒu', 'Ủng hữu', 'đgt.', 'sở hữu, có (tài sản, danh tiếng, lãnh thổ, lượng lớn...)', ['拥有丰富资源', '拥有悠久历史'], '这片山谷拥有得天独厚的花岗岩地质条件。', 'Thung lũng này sở hữu điều kiện địa chất đá hoa cương ưu đãi hiếm có.'],
      ['具有', 'jùyǒu', 'Cụ hữu', 'đgt.', 'có, mang tính (đặc điểm, ý nghĩa, giá trị trừu tượng)', ['具有重要意义', '具有艺术价值'], '这些跨越时代的山体雕刻具有极高的历史与艺术价值。', 'Những tác phẩm điêu khắc trên núi vượt thời đại này mang giá trị lịch sử và nghệ thuật cực cao.'],
    ]),
    textParagraphs: [
      { zh: '在陡峭的悬崖绝壁上开凿巨型雕刻，是一项跨越数十年甚至两代人的浩大工程。山间气候多变，狂风时而呼啸而过，浓雾时而笼罩山峰，施工难度超乎想象。', pinyin: 'Zài dǒuqiào de xuányá juébì shàng kāizáo jùxíng diāokè, shì yī xiàng kuàyuè shùshí nián de hàodà gōngchéng.', vi: 'Chạm khắc tượng khổng lồ trên vách đá cheo leo là công trình vĩ đại kéo dài hàng chục năm, vượt qua gió rít mây mù biến đổi khôn lường.' },
      { zh: '然而当雄伟的雕像最终矗立于群山之巅，每一位仰望它的访客都不禁屏住呼吸，无不惊叹于人类不屈的创造力。这些石刻不仅拥有震撼的视觉规模，更具有永恒的精神象征意义。', pinyin: 'Měi yī wèi yǎngwàng tā de fǎngkè dōu bùjīn bǐngzhù hūxī, wúbù jīngtàn yú rénlèi bùqū de chuàngzàolì.', vi: 'Khi tượng đài sừng sững trên đỉnh núi, mọi du khách đều bất giác nín thở, không ai không kinh ngạc trước sức sáng tạo bất khuất của con người.' },
    ],
    grammarNotes: [
      { title: '1. 时而……时而…… (lúc thì... lúc thì...)', rule: 'Biểu thị hai trạng thái hoặc hiện tượng liên tục luân phiên thay đổi.', example: '他的画风时而豪放洒脱，时而细腻含蓄。' },
      { title: '2. 不禁 (bùjīn — bất giác, không kìm được)', rule: 'Phó từ văn viết đứng trước động từ cảm xúc (不禁笑了起来, 不禁感叹).', example: '听完这段感人至深的往事，大家都不禁红了眼眶。' },
      { title: '3. 无不 (wúbù — không ai/cái nào không)', rule: 'Phủ định kép nhấn mạnh toàn bộ 100%, dùng trong văn viết trang trọng.', example: '这座博物馆的每一件展品无不凝聚着先人的智慧。' },
    ],
    synonymNote: {
      pair: ['拥有', '具有'],
      common: 'Đều là động từ văn viết mang nghĩa "có".',
      diffA: '拥有 (Ủng hữu): Sở hữu cái cụ thể hoặc quy mô lớn (tài sản, dân số, tài nguyên, đội ngũ, quyền lực). VD: 拥有百万读者 / 拥有丰富矿产。',
      diffB: '具有 (Cụ hữu): Mang tính chất, đặc điểm, ý nghĩa, giá trị trừu tượng. VD: 具有重要意义 / 具有挑战性 / 具有独创精神。',
    },
    extensionNote: { title: '病句类型：成分冗余 (Dư thừa thành phần)', desc: 'Tránh các cụm lặp nghĩa kinh điển: 亲眼目睹 (→ 目睹), 悬殊很大 (→ 悬殊), 忍俊不禁地笑 (→ 忍俊不禁), 凯旋归来 (→ 凯旋).', extraWords: ['悬崖绝壁', '屏住呼吸', '得天独厚', '雄伟壮观'] },
    exercises: {
      fillBlank: [
        { id: 'l15-fb1', wordBank: ['时而', '不禁', '无不', '拥有', '具有'], sentence: '面对如此鬼斧神工的自然奇观，在场游客_____发出由衷的赞叹。', answer: '无不', explanation: 'Không ai là không thốt lời khen ngợi → 无不.' },
        { id: 'l15-fb2', wordBank: ['时而', '不禁', '无不', '拥有', '具有'], sentence: '春天的天气多变，_____阳光明媚，_____又飘起细雨。', answer: '时而', explanation: 'Cặp cấu trúc 时而……时而……' },
      ],
      multipleChoice: [
        { id: 'l15-mc1', type: '词语辨析 (拥有 — 具有)', question: '这份珍贵的古代手稿对研究丝绸之路历史_____极高的学术价值。', options: ['拥有', '具有', '不禁', '无不'], answer: 1, explanation: 'Tân ngữ trừu tượng "学术价值" (giá trị học thuật) → chọn 具有.' },
        { id: 'l15-mc2', type: '病句扩展 (成分冗余)', question: 'Chọn câu MẮC LỖI dư thừa từ ngữ (成分冗余):', options: [
          '在悬崖绝壁上开凿雕刻需要极大的毅力。',
          '我亲眼目睹了日出时云海翻腾的壮丽景象。',
          '这件石刻作品具有永恒的艺术魅力。',
          '站在山顶远眺，令人不禁心旷神怡。',
        ], answer: 1, explanation: '"目睹" tự thân đã có nghĩa là "tận mắt nhìn thấy", thêm "亲眼" bị lặp nghĩa!' },
      ],
      ordering: [
        { id: 'l15-ord1', chunks: ['每一位仰望它的访客', '都不禁屏住呼吸', '无不惊叹于', '人类不屈的创造力'], answer: '每一位仰望它的访客都不禁屏住呼吸无不惊叹于人类不屈的创造力', translation: 'Mỗi du khách ngước nhìn đều bất giác nín thở, không ai không kinh ngạc trước sức sáng tạo bất khuất của con người.' },
      ],
    },
    summaryGuide: {
      points: ['Tạc tượng trên vách núi dựng đứng là công trình kéo dài hàng chục năm giữa thời tiết biến đổi (时而……时而……).', 'Tác phẩm không chỉ đồ sộ mà còn mang giá trị tinh thần vĩnh cửu (具有永恒意义), khiến mọi du khách đều thán phục (无不惊叹).'],
      model: '在陡峭悬崖上开凿巨型山体雕刻极为艰难，常需跨越数十年。最终落成的作品不仅规模宏伟，更具有永恒的精神价值，令每一位仰望它的游客都不禁屏息，无不惊叹于人类的创造力。',
    },
  },

  {
    id: 'lesson-16',
    book: 'shang',
    number: 16,
    page: 167,
    unit: 'Chủ đề 4: Đi khắp thế giới (走遍天下)',
    titleZh: '徐健和他的野生动物摄影师们',
    titlePinyin: 'Xú Jiàn hé tā de yěshēng dòngwù shèyǐngshīmen',
    titleVi: 'Từ Kiện và các nhà nhiếp ảnh động vật hoang dã',
    summaryVi: 'Câu chuyện truyền cảm hứng về Từ Kiện và đội ngũ nhiếp ảnh gia dùng ống kính ghi lại vẻ đẹp động vật hoang dã Trung Quốc để đánh thức ý thức bảo tồn thiên nhiên.',
    vocab: mkVocab(16, [
      ['换句话说', 'huàn jù huà shuō', 'Hoán cú thoại thuyết', 'cụm.', 'nói cách khác', ['换句话说，就是...'], '影像能唤起公众共鸣，换句话说，镜头也是保护生态的有力武器。', 'Hình ảnh khơi dậy sự đồng cảm của công chúng, nói cách khác, ống kính cũng là vũ khí bảo vệ sinh thái.'],
      ['为……所……', 'wéi...suǒ...', 'Vi... sở...', 'cấu trúc', 'bị / được ... làm gì (câu bị động văn viết)', ['为世人所知', '为大自然所折服'], '许多濒危物种通过他们的镜头才逐渐为世人所熟知。', 'Nhiều loài nguy cấp nhờ ống kính của họ mới dần được thế giới biết đến.'],
      ['足以', 'zúyǐ', 'Túc dĩ', 'đgt./phó.', 'đủ để', ['足以证明', '足以打动人心'], '一张抓拍到雪豹眼神的照片，足以让无数人爱上野生动物保护。', 'Một bức ảnh bắt trọn ánh mắt báo tuyết đủ để khiến bao người yêu mến công cuộc bảo tồn.'],
      ['以便', 'yǐbiàn', 'Dĩ tiện', 'liên.', 'để tiện, nhằm dễ dàng (đứng đầu vế 2 chỉ mục đích)', ['以便观察', '以便记录'], '摄影师在雪地里搭起伪装帐篷，以便近距离观察野生动物而不惊扰它们。', 'Nhiếp ảnh gia dựng lều ngụy trang trên tuyết để tiện quan sát gần mà không làm động vật hoảng sợ.'],
      ['定格', 'dìnggé', 'Định cách', 'đgt.', 'đóng băng khoảnh khắc, ghi lại vĩnh viễn khung hình', ['定格瞬间', '定格自然之美'], '他们在荒野坚守数月，只为定格野生生命最动人的瞬间。', 'Họ bám trụ nơi hoang dã nhiều tháng chỉ để ghi lại khoảnh khắc lay động nhất của thiên nhiên.'],
    ]),
    textParagraphs: [
      { zh: '在人迹罕至的高原与密林深处，徐健和他的团队常年背着沉重的器材蹲守数周，以便在不打扰自然的前提下，定格雪豹、金丝猴等珍稀生灵的真实身影。', pinyin: 'Zài rénjì hǎnzhì de gāoyuán yǔ mìlín shēnchù, Xú Jiàn hé tā de tuánduì chángnián dūnshǒu...', vi: 'Nơi cao nguyên và rừng sâu vắng bóng người, Từ Kiện và đồng đội quanh năm phục kích nhiều tuần để ghi lại bóng dáng báo tuyết, voọc mũi hếch mà không làm phiền tự nhiên.' },
      { zh: '一张充满生命力的照片，往往足以胜过千言万语的说教。换句话说，他们不仅是在拍照，更是在用影像搭建人与自然沟通的桥梁，让中国丰富的生物多样性为世界所看见、所珍爱。', pinyin: 'Huàn jù huà shuō, tāmen gèng shì zài yòng yǐngxiàng dājiàn rén yǔ zìrán gōutōng de qiáoliáng.', vi: 'Một bức ảnh tràn đầy sức sống đủ sức mạnh hơn vạn lời thuyết giáo. Nói cách khác, họ dùng hình ảnh bắc cầu nối con người với thiên nhiên để đa dạng sinh học được thế giới trân quý.' },
    ],
    grammarNotes: [
      { title: '1. 换句话说 (huàn jù huà shuō — nói cách khác)', rule: 'Dùng diễn đạt lại ý vế trước theo cách dễ hiểu hoặc súc tích hơn.', example: '保护栖息地就是保护人类自己，换句话说，生态安全关乎每个人的未来。' },
      { title: '2. 为……所…… (bị/được... — câu bị động văn viết)', rule: 'Tương đương 被……, thường theo sau bởi động từ 2 âm tiết (为世人所知, 为困难所吓倒).', example: '他们不畏艰险的敬业精神，深受国内外同行所钦佩。' },
      { title: '3. 足以 (zúyǐ — đủ để)', rule: 'Đứng trước động từ chỉ mức độ hoàn toàn đủ để đạt kết quả (足以证明, 足以说明).', example: '这些详实的监测数据足以证明生态保护取得了显著成效。' },
    ],
    synonymNote: {
      pair: ['以便', '便于'],
      common: 'Đều có sắc thái "để thuận tiện cho việc...".',
      diffA: '以便 (Dĩ tiện): LIÊN TỪ đứng đầu vế câu sau dấu phẩy, theo sau có thể là cả cụm chủ-vị. VD: 请留下联系方式，以便我们及时通知您。',
      diffB: '便于 (Tiện ư): ĐỘNG TỪ làm vị ngữ trực tiếp nối với động từ 2 âm tiết (KHÔNG có chủ ngữ chen giữa). VD: 这本词典体积小巧，便于携带。',
    },
    extensionNote: { title: '词汇扩展：近义词积累', desc: 'Nhóm từ sinh thái & nhiếp ảnh: 人迹罕至, 生物多样性, 珍稀物种, 蹲守, 定格.', extraWords: ['人迹罕至', '千言万语', '生物多样性', '定格瞬间'] },
    exercises: {
      fillBlank: [
        { id: 'l16-fb1', wordBank: ['换句话说', '足以', '以便', '定格'], sentence: '他仅用十分钟便解决了困扰团队一周的技术难题，_____见其功底深厚。', answer: '足以', explanation: 'Đủ để thấy trình độ sâu dày → 足以见...' },
        { id: 'l16-fb2', wordBank: ['换句话说', '足以', '以便', '定格'], sentence: '摄影师轻手轻脚地按下快门，将雪豹跃过岩壁的瞬间永远_____下来。', answer: '定格', explanation: 'Đóng băng khoảnh khắc vĩnh viễn → 定格.' },
      ],
      multipleChoice: [
        { id: 'l16-mc1', type: '词语辨析 (以便 — 便于)', question: '请提前把演讲稿发给翻译人员，_____他们熟悉专业术语。', options: ['便于', '以便', '足以', '换句话说'], answer: 1, explanation: 'Theo sau là mệnh đề có chủ ngữ "他们熟悉..." → chỉ dùng liên từ 以便.' },
        { id: 'l16-mc2', type: '课文理解', question: '徐健和他的团队拍摄野生动物最深层的意义是什么？', options: ['为了赢得高额商业广告收入', '用影像搭建人与自然沟通的桥梁，推动生态保护', '为了证明相机设备的防水性能', '为了吸引游客前往无人区探险'], answer: 1, explanation: 'Dùng sức mạnh hình ảnh để đánh thức sự trân trọng và bảo tồn đa dạng sinh học.' },
      ],
      ordering: [
        { id: 'l16-ord1', chunks: ['一张充满生命力的照片', '往往足以胜过', '千言万语的', '枯燥说教'], answer: '一张充满生命力的照片往往足以胜过千言万语的枯燥说教', translation: 'Một bức ảnh tràn đầy sức sống thường đủ mạnh hơn vạn lời thuyết giáo khô khan.' },
      ],
    },
    summaryGuide: {
      points: ['Từ Kiện và đội ngũ phục kích nơi hoang dã để ghi lại (定格) hình ảnh động vật quý hiếm.', 'Một bức ảnh sống động đủ sức (足以) khơi gợi ý thức bảo vệ thiên nhiên để thế giới biết đến (为世界所看见).'],
      model: '徐健和他的团队常年在高原密林蹲守，以便在不打扰自然的情况下定格珍稀动物的身影。充满生命力的影像足以胜过说教，搭建起人与自然沟通的桥梁，让中国的生物多样性为世界所看见和珍爱。',
    },
  },

  {
    id: 'lesson-17',
    book: 'shang',
    number: 17,
    page: 178,
    unit: 'Chủ đề 5: Quê hương xinh đẹp (美丽家园)',
    titleZh: '小动物眼中的慢世界',
    titlePinyin: 'Xiǎo dòngwù yǎnzhōng de màn shìjiè',
    titleVi: 'Thế giới chậm trong mắt động vật nhỏ',
    summaryVi: 'Khám phá khoa học thú vị: tốc độ xử lý hình ảnh thị giác của ruồi, chim nhỏ nhanh gấp nhiều lần con người, nên trong mắt chúng mọi động tác của ta đều như phim quay chậm!',
    vocab: mkVocab(17, [
      ['姑且', 'gūqiě', 'Cô thả', 'phó.', 'tạm thời, hãy tạm coi như', ['姑且不论', '姑且称之'], '我们姑且把大脑每秒能接收的画面数称为“时间分辨率”。', 'Ta hãy tạm gọi số khung hình não bộ tiếp nhận mỗi giây là "độ phân giải thời gian".'],
      ['势必', 'shìbì', 'Thế tất', 'phó.', 'tất yếu sẽ, chắc chắn sẽ (dựa trên quy luật/xu thế)', ['势必影响', '势必导致'], '体型越小的动物新陈代谢越快，其感知世界的方式势必与大型动物不同。', 'Động vật càng nhỏ trao đổi chất càng nhanh, cách chúng cảm nhận thế giới tất yếu khác động vật lớn.'],
      ['敏捷', 'mǐnjié', 'Mẫn tiệp', 'tt.', 'nhanh nhẹn, linh hoạt', ['反应敏捷', '身手敏捷'], '小鸟之所以能敏捷地躲避天敌，得益于极快的视觉信息处理速度。', 'Chim nhỏ tránh được kẻ thù nhanh nhẹn nhờ tốc độ xử lý thị giác cực nhanh.'],
      ['捕捉', 'bǔzhuō', 'Bổ trác', 'đgt.', 'bắt lấy, nắm bắt (hình ảnh, âm thanh, con mồi)', ['捕捉画面', '捕捉细节'], '苍蝇的眼睛每秒能捕捉超过两百帧画面，远高于人类。', 'Mắt ruồi mỗi giây bắt được hơn 200 khung hình, cao hơn rất nhiều so với con người.'],
      ['中', 'zhòng', 'Trúng', 'đgt.', 'trúng (mục tiêu, đạn, giải thưởng)', ['拍中', '打中目标', '中奖'], '你挥手拍苍蝇却总拍不中，是因为在它眼里你的手慢得像慢镜头。', 'Bạn vung tay đập ruồi mãi không trúng là vì trong mắt nó tay bạn chậm như quay chậm.'],
    ]),
    textParagraphs: [
      { zh: '你有没有试过挥手拍一只停在桌上的苍蝇，却怎么也拍不中，反被它东飞西躲地逃之夭夭？科学家通过实验发现，不同动物感知时间的快慢竟然大相径庭。', pinyin: 'Nǐ yǒu méiyǒu shìguò huīshǒu pāi yī zhī cāngying, què zěnme yě pāi bù zhòng?', vi: 'Bạn có từng vung tay đập ruồi mà mãi không trúng, bị nó bay né thoăn thoắt không? Khoa học phát hiện tốc độ cảm nhận thời gian ở các loài vật khác nhau rất lớn.' },
      { zh: '我们姑且把视觉刷新率看作生命的时钟：苍蝇与小型鸟类的大脑每秒捕捉的画面远多于人类，因此人类的挥手在它们眼中宛如慢动作回放。这种进化优势势必消耗更多能量，却是弱小生灵赖以生存的敏捷法宝。', pinyin: 'Zhè zhǒng jìnhuà yōushì shìbì xiāohào gèng duō néngliàng, què shì ruòxiǎo shēnglíng de fǎbǎo.', vi: 'Tạm coi tốc độ làm tươi thị giác như đồng hồ sự sống: ruồi và chim nhỏ bắt nhiều khung hình/giây hơn người rất nhiều nên động tác của ta như quay chậm trong mắt chúng — lợi thế giúp sinh vật nhỏ bé sinh tồn.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 东 A 西 B (lăng xăng khắp nơi)', rule: 'Ghép 2 động từ cùng loại tạo thành ngữ 4 chữ miêu tả hành động không cố định phương hướng: 东奔西跑, 东张西望, 东拼西凑.', example: '小猫在院子里东跑西窜，追着蝴蝶玩得不亦乐乎。' },
      { title: '2. Động từ 中 (zhòng — trúng)', rule: 'Đọc thanh 4 (zhòng), khác với 中 (zhōng = giữa): 猜中 (đoán trúng), 打中 (bắn trúng), 中奖 (trúng thưởng), 中毒 (trúng độc).', example: '一语中的（zhòng dì）— nói một câu trúng ngay trọng tâm.' },
      { title: '3. Phó từ 姑且 (gūqiě — tạm thời, tạm coi)', rule: 'Dùng khi tạm chấp nhận một giả định hay cách gọi để tiếp tục bàn luận.', example: '这件事的细节姑且不论，我们先确定整体方向。' },
    ],
    synonymNote: {
      pair: ['势必', '一定'],
      common: 'Đều biểu thị kết quả tất yếu sẽ xảy ra.',
      diffA: '势必 (Thế tất): Văn viết trang trọng, suy luận dựa trên XU THẾ KHÁCH QUAN; KHÔNG dùng để tỏ quyết tâm chủ quan ("我势必努力" → SAI).',
      diffB: '一定 (Nhất định): Dùng được cả suy luận khách quan lẫn ý chí quyết tâm chủ quan (我一定按时完成), cả văn nói và văn viết.',
    },
    extensionNote: { title: '病句类型：句式杂糅 (Lẫn lộn cấu trúc câu)', desc: 'Tránh trộn 2 mẫu câu: 原因是...造成的 (sai), 本着...为原则 (sai → 本着...的原则 hoặc 以...为原则), 靠的是...取得的 (sai).', extraWords: ['大相径庭', '东张西望', '逃之夭夭', '反应敏捷'] },
    exercises: {
      fillBlank: [
        { id: 'l17-fb1', wordBank: ['姑且', '势必', '敏捷', '捕捉'], sentence: '如果继续过度开采地下水，_____会导致地表沉降等严重后果。', answer: '势必', explanation: 'Suy luận kết quả tất yếu theo xu thế khách quan → 势必.' },
        { id: 'l17-fb2', wordBank: ['姑且', '势必', '敏捷', '捕捉'], sentence: '优秀的新闻记者总能敏锐地_____到时代变化中的细微信号。', answer: '捕捉', explanation: 'Nắm bắt tín hiệu tinh tế → 捕捉.' },
      ],
      multipleChoice: [
        { id: 'l17-mc1', type: '词语辨析 (势必 — 一定)', question: '请放心，我明天_____准时把修改好的策划案发到您的邮箱。', options: ['势必', '一定', '姑且', '时而'], answer: 1, explanation: 'Biểu thị quyết tâm/cam kết chủ quan của bản thân → chỉ dùng 一定, không dùng 势必.' },
        { id: 'l17-mc2', type: '病句扩展 (句式杂糅)', question: 'Chọn câu MẮC LỖI lẫn lộn cấu trúc (句式杂糅):', options: [
          '苍蝇每秒捕捉的画面远多于人类。',
          '小动物行动如此敏捷的原因，主要是由于视觉刷新率高造成的。',
          '这种感知能力消耗了大量能量。',
          '我们姑且把这种现象称为“时间分辨率”。',
        ], answer: 1, explanation: 'Trộn "……的原因是……" và "是由……造成的" → bỏ "造成的" hoặc bỏ "的原因".' },
      ],
      ordering: [
        { id: 'l17-ord1', chunks: ['人类的挥手动作', '在小鸟和苍蝇眼中', '宛如一段', '缓慢的慢动作回放'], answer: '人类的挥手动作在小鸟和苍蝇眼中宛如一段缓慢的慢动作回放', translation: 'Động tác vẫy tay của con người trong mắt chim nhỏ và ruồi hệt như một đoạn phim quay chậm.' },
      ],
    },
    summaryGuide: {
      points: ['Hiện tượng: khó đập trúng ruồi vì tốc độ xử lý hình ảnh của động vật nhỏ cao hơn người rất nhiều.', 'Cơ chế: động tác của ta trong mắt chúng như phim quay chậm, dù tốn năng lượng (势必消耗能量) nhưng giúp chúng sinh tồn.'],
      model: '我们拍苍蝇总拍不中，是因为小动物大脑每秒捕捉的视觉画面远多于人类，人类的动作在它们眼中宛如慢镜头。这种优势势必消耗更多能量，却是弱小生命赖以逃生的法宝。',
    },
  },

  {
    id: 'lesson-18',
    book: 'shang',
    number: 18,
    page: 188,
    unit: 'Chủ đề 5: Quê hương xinh đẹp (美丽家园)',
    titleZh: '神奇的丝瓜',
    titlePinyin: 'Shénqí de sīguā',
    titleVi: 'Quả mướp thần kỳ',
    summaryVi: 'Tản văn kinh điển của học giả Quý Tiễn Lâm quan sát giàn mướp ngoài cửa sổ: tự biết điều chỉnh kích thước quả phù hợp với chỗ dựa, gợi bài học sống thuận theo tự nhiên.',
    vocab: mkVocab(18, [
      ['随即', 'suíjí', 'Tùy tức', 'phó.', 'ngay sau đó, tiếp liền đó', ['随即展开', '随即停住'], '藤蔓爬上高墙后，随即开出了一朵朵嫩黄的小花。', 'Dây mướp leo lên tường cao, ngay sau đó nở ra từng bông hoa vàng non.'],
      ['宁愿', 'nìngyuàn', 'Ninh nguyện', 'phó.', 'thà rằng... chứ không...', ['宁愿...也不...'], '它宁愿放慢生长速度，也不肯让自己坠落摔坏。', 'Nó thà giảm tốc độ lớn chứ nhất quyết không để mình rơi vỡ.'],
      ['连同', 'liántóng', 'Liên đồng', 'giới.', 'cùng với, kèm theo cả (phụ đi kèm chính)', ['连同藤蔓一起'], '大风把那截枯枝连同上面的几片叶子一起吹落了。', 'Cơn gió lớn thổi rơi cành khô cùng với mấy chiếc lá trên đó.'],
      ['不可思议', 'bùkě-sīyì', 'Bất khả tư nghị', 'thành ngữ', 'kỳ lạ không thể tưởng tượng nổi', ['觉得不可思议'], '老学者看着悬在半空停止变大的丝瓜，觉得简直不可思议。', 'Vị học giả già nhìn quả mướp treo lơ lửng tự ngừng lớn mà thấy thật kỳ lạ khó tin.'],
      ['从容', 'cóngróng', 'Tùng dung', 'tt.', 'thong thả, điềm tĩnh, ung dung', ['从容不迫', '活得从容'], '丝瓜不急不躁、随遇而安的智慧，教会我们从容面对人生起伏。', 'Trí tuệ bình thản tùy cơ ứng biến của quả mướp dạy ta điềm tĩnh trước thăng trầm đời người.'],
    ]),
    textParagraphs: [
      { zh: '著名学者季羡林在窗前种了两棵丝瓜。最初丝瓜藤顺着篱笆疯狂向上攀爬，随即结出了几条形态各异的瓜。令人觉得不可思议的是，悬在半空、没有支撑的那条丝瓜，长到一定重量后竟然自动停止变大，仿佛懂得量力而行。', pinyin: 'Zhùmíng xuézhě Jì Xiànlín zài chuāngqián zhòngle liǎng kē sīguā...', vi: 'Học giả nổi tiếng Quý Tiễn Lâm trồng hai gốc mướp trước cửa sổ. Điều kỳ lạ khó tin là quả mướp treo lơ lửng không có điểm tựa cứ lớn tới một độ nặng nhất định liền tự động dừng lại như biết lượng sức mình.' },
      { zh: '神奇归神奇，这其实是大自然沉淀亿万年的生存智慧。丝瓜连同它的藤蔓，宁愿顺应环境调整自己，也不盲目贪大求快。人在世间，又何尝不需要这样一份从容与自知呢？', pinyin: 'Shénqí guī shénqí, zhè qíshí shì dàzìrán de shēngcún zhìhuì.', vi: 'Thần kỳ thì thần kỳ thật, nhưng đó là trí tuệ sinh tồn của tự nhiên: thà thuận theo hoàn cảnh điều chỉnh bản thân chứ không tham lớn vội vàng. Con người sống ở đời cũng cần sự điềm tĩnh tự biết mình như thế.' },
    ],
    grammarNotes: [
      { title: '1. 随即 (suíjí — ngay sau đó)', rule: 'Phó từ văn viết chỉ hành động tiếp nối sát ngay hành động trước.', example: '比赛哨声吹响，运动员们随即如离弦之箭冲了出去。' },
      { title: '2. 宁愿 (nìngyuàn — thà rằng... chứ không...)', rule: 'Biểu thị lựa chọn phương án chấp nhận thiệt thòi hơn để giữ nguyên tắc: 宁愿 A，也不 B.', example: '他宁愿多花时间反复核对，也不愿提交一份敷衍的报告。' },
      { title: '3. Cấu trúc A 归 A (A là chuyện của A, nhưng...)', rule: 'Thừa nhận vế 1 (A) nhưng tách bạch với vế 2 mang ý chuyển ngoặt: 神奇归神奇, 玩笑归玩笑, 工作归工作.', example: '生气归生气，该解决的问题咱们还是得坐下来好好谈。' },
    ],
    synonymNote: {
      pair: ['连同', '一起'],
      common: 'Đều có nghĩa gộp chung đối tượng với nhau.',
      diffA: '连同 (Liên đồng): Giới từ văn viết phân rõ chính-phụ ("A 连同 B 一起..." — A cùng với cả B kèm theo).',
      diffB: '一起 (Nhất khởi): Phó từ dùng rộng rãi cho các đối tượng ngang hàng (我和他一起去), không làm giới từ đứng trước danh từ.',
    },
    extensionNote: { title: '词汇扩展：近义词积累', desc: 'Nhóm từ miêu tả thiên nhiên & tâm thái: 不可思议, 随遇而安, 从容不迫, 量力而行.', extraWords: ['随遇而安', '从容不迫', '不可思议', '量力而行'] },
    exercises: {
      fillBlank: [
        { id: 'l18-fb1', wordBank: ['随即', '宁愿', '连同', '不可思议', '从容'], sentence: '面对突如其来的变故，她始终保持镇定，处理得_____不迫。', answer: '从容', explanation: 'Thành ngữ 从容不迫 (điềm tĩnh ung dung).' },
        { id: 'l18-fb2', wordBank: ['随即', '宁愿', '连同', '不可思议', '从容'], sentence: '搬家时，他把这批珍贵书籍_____手写读书笔记一起装进了防水箱。', answer: '连同', explanation: 'Cấu trúc A 连同 B 一起.' },
      ],
      multipleChoice: [
        { id: 'l18-mc1', type: '词语辨析 (连同 — 一起)', question: '明天下午咱们_____去美术馆看新开展的国画展吧！', options: ['连同', '一起', '随即', '宁愿'], answer: 1, explanation: 'Hai bên ngang hàng làm phó từ trước động từ "去" → chọn 一起.' },
        { id: 'l18-mc2', type: '课文理解', question: '季羡林先生从“神奇的丝瓜”中领悟到了什么人生智慧？', options: ['种丝瓜必须每天浇很多水', '顺应环境、量力而行、从容自知的生活态度', '植物比人类更加聪明', '瓜长得越大越有价值'], answer: 1, explanation: 'Sống thuận theo tự nhiên, biết lượng sức mình và điềm tĩnh.' },
      ],
      ordering: [
        { id: 'l18-ord1', chunks: ['神奇归神奇', '这其实是大自然', '沉淀亿万年的', '生存智慧'], answer: '神奇归神奇这其实是大自然沉淀亿万年的生存智慧', translation: 'Thần kỳ thì thần kỳ thật, nhưng đó kỳ thực là trí tuệ sinh tồn tích tụ hàng trăm triệu năm của tự nhiên.' },
      ],
    },
    summaryGuide: {
      points: ['Quý Tiễn Lâm trồng mướp trước cửa sổ, phát hiện quả mướp treo lơ lửng tự dừng lớn để không bị rơi vỡ (不可思议).', 'Triết lý rút ra: biết điều chỉnh thuận theo hoàn cảnh (顺应环境), sống điềm tĩnh tự biết mình (从容自知).'],
      model: '季羡林先生在窗前种的丝瓜展现出不可思议的智慧：悬空无支撑的丝瓜长到一定重量便自动停长。神奇归神奇，这体现了自然界顺应环境、量力而行的智慧，也启发人们以从容自知的心态面对人生。',
    },
  },

  {
    id: 'lesson-19',
    book: 'shang',
    number: 19,
    page: 197,
    unit: 'Chủ đề 5: Quê hương xinh đẹp (美丽家园)',
    titleZh: '无阳光的深海世界',
    titlePinyin: 'Wú yángguāng de shēnhǎi shìjiè',
    titleVi: 'Thế giới biển sâu không ánh mặt trời',
    summaryVi: 'Hành trình thám hiểm đáy đại dương sâu hàng nghìn mét — nơi không có tia nắng mặt trời nhưng sự sống vẫn rực rỡ quanh các miệng phun thủy nhiệt.',
    vocab: mkVocab(19, [
      ['进而', 'jìn\'ér', 'Tiến nhi', 'liên.', 'tiến thêm một bước để..., từ đó mà...', ['进而发现', '进而推动'], '科学家借助深海载人潜水器抵达海底，进而发现了全新的生命群落。', 'Các nhà khoa học nhờ tàu lặn có người lái xuống đáy biển, từ đó phát hiện quần xã sinh vật hoàn toàn mới.'],
      ['得以', 'déyǐ', 'Đắc dĩ', 'đgt./phó.', 'nhờ đó mà có thể (văn viết)', ['得以生存', '得以实现'], '借助热液喷口释放的化学能，深海生物在无光环境中得以繁衍。', 'Nhờ hóa năng từ miệng phun thủy nhiệt, sinh vật biển sâu có thể sinh sôi trong bóng tối.'],
      ['偏偏', 'piānpiān', 'Thiên thiên', 'phó.', 'cố tình, vậy mà lại (trái ngược dự đoán/mong muốn)', ['偏偏存在', '偏偏下雨'], '人们曾以为深海一片死寂，可生命偏偏在最严酷的海底绽放。', 'Người ta từng tưởng đáy biển chết chóc, vậy mà sự sống lại cứ nở rộ ở nơi khắc nghiệt nhất.'],
      ['历来', 'lìlái', 'Lịch lai', 'phó.', 'từ xưa tới nay, xưa nay (chỉ truyền thống/quan niệm lâu đời)', ['历来认为', '历来重视'], '生物学界历来认为，太阳光是一切生命不可或缺的能量源泉。', 'Giới sinh học xưa nay vẫn cho rằng ánh nắng mặt trời là nguồn năng lượng không thể thiếu của mọi sự sống.'],
      ['奥秘', 'àomì', 'Áo bí', 'dt.', 'bí ẩn, điều kỳ bí', ['深海奥秘', '揭开奥秘'], '每一次深海科考都在帮助人类揭开地球起源的奥秘。', 'Mỗi chuyến khảo sát biển sâu đều giúp con người giải mã bí ẩn nguồn gốc Trái Đất.'],
    ]),
    textParagraphs: [
      { zh: '人类历来认为“万物生长靠太阳”，没有阳光便没有生命。可偏偏在漆黑冰冷、水压极高的数千米深海热液喷口周围，科学家发现了欣欣向荣的管虫、盲虾与微生物群落。', pinyin: 'Rénlèi lìlái rènwéi "wànwù shēngzhǎng kào tàiyáng"... kě piānpiān zài shēnhǎi fāxiàn le shēngmìng.', vi: 'Con người xưa nay vẫn tin vạn vật sinh trưởng nhờ mặt trời. Vậy mà ngay quanh miệng phun thủy nhiệt dưới đáy biển sâu tối đen áp suất cực cao, khoa học lại phát hiện quần thể sinh vật phát triển rực rỡ.' },
      { zh: '这些奇特生物利用地热化学合成作用，无需光合作用便得以生存繁衍。这一发现颠覆了传统认知，进而启发科学家重新思考宇宙其他星球存在生命的可能性。', pinyin: 'Zhè yī fāxiàn diānfù le chuántǒng rènzhī, jìn\'ér qǐfā kēxuéjiā chóngxīn sīkǎo yǔzhòu shēngmìng.', vi: 'Những sinh vật kỳ lạ này dùng hóa tổng hợp địa nhiệt để sinh tồn không cần quang hợp — phát hiện làm thay đổi nhận thức truyền thống, tiến thêm một bước mở ra hướng tìm kiếm sự sống ngoài Trái Đất.' },
    ],
    grammarNotes: [
      { title: '1. 进而 (jìn\'ér — tiến thêm một bước, từ đó)', rule: 'Liên từ nối hai hành động/giai đoạn có tính kế thừa và nâng cao hơn (nhấn mạnh bước tiến tiếp theo).', example: '先通过实验验证假设，进而将这项技术推广到临床应用。' },
      { title: '2. 得以 (déyǐ — nhờ vậy mà có thể)', rule: 'Phó từ văn viết đứng trước động từ 2 âm tiết (得以解决, 得以保存, 得以延续).', example: '在各方专家的共同努力下，这项濒危古籍修复工程终于得以顺利完成。' },
      { title: '3. 偏偏 (piānpiān — thế mà lại, cố tình)', rule: 'Biểu thị sự việc xảy ra trái ngược với lẽ thường hoặc mong đợi.', example: '我平时天天带伞不下雨，今天忘带伞偏偏下起了倾盆大雨。' },
    ],
    synonymNote: {
      pair: ['历来', '从来'],
      common: 'Đều có nghĩa "từ trước đến nay".',
      diffA: '历来 (Lịch lai): Văn viết trang trọng, dùng trong câu KHẲNG ĐỊNH cho truyền thống/quan niệm lịch sử lâu dài (历来如此, 历来重视). Ít dùng với 不/没.',
      diffB: '从来 (Tòng lai): Dùng nhiều trong câu PHỦ ĐỊNH (从来不, 从来没), phổ biến cả khẩu ngữ và văn viết.',
    },
    extensionNote: { title: '病句类型：歧义句 (Câu đa nghĩa)', desc: 'Phát hiện câu có thể ngắt nhịp thành 2 nghĩa khác nhau (VD: 三个学校的学生 → 3 học sinh của trường HAY học sinh của 3 trường).', extraWords: ['欣欣向荣', '光合作用', '深海潜水器', '颠覆认知'] },
    exercises: {
      fillBlank: [
        { id: 'l19-fb1', wordBank: ['进而', '得以', '偏偏', '历来', '奥秘'], sentence: '这项减税政策落地后，许多中小微企业的资金压力_____明显缓解。', answer: '得以', explanation: 'Nhờ chính sách mà áp lực vốn được giảm nhẹ → 得以缓解.' },
        { id: 'l19-fb2', wordBank: ['进而', '得以', '偏偏', '历来', '奥秘'], sentence: '我们要先夯实基础词汇，_____提升长篇学术文章的阅读速度。', answer: '进而', explanation: 'Tiến thêm bước tiếp theo nâng cao hơn → 进而.' },
      ],
      multipleChoice: [
        { id: 'l19-mc1', type: '词语辨析 (历来 — 从来)', question: '她_____没有在困难面前低过头，总是迎难而上。', options: ['历来', '从来', '进而', '得以'], answer: 1, explanation: 'Đi với phủ định "没有" → chọn 从来 (从来没有).' },
        { id: 'l19-mc2', type: '课文理解', question: '深海热液喷口周围的生物依靠什么在无阳光环境下生存？', options: ['依靠偶尔穿透下来的微弱阳光', '依靠地热化学合成作用获取能量', '依靠人类潜水器投放的食物', '依靠海面漂浮下来的海草'], answer: 1, explanation: 'Đoạn 2: dùng hóa tổng hợp địa nhiệt (地热化学合成作用) thay cho quang hợp.' },
      ],
      ordering: [
        { id: 'l19-ord1', chunks: ['深海生命的发现', '颠覆了传统认知', '进而启发科学家', '探索地外生命'], answer: '深海生命的发现颠覆了传统认知进而启发科学家探索地外生命', translation: 'Phát hiện sự sống biển sâu đã đảo lộn nhận thức truyền thống, tiến bước khơi gợi khoa học khám phá sự sống ngoài Trái Đất.' },
      ],
    },
    summaryGuide: {
      points: ['Quan niệm xưa nay (历来): không ánh nắng thì không sự sống.', 'Phát hiện bất ngờ (偏偏): quanh miệng phun thủy nhiệt đáy biển sâu vẫn có sinh vật nhờ hóa tổng hợp địa nhiệt (得以生存).', 'Ý nghĩa: mở đường suy nghĩ mới về sự sống ngoài hành tinh (进而启发).'],
      model: '人类历来认为生命离不开阳光，可偏偏在漆黑的深海热液喷口旁发现了繁荣的生物群落。它们利用化学合成作用得以生存，这一发现颠覆了传统认知，进而启发科学家探索宇宙其他星球的生命可能。',
    },
  },

  {
    id: 'lesson-20',
    book: 'shang',
    number: 20,
    page: 207,
    unit: 'Chủ đề 5: Quê hương xinh đẹp (美丽家园)',
    titleZh: '金鸡窝',
    titlePinyin: 'Jīnjīwō',
    titleVi: 'Ổ gà vàng',
    summaryVi: 'Câu chuyện đẹp về sự hồi sinh của một ngôi làng miền núi từng nghèo khó: biết giữ gìn rừng xanh nước biếc thay vì chặt phá ngắn hạn, biến quê hương thành "ổ gà vàng" sinh thái.',
    vocab: mkVocab(20, [
      ['况且', 'kuàngqiě', 'Huống thả', 'liên.', 'huống chi, hơn nữa', ['况且...还...'], '这里山清水秀、空气清新，况且交通也越来越便利。', 'Ở đây sơn thủy hữu tình không khí trong lành, huống chi giao thông ngày càng thuận tiện.'],
      ['倒不如', 'dàobùrú', 'Đảo bất như', 'đgt./liên.', 'chi bằng, thà... còn hơn', ['倒不如说', '倒不如保留生态'], '与其急功近利砍树卖钱，倒不如守护好这片绿水青山。', 'Thà bảo vệ tốt non xanh nước biếc này còn hơn nóng vội chặt cây bán lấy tiền.'],
      ['将近', 'jiāngjìn', 'Tương cận', 'phó.', 'gần đến, xấp xỉ (đứng trước số lượng)', ['将近十年', '将近一半'], '经过将近十年的生态修复，小山村重新迎来了成群的珍稀鸟类。', 'Sau gần 10 năm phục hồi sinh thái, ngôi làng núi lại đón từng đàn chim quý.' ],
      ['将要', 'jiāngyào', 'Tương yếu', 'phó.', 'sắp sửa (đứng trước động từ)', ['将要竣工', '将要迎来'], '随着生态旅游旺季将要到来，村民们的民宿早早被预订一空。', 'Khi mùa du lịch sinh thái sắp tới, homestay của dân làng sớm đã kín phòng.'],
      ['馈赠', 'kuìzèng', 'Quỹ tặng', 'dt./đgt.', 'món quà ban tặng (của thiên nhiên)', ['大自然的馈赠'], '村民们深知，这片富饶美丽的山谷是大自然最慷慨的馈赠。', 'Dân làng hiểu rõ thung lũng trù phú tươi đẹp này là món quà hào phóng nhất của tự nhiên.'],
    ]),
    textParagraphs: [
      { zh: '这座藏在大山深处的小村庄，过去因交通闭塞曾十分贫困。有人提议砍伐百年古林换取短期收益，老支书却坚决反对：“砍光了树，大水一来全村遭殃；况且守住生态，倒不如把好山好水做成金字招牌。”', pinyin: 'Zhè zuò cáng zài dàshān shēnchù de xiǎo cūnzhuāng, guòqù céng shífēn pínkùn...', vi: 'Ngôi làng nhỏ sâu trong núi xưa kia rất nghèo. Có người bàn chặt rừng cổ thụ lấy tiền nhanh, nhưng trưởng thôn kiên quyết phản đối: chặt hết rừng sẽ gặp lũ lụt, chi bằng giữ rừng xanh làm thương hiệu vàng.' },
      { zh: '经过将近十年的封山育林，原本荒凉的山坡重新披上绿装，珍稀金鸡也回归筑巢。如今八方游客慕名而来，生态民宿与有机茶园红红火火，村民们真正捧起了大自然馈赠的“金鸡窝”。', pinyin: 'Jīngguò jiāngjìn shínián de fēngshān yùlín, cūnmínmen zhēnzhèng pěngqǐ le "jīnjīwō".', vi: 'Sau gần 10 năm trồng rừng bảo vệ núi, loài gà lôi vàng quý hiếm trở về làm tổ, du khách nườm nượp kéo tới — dân làng thực sự có được "ổ gà vàng" sinh thái bền vững.' },
    ],
    grammarNotes: [
      { title: '1. 况且 (kuàngqiě — huống chi, hơn nữa)', rule: 'Đưa thêm một lý do bổ sung mạnh mẽ hơn cho kết luận.', example: '绿色发展既能保护家园，况且还能带来更长久的经济效益。' },
      { title: '2. 副词 大 (dà — cực kỳ, mạnh mẽ, trên quy mô lớn)', rule: 'Đứng trước động từ 2 âm tiết mang nghĩa mức độ cao: 大吃一惊, 大受欢迎, 大有作为, 大幅提升.', example: '生态旅游项目一经推出，便大受都市游客欢迎。' },
      { title: '3. 倒不如 (dàobùrú — chi bằng, thà... còn hơn)', rule: 'So sánh và khẳng định phương án sau hợp lý hơn nhiều.', example: '与其花大价钱治污，倒不如从源头上做好环保。' },
    ],
    synonymNote: {
      pair: ['将近', '将要'],
      common: 'Đều có chữ 将 mang nghĩa "sắp tới gần".',
      diffA: '将近 (Tương cận): Chỉ đứng trước SỐ LƯỢNG / THỜI LƯỢNG (将近十年, 将近三百人) = gần bằng, xấp xỉ.',
      diffB: '将要 (Tương yếu): Chỉ đứng trước ĐỘNG TỪ (将要出发, 将要开幕) = sắp sửa xảy ra hành động.',
    },
    extensionNote: { title: '词汇扩展：生态与乡村名词', desc: 'Tổng kết Quyển Thượng (Bài 1–20): 生态修复, 绿水青山, 金字招牌, 封山育林.', extraWords: ['山清水秀', '慕名而来', '大受欢迎', '急功近利'] },
    exercises: {
      fillBlank: [
        { id: 'l20-fb1', wordBank: ['况且', '倒不如', '将近', '将要', '馈赠'], sentence: '这座高铁大桥历时_____五年建设，终于全线贯通。', answer: '将近', explanation: 'Đứng trước số lượng thời gian "五年" → 将近.' },
        { id: 'l20-fb2', wordBank: ['况且', '倒不如', '将近', '将要', '馈赠'], sentence: '与其在这里盲目等待，_____主动去现场了解最新进展。', answer: '倒不如', explanation: 'Thà chủ động đi tìm hiểu còn hơn → 倒不如.' },
      ],
      multipleChoice: [
        { id: 'l20-mc1', type: '词语辨析 (将近 — 将要)', question: '国际环保论坛下个月_____在这座绿色生态城市隆重召开。', options: ['将近', '将要', '况且', '倒不如'], answer: 1, explanation: 'Đứng trước động từ "召开" (sắp sửa khai mạc) → chọn 将要.' },
        { id: 'l20-mc2', type: '课文理解', question: '小山村是如何真正拥有“金鸡窝”的？', options: ['通过砍伐百年古林卖木材致富', '坚持近十年封山育林，发展生态民宿与有机茶园', '在村里修建大型化工厂', '全体村民搬迁到大城市'], answer: 1, explanation: 'Gần 10 năm bảo vệ rừng giúp sinh thái hồi sinh, phát triển du lịch xanh bền vững.' },
      ],
      ordering: [
        { id: 'l20-ord1', chunks: ['与其急功近利', '砍树卖钱', '倒不如守护好', '这片绿水青山'], answer: '与其急功近利砍树卖钱倒不如守护好这片绿水青山', translation: 'Thà bảo vệ tốt non xanh nước biếc này còn hơn nóng vội chặt cây bán lấy tiền.' },
      ],
    },
    summaryGuide: {
      points: ['Làng núi từng nghèo khó, kiên quyết từ chối chặt rừng lấy lợi trước mắt (倒不如守护生态).', 'Gần 10 năm (将近十年) bảo vệ rừng giúp gà lôi vàng trở về, du lịch sinh thái phát đạt.'],
      model: '曾贫困的小山村拒绝了砍伐古林换取短期利益的提议，坚持将近十年封山育林。如今山坡重披绿装、珍稀金鸡回归，生态旅游与茶园蓬勃发展，村民真正收获了大自然馈赠的“金鸡窝”。',
    },
  },
];
