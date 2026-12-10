// Giáo trình chuẩn HSK 6 Hạ (HSK标准教程 6下) — Bài 31 đến Bài 40 (Chủ đề 8, 9 & 10)
// Khớp 100% Mục lục, 综合注释, 词语辨析 & 篇章修辞 trong file HSK 6  chuẩn下.pdf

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

export const HSK6_XIA_PART2 = [
  {
    id: 'lesson-31',
    book: 'xia',
    number: 31,
    page: 112,
    unit: 'Chủ đề 8: Khám phá bí mật cơ thể người (人体探秘)',
    titleZh: '运动的学问',
    titlePinyin: 'Yùndòng de xuéwen',
    titleVi: 'Kiến thức tập thể dục',
    summaryVi: 'Tập thể dục cũng cần khoa học: khởi động đúng cách, tăng cường độ từng bước, tránh tập quá sức mù quáng để bảo vệ khớp và tim mạch.',
    vocab: mkVocab(31, [
      ['逐', 'zhú', 'Trục', 'phó.', 'từng bước, lần lượt từng cái một', ['逐步提升', '逐年增长', '逐一检查'], '初学者应逐步增加跑步距离，切忌第一周就挑战半程马拉松。', 'Người mới nên tăng cự ly chạy từng bước, tránh tuần đầu đã thử bán marathon.'],
      ['归根到底', 'guīgēn-dàodǐ', 'Quy căn đáo để', 'thành ngữ', 'suy cho cùng, rốt cuộc mà nói', ['归根到底是为了健康'], '健身方式五花八门，归根到底还是要契合自身的体质与节奏。', 'Cách tập gym muôn hình vạn trạng, suy cho cùng vẫn phải hợp thể trạng bản thân.'],
      ['胡乱', 'húluàn', 'Hồ loạn', 'phó.', 'bừa bãi, lung tung không phương pháp (tiêu cực)', ['胡乱跟风', '胡乱节食'], '不要在网上胡乱模仿高难度动作，很容易拉伤肌肉。', 'Đừng bắt chước bừa bãi các động tác khó trên mạng, rất dễ giãn cơ.'],
      ['热身', 'rèshēn', 'Nhiệt thân', 'đgt.', 'khởi động làm nóng cơ thể', ['充分热身', '热身运动'], '运动前充分热身十分钟，能大幅降低关节扭伤的风险。', 'Khởi động kỹ 10 phút trước khi tập giúp giảm mạnh nguy cơ bong gân khớp.'],
    ]),
    textParagraphs: [
      { zh: '越来越多人加入健身大军，但不少人缺乏基本常识，盲目跟风高强度训练，甚至不热身就胡乱开练，结果非但没强身健体，反而伤了膝盖与腰椎。', pinyin: 'Bùshǎo rén quēfá jīběn chángshí, bù rèshēn jiù húluàn kāiliàn...', vi: 'Ngày càng nhiều người tập thể thao nhưng không ít người tập bừa không khởi động dẫn đến chấn thương gối và lưng.' },
      { zh: '科学运动大有学问：有氧与力量训练结合、运动量逐步递增、运动后及时拉伸放松。归根到底，锻炼是为了长期健康与愉悦，而不是透支身体。', pinyin: 'Guīgēn dàodǐ, duànliàn shì wèile chángqī jiànkāng yǔ yúyuè.', vi: 'Tập thể dục khoa học cần kết hợp cardio và sức mạnh, tăng dần từng bước — suy cho cùng là vì sức khỏe lâu dài.' },
    ],
    grammarNotes: [
      { title: '1. Tiền tố 逐 (zhú — từng... một)', rule: 'Tạo phó từ văn viết chỉ thứ tự/tiến trình: 逐步 (từng bước), 逐渐 (dần dần), 逐一 (từng cái một), 逐年 (từng năm).', example: '按照训练计划，她的长跑耐力正在逐月提升。' },
      { title: '2. Thành ngữ 归根到底 (guīgēn dàodǐ — suy cho cùng)', rule: 'Dùng để tổng kết bản chất cốt lõi của vấn đề sau khi phân tích nhiều khía cạnh.', example: '企业竞争归根到底是人才与创新能力的竞争。' },
    ],
    synonymNote: {
      pair: ['胡乱', '随便'],
      common: 'Đều có nghĩa làm không theo quy tắc chặt chẽ.',
      diffA: '胡乱 (Hồ loạn): Luôn mang nghĩa TIÊU CỰC — làm bừa bãi thiếu suy nghĩ dẫn đến sai sót (胡乱吃药, 胡乱猜测).',
      diffB: '随便 (Tùy tiện): Có thể trung tính/lịch sự ("tự nhiên, tùy ý": 请随便坐, 随便看看) hoặc tiêu cực ("cẩu thả").',
    },
    rhetoricNote: { title: '修辞（7）：大词小用 (Dùng từ to tát cho việc nhỏ)', desc: 'Dùng từ ngữ trang trọng, vĩ mô cho chuyện đời thường (VD: 健身大军, 运动的学问) tạo sắc thái hài hước, thú vị.' },
    exercises: {
      fillBlank: [
        { id: 'l31-fb1', wordBank: ['逐', '归根到底', '胡乱', '热身'], sentence: '不管采用哪种学习工具，_____还是要靠自己每天踏实积累。', answer: '归根到底', explanation: 'Suy cho cùng vẫn phải dựa vào sự tích lũy → 归根到底.' },
        { id: 'l31-fb2', wordBank: ['逐', '归根到底', '胡乱', '热身'], sentence: '下水游泳前必须做好充分的_____运动，以防抽筋。', answer: '热身', explanation: 'Khởi động làm nóng người → 热身运动.' },
      ],
      multipleChoice: [
        { id: 'l31-mc1', type: '词语辨析 (胡乱 — 随便)', question: '大家到了我家里千万别客气，请_____坐，想喝什么自己倒！', options: ['胡乱', '随便', '逐', '归根到底'], answer: 1, explanation: 'Lời mời lịch sự "cứ tự nhiên ngồi" → chỉ dùng 随便.' },
        { id: 'l31-mc2', type: '课文理解', question: '文章认为科学锻炼最核心的目的是什么？', options: ['短期内尽可能挑战极限重量', '归根到底是为了长期健康与愉悦，循序渐进不透支身体', '每天必须跑满二十公里', '只做拉伸不做力量训练'], answer: 1, explanation: 'Suy cho cùng là vì sức khỏe lâu dài và niềm vui, tăng dần từng bước.' },
      ],
      ordering: [
        { id: 'l31-ord1', chunks: ['归根到底', '科学锻炼是为了', '长期健康与愉悦', '而不是透支身体'], answer: '归根到底科学锻炼是为了长期健康与愉悦而不是透支身体', translation: 'Suy cho cùng, tập luyện khoa học là vì sức khỏe và niềm vui lâu dài chứ không phải vắt kiệt cơ thể.' },
      ],
    },
    summaryGuide: {
      points: ['Tập bừa không khởi động dễ gây chấn thương.', 'Tập khoa học cần tăng cường độ từng bước (逐步递增), suy cho cùng (归根到底) là vì sức khỏe lâu dài.'],
      model: '许多人缺乏运动常识，不热身便胡乱跟风训练而导致受伤。科学运动应做到充分热身、运动量逐步递增、及时拉伸。归根到底，锻炼是为了长期健康与愉悦，切忌透支身体。',
    },
  },

  {
    id: 'lesson-32',
    book: 'xia',
    number: 32,
    page: 122,
    unit: 'Chủ đề 8: Khám phá bí mật cơ thể người (人体探秘)',
    titleZh: '有时，不妨悲伤',
    titlePinyin: 'Yǒushí, bùfáng bēishāng',
    titleVi: 'Đôi lúc cũng nên buồn',
    summaryVi: 'Góc nhìn tâm lý học hiện đại: buồn bã không phải kẻ thù — cho phép bản thân đối diện và giải tỏa nỗi buồn đúng lúc giúp ta tỉnh táo, sâu sắc và kiên cường hơn.',
    vocab: mkVocab(32, [
      ['哪怕', 'nǎpà', 'Na phạ', 'liên.', 'cho dù, dẫu cho (nhượng bộ giả thiết)', ['哪怕...也...'], '哪怕内心感到委屈难过，也不必强颜欢笑假装一切都好。', 'Cho dù trong lòng tủi thân buồn bã cũng không cần gượng cười giả vờ ổn.'],
      ['反之', 'fǎnzhī', 'Phản chi', 'liên.', 'ngược lại, trái lại', ['反之亦然', '反之则会...'], '接纳悲伤有助于情绪自我修复；反之，一味压抑反而容易引发心理问题。', 'Chấp nhận nỗi buồn giúp cảm xúc tự chữa lành; ngược lại, kìm nén quá mức dễ sinh vấn đề tâm lý.'],
      ['许可', 'xǔkě', 'Hứa khả', 'đgt./dt.', 'cấp phép, cho phép chính thức (thường pháp lý/quy định)', ['获得许可', '未经许可'], '未经版权方书面许可，任何机构不得擅自转载本文。', 'Chưa có sự cho phép bằng văn bản của bên bản quyền, không tổ chức nào được tự ý đăng lại.'],
      ['允许', 'yǔnxǔ', 'Doãn hứa', 'đgt.', 'cho phép (dùng rộng rãi cả đời sống lẫn tâm lý)', ['允许自己悲伤', '不允许'], '学会允许自己偶尔脆弱和悲伤，是心理走向成熟的体现。', 'Học cách cho phép bản thân thỉnh thoảng yếu đuối buồn bã là biểu hiện của sự trưởng thành tâm lý.'],
    ]),
    textParagraphs: [
      { zh: '现代社会总是鼓励人们保持“绝对乐观”，仿佛悲伤是一种需要立刻隐藏的软弱。然而心理学家指出，喜怒哀乐皆有其进化价值：悲伤能迫使我们放慢脚步、反思过失、唤起他人的共情与支持。', pinyin: 'Xīnlǐxuéjiā zhǐchū, xǐnù āilè jiē yǒu qí jìnhuà jiàzhí...', vi: 'Xã hội hiện đại hay đề cao sự lạc quan tuyệt đối, nhưng tâm lý học chỉ ra nỗi buồn giúp ta sống chậm lại, tự soi chiếu và khơi gợi sự đồng cảm.' },
      { zh: '哪怕遭遇失落，也请允许自己坦然流泪；反之，若强行压抑负面情绪，内心积攒的压力终会以更剧烈的方式爆发。有时不妨悲伤一会儿，哭过之后才能更轻盈地重新出发。', pinyin: 'Nǎpà zāoyù shīluò, yě qǐng yǔnxǔ zìjǐ tǎnrán liúlèi; fǎnzhī, ruò qiángxíng yāyì...', vi: 'Dẫu gặp hụt hẫng hãy cho phép mình khóc thoải mái; ngược lại kìm nén cảm xúc tiêu cực quá mức sẽ chỉ khiến áp lực bùng nổ mạnh hơn.' },
    ],
    grammarNotes: [
      { title: '1. 哪怕……也…… (cho dù... cũng...)', rule: 'Liên từ nhượng bộ giả thiết cực kỳ phổ biến, tương đương 即使……也…… nhưng giàu cảm xúc hơn.', example: '哪怕前路布满荆棘，我们也绝不轻言放弃。' },
      { title: '2. 反之 (fǎnzhī — ngược lại)', rule: 'Liên từ văn viết đặt đầu vế đối lập (tương đương 相反). Cụm hay dùng: 反之亦然 (ngược lại cũng vậy).', example: '尊重他人才能赢得尊重；反之，傲慢无礼只会孤立自己。' },
    ],
    synonymNote: {
      pair: ['许可', '允许'],
      common: 'Đều có nghĩa "cho phép, đồng ý cho làm".',
      diffA: '许可 (Hứa khả): Trang trọng, thiên về cấp phép hành chính/chính thức; có thể làm DANH TỪ (许可证, 得到许可).',
      diffB: '允许 (Doãn hứa): Chỉ là động từ, dùng rộng rãi trong cả đời sống, điều kiện khách quan và tâm lý (条件允许, 允许自己休息).',
    },
    rhetoricNote: { title: '修辞（8）：排比 (Phép điệp cấu trúc / liệt kê song song)', desc: 'Dùng 3 cụm từ/câu có cấu trúc tương đồng liên tiếp (放慢脚步、反思过失、唤起共情) để tăng khí thế và nhịp điệu cho bài viết.' },
    exercises: {
      fillBlank: [
        { id: 'l32-fb1', wordBank: ['哪怕', '反之', '许可', '允许'], sentence: '_____只剩下百分之一的希望，救援队也要付出百分之百的努力。', answer: '哪怕', explanation: 'Cấu trúc nhượng bộ 哪怕……也……' },
        { id: 'l32-fb2', wordBank: ['哪怕', '反之', '许可', '允许'], sentence: '良好的沟通能化解误会；_____，长期冷战只会让裂痕越来越深。', answer: '反之', explanation: 'Ngược lại thì... → 反之.' },
      ],
      multipleChoice: [
        { id: 'l32-mc1', type: '词语辨析 (许可 — 允许)', question: '开办食品加工厂必须依法向监管部门申请卫生_____证。', options: ['允许', '许可', '反之', '哪怕'], answer: 1, explanation: 'Làm danh từ hành chính "许可证" (giấy phép) → chỉ dùng 许可.' },
        { id: 'l32-mc2', type: '课文理解', question: '心理学家认为“适度悲伤”具有哪些积极作用？', options: ['让人永远失去工作动力', '帮助放慢脚步反思过失，并唤起他人的共情与支持', '可以替代心理治疗药物', '让人变得越来越悲观'], answer: 1, explanation: 'Đoạn 1: giúp sống chậm lại suy ngẫm và nhận sự đồng cảm hỗ trợ.' },
      ],
      ordering: [
        { id: 'l32-ord1', chunks: ['学会允许自己', '偶尔脆弱和悲伤', '其实是心理走向', '成熟的重要体现'], answer: '学会允许自己偶尔脆弱和悲伤其实是心理走向成熟的重要体现', translation: 'Học cách cho phép mình thỉnh thoảng yếu đuối buồn bã thực ra là biểu hiện quan trọng của sự trưởng thành tâm lý.' },
      ],
    },
    summaryGuide: {
      points: ['Nỗi buồn không phải yếu đuối: giúp ta chậm lại suy ngẫm và kết nối đồng cảm.', 'Cho phép bản thân giải tỏa (允许悲伤); ngược lại (反之) kìm nén sẽ dễ gây bùng nổ tâm lý.'],
      model: '心理学指出，悲伤也有积极价值，能让人放慢脚步反思并唤起共情。哪怕遭遇挫折，也应允许自己坦然释放情绪；反之，一味压抑反而容易损伤心理健康。有时不妨悲伤片刻，再轻盈出发。',
    },
  },

  {
    id: 'lesson-33',
    book: 'xia',
    number: 33,
    page: 134,
    unit: 'Chủ đề 9: Tinh thông kim cổ (古今博览)',
    titleZh: '怀念慢生活',
    titlePinyin: 'Huáiniàn màn shēnghuó',
    titleVi: 'Nhớ (lúc) sống chậm',
    summaryVi: 'Hồi ức dịu êm về thời "xe ngựa thư từ đều chậm" — khi con người kiên nhẫn chờ một lá thư tay, thong thả thưởng thức từng mùa đổi thay.',
    vocab: mkVocab(33, [
      ['一时', 'yīshí', 'Nhất thời', 'dt./phó.', 'nhất thời, một lúc, thoáng chốc', ['一时之间', '一时冲动'], '面对突如其来的快节奏转型，许多老人一时之间难以适应。', 'Trước sự chuyển mình nhịp sống nhanh đột ngột, nhiều người già nhất thời khó thích nghi.'],
      ['现场', 'xiànchǎng', 'Hiện trường', 'dt.', 'hiện trường, trực tiếp tại chỗ (sự kiện/biểu diễn)', ['活动现场', '现场直播'], '音乐会现场座无虚席，观众们沉浸在悠扬的琴声中。', 'Hiện trường buổi hòa nhạc kín chỗ, khán giả đắm chìm trong tiếng đàn du dương.'],
      ['当场', 'dāngchǎng', 'Đương trường', 'phó.', 'ngay tại chỗ, ngay lúc đó (tính thời điểm)', ['当场答应', '当场揭穿'], '听了老匠人的精湛讲解，评委们当场决定授予他特别贡献奖。', 'Nghe nghệ nhân trình bày, giám khảo ngay tại chỗ quyết định trao giải cống hiến đặc biệt.'],
      ['怀念', 'huáiniàn', 'Hoài niệm', 'đgt.', 'hoài niệm, nhớ thương (quá khứ, cố nhân)', ['无比怀念', '怀念童年'], '人们怀念慢生活，本质上是怀念那份专注当下、不急不躁的心境。', 'Người ta hoài niệm sống chậm bản chất là nhớ tâm thế tập trung vào hiện tại không vội vã.'],
    ]),
    textParagraphs: [
      { zh: '过去没有即时通讯软件，写一封信要等上好几天，院子里邻里们喝茶的喝茶、下棋的下棋，日子过得不紧不慢。如今高铁与外卖让一切触手可及，大家却一时之间常常觉得时间被切得支离破碎。', pinyin: 'Yuànzi lǐ línlǐmen hēchá de hēchá, xiàqí de xiàqí, rìzi guòde bùjǐn bùmàn.', vi: 'Ngày xưa không có nhắn tin tức thì, viết thư phải chờ nhiều ngày, hàng xóm người uống trà kẻ đánh cờ thật thư thả. Nay mọi thứ nhanh chóng nhưng thời gian lại bị xé vụn.' },
      { zh: '我们怀念慢生活，并非想退回物资匮乏的年代，而是渴望在高速运转的现代社会里，为心灵留出一片从容呼吸的绿洲。', pinyin: 'Wǒmen huáiniàn màn shēnghuó, bìngfēi xiǎng tuìhuí wùzī kuìfá de niándài...', vi: 'Ta nhớ sống chậm không phải muốn quay lại thời thiếu thốn mà khao khát giữ cho tâm hồn một ốc đảo bình yên giữa nhịp sống hối hả.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc A 的 A，B 的 B (người thì A, kẻ thì B)', rule: 'Miêu tả cảnh đông người mỗi người làm một việc khác nhau rất sinh động: 聊天的聊天，看书的看书.', example: '周末的公园里非常热闹，散步的散步，唱歌的唱歌，跳舞的跳舞。' },
      { title: '2. 一时 (yīshí — nhất thời, trong chốc lát)', rule: 'Chỉ khoảng thời gian ngắn hoặc tình trạng tạm thời chưa kịp phản ứng (一时半会儿, 一时想不起来).', example: '这个成语我刚才还记得，怎么一时想不起来了？' },
    ],
    synonymNote: {
      pair: ['现场', '当场'],
      common: 'Đều liên quan đến nơi diễn ra sự việc.',
      diffA: '现场 (Hiện trường): DANH TỪ chỉ địa điểm (事故现场, 比赛现场, 赶到现场).',
      diffB: '当场 (Đương trường): PHÓ TỪ chỉ hành động xảy ra ngay tại lúc đó/tại chỗ (当场拒绝, 当场宣布). Không làm tân ngữ cho 到/在.',
    },
    rhetoricNote: { title: '修辞（9）：借代 (Phép hoán dụ)', desc: 'Dùng đặc điểm/sự vật liên quan để thay thế cho đối tượng chính (VD: dùng “白衣天使” chỉ y bác sĩ, “绿洲” chỉ chốn bình yên tâm hồn).' },
    exercises: {
      fillBlank: [
        { id: 'l33-fb1', wordBank: ['一时', '现场', '当场', '怀念'], sentence: '这个问题非常专业，他_____之间也没能给出确切答复。', answer: '一时', explanation: 'Trong nhất thời chưa trả lời ngay được → 一时之间.' },
        { id: 'l33-fb2', wordBank: ['一时', '现场', '当场', '怀念'], sentence: '每逢秋风起，漂泊在外的游子总会格外_____故乡的桂花香。', answer: '怀念', explanation: 'Hoài niệm hương hoa quế quê nhà → 怀念.' },
      ],
      multipleChoice: [
        { id: 'l33-mc1', type: '词语辨析 (现场 — 当场)', question: '消防队员接到报警后五分钟内便迅速赶到了火灾_____。', options: ['当场', '现场', '一时', '反之'], answer: 1, explanation: 'Làm tân ngữ chỉ địa điểm sau "赶到了" → chọn danh từ 现场.' },
        { id: 'l33-mc2', type: '课文理解', question: '作者认为现代人怀念“慢生活”真正渴望的是什么？', options: ['彻底放弃高铁和互联网', '在快节奏社会里为心灵留出从容专注的空间', '回到物资极度匮乏的过去', '每天都不工作只喝茶下棋'], answer: 1, explanation: 'Khao khát giữ khoảng lặng điềm tĩnh cho tâm hồn giữa nhịp sống hiện đại.' },
      ],
      ordering: [
        { id: 'l33-ord1', chunks: ['我们怀念慢生活', '并非想退回过去', '而是渴望为心灵', '留出一片从容的绿洲'], answer: '我们怀念慢生活并非想退回过去而是渴望为心灵留出一片从容的绿洲', translation: 'Ta hoài niệm sống chậm không phải muốn lùi về quá khứ mà khao khát giữ một ốc đảo bình yên cho tâm hồn.' },
      ],
    },
    summaryGuide: {
      points: ['Quá khứ thong thả (喝茶的喝茶、下棋的下棋), hiện đại tiện lợi nhưng thời gian bị cắt vụn.', 'Hoài niệm sống chậm là tìm lại không gian điềm tĩnh tập trung cho tâm hồn.'],
      model: '过去书信往来缓慢，邻里间日子过得从容自在。如今科技让生活无比便捷，时间却常被切碎。人们怀念慢生活，并非想退回过去，而是渴望在快节奏中为心灵留出一片从容呼吸的绿洲。',
    },
  },

  {
    id: 'lesson-34',
    book: 'xia',
    number: 34,
    page: 143,
    unit: 'Chủ đề 9: Tinh thông kim cổ (古今博览)',
    titleZh: '为文物而生的人',
    titlePinyin: 'Wèi wénwù ér shēng de rén',
    titleVi: 'Một người dành cả cuộc đời cho các di vật văn hóa',
    summaryVi: 'Chân dung đầy kính phục về các chuyên gia phục chế cổ vật ở Cố Cung — dành trọn đời người lặng lẽ đánh thức hàng nghìn năm lịch sử từ những mảnh vỡ.',
    vocab: mkVocab(34, [
      ['尚且', 'shàngqiě', 'Thượng thả', 'liên.', 'còn như thế (huống chi... — cặp 尚且……何况……)', ['尚且如此，何况...'], '经验丰富的老专家修复一幅古画尚且需耗时数月，何况初学者呢？', 'Chuyên gia lão luyện phục chế một bức cổ họa còn mất nhiều tháng, huống chi người mới?'],
      ['温和', 'wēnhé', 'Ôn hòa', 'tt.', 'ôn hòa, dịu nhẹ (khí hậu, tính cách, thái độ)', ['性格温和', '气候温和'], '这位文物修复大师性格温和、不骄不躁，在故宫默默坚守了四十年。', 'Bậc thầy phục chế cổ vật này tính cách ôn hòa, lặng lẽ gắn bó 40 năm ở Cố Cung.'],
      ['温柔', 'wēnróu', 'Ôn nhu', 'tt.', 'dịu dàng, êm ái (thường dùng cho phụ nữ, giọng nói, ánh mắt)', ['声音温柔', '温柔体贴'], '她总是用温柔细腻的笔触修补古画上细如发丝的裂痕。', 'Cô luôn dùng nét bút dịu dàng tỉ mỉ vá lại vết nứt mảnh như sợi tóc trên tranh cổ.'],
      ['择一事终一生', 'zé yī shì zhōng yī shēng', 'Trạch nhất sự chung nhất sinh', 'cụm.', 'chọn một nghề gắn bó trọn một đời', ['择一事终一生的匠心'], '正是无数“择一事终一生”的守护者，让中华瑰宝跨越千年依然璀璨。', 'Chính vô số người giữ gìn chọn một nghề trọn một đời đã giúp báu vật nghìn năm vẫn tỏa sáng.'],
    ]),
    textParagraphs: [
      { zh: '当游客在博物馆里为流光溢彩的古董赞叹时，很少有人知道幕后文物修复师付出的漫长心血。面对破碎成上百块的青铜器或脆弱发黄的古书画，普通人尚且不敢轻触，修复师却要屏气凝神，一坐就是一整天。', pinyin: 'Miànduì pòsuì chéng shàngbǎi kuài de qīngtóngqì, pǔtōngrén shàngqiě bùgǎn qīngchù...', vi: 'Khi du khách trầm trồ trước cổ vật trong bảo tàng, ít ai biết công sức thầm lặng của các chuyên gia phục chế tỉ mỉ từng mảnh vỡ suốt hàng tháng trời.' },
      { zh: '他们大多性情温和、耐得住寂寞。对这些为文物而生的人来说，修复不仅是修补器物，更是跨越时空与古人对话，让沉睡千年的文明重获新生。', pinyin: 'Duì zhèxiē wèi wénwù ér shēng de rén lái shuō, xiūfù gèng shì yǔ gǔrén duìhuà.', vi: 'Họ tính tình ôn hòa, chịu được tĩnh lặng — với họ phục chế cổ vật chính là đối thoại vượt thời gian cùng tiền nhân.' },
    ],
    grammarNotes: [
      { title: '1. 尚且……何况…… (đến A còn như vậy, huống chi B)', rule: 'Cấu trúc lập luận tăng tiến cực mạnh trong văn viết HSK 6.', example: '大城市尚且面临人才竞争，小城镇何况不需要更优厚的引才政策？' },
      { title: '2. Giới từ 当 (dāng — khi, vào lúc)', rule: 'Dẫn ra mốc thời gian/hoàn cảnh (当……时 / 当……之际), thường đặt đầu câu.', example: '当夜幕降临之际，古镇的红灯笼次第亮起。' },
    ],
    synonymNote: {
      pair: ['温和', '温柔'],
      common: 'Đều mang nghĩa hiền hòa, dịu nhẹ, không gay gắt.',
      diffA: '温和 (Ôn hòa): Dùng được cho KHÍ HẬU (气候温和), tính cách, thái độ, biện pháp (温和的改革).',
      diffB: '温柔 (Ôn nhu): CHỈ dùng cho người (chủ yếu nữ giới), giọng nói, cử chỉ đầy tình cảm dịu dàng (温柔的眼神). Không dùng cho khí hậu.',
    },
    rhetoricNote: { title: '篇章（5）：过渡 (Câu chuyển đoạn)', desc: 'Dùng câu hoặc từ chuyển tiếp (不仅……更是……, 然而, 与此同时) nối mượt mà giữa hai đoạn văn.' },
    exercises: {
      fillBlank: [
        { id: 'l34-fb1', wordBank: ['尚且', '温和', '温柔'], sentence: '成年人面对突发变故_____需要时间平复心情，何况一个十岁的孩子？', answer: '尚且', explanation: 'Cấu trúc 尚且……何况……' },
        { id: 'l34-fb2', wordBank: ['尚且', '温和', '温柔'], sentence: '这座海滨城市四季如春，气候十分_____宜人。', answer: '温和', explanation: 'Miêu tả khí hậu ôn hòa → 气候温和.' },
      ],
      multipleChoice: [
        { id: 'l34-mc1', type: '词语辨析 (温和 — 温柔)', question: '母亲用_____的声音轻声安慰着受了委屈的小女儿。', options: ['温和', '温柔', '尚且', '现场'], answer: 1, explanation: 'Giọng nói dịu dàng đầy yêu thương của người mẹ → chọn 温柔.' },
        { id: 'l34-mc2', type: '课文理解', question: '在文物修复师眼中，文物修复最深层的意义是什么？', options: ['只是简单的粘合拼图工作', '跨越时空与古人对话，让千年文明重获新生', '为了高价出售古董', '为了让自己出名上电视'], answer: 1, explanation: 'Đoạn 2: đối thoại vượt thời gian với tiền nhân và làm sống lại nền văn minh.' },
      ],
      ordering: [
        { id: 'l34-ord1', chunks: ['文物修复不仅是', '修补破碎的器物', '更是跨越时空', '与古人深度对话'], answer: '文物修复不仅是修补破碎的器物更是跨越时空与古人深度对话', translation: 'Phục chế cổ vật không chỉ là hàn gắn đồ vỡ mà còn là đối thoại sâu sắc vượt thời gian cùng tiền nhân.' },
      ],
    },
    summaryGuide: {
      points: ['Công việc phục chế cổ vật đòi hỏi sự tỉ mỉ, kiên nhẫn lớn lao.', 'Các chuyên gia tính tình ôn hòa (温和), coi phục chế là đối thoại với lịch sử để di sản hồi sinh.'],
      model: '博物馆里璀璨的文物背后，离不开修复师漫长的心血。他们性格温和、耐得住寂寞，用精湛技艺修补破碎古物，更借此跨越时空与古人对话，让千年文明重获新生。',
    },
  },

  {
    id: 'lesson-35',
    book: 'xia',
    number: 35,
    page: 154,
    unit: 'Chủ đề 9: Tinh thông kim cổ (古今博览)',
    titleZh: '走近木版年画',
    titlePinyin: 'Zǒujìn mùbǎn niánhuà',
    titleVi: 'Đến với tranh Tết mộc bản',
    summaryVi: 'Tìm hiểu nghệ thuật khắc gỗ in tranh Tết dân gian Trung Hoa (Dương Liễu Thanh, Đào Hoa Ổ) — mang đậm ước vọng cát tường, bình an mỗi dịp xuân về.',
    vocab: mkVocab(35, [
      ['终究', 'zhōngjiū', 'Chung cứu', 'phó.', 'rốt cuộc, cuối cùng thì vẫn', ['终究会成功', '终究抵不过'], '真正蕴含民族情感的民间艺术，终究不会被时代彻底遗忘。', 'Nghệ thuật dân gian thực sự chứa đựng tình cảm dân tộc rốt cuộc sẽ không bị thời đại lãng quên.'],
      ['连年', 'liánnián', 'Liên niên', 'phó.', 'liên tiếp nhiều năm liền', ['连年有余', '连年丰收'], '木版年画里常见的胖娃娃抱鲤鱼图案，寓意着“连年有余”。', 'Hình em bé ôm cá chép trong tranh Tết mộc bản mang ý nghĩa "liên niên hữu dư" (năm nào cũng dư dả).'],
      ['连续', 'liánxù', 'Liên tục', 'đgt./phó.', 'liên tục không gián đoạn (giờ, ngày, năm, lần)', ['连续三天', '连续获奖'], '为了赶在春节前印完订单，老作坊连续一周灯火通明。', 'Để in kịp đơn hàng trước Tết, xưởng cổ sáng đèn liên tục suốt một tuần.'],
      ['吉祥', 'jíxiáng', 'Cát tường', 'tt.', 'may mắn, tốt lành, cát tường', ['吉祥如意', '吉祥图案'], '色彩艳丽的木版年画寄托着百姓祈求平安吉祥的美好心愿。', 'Tranh Tết mộc bản rực rỡ gửi gắm ước nguyện bình an cát tường của người dân.'],
    ]),
    textParagraphs: [
      { zh: '每逢农历新年，家家户户贴上喜庆的木版年画，便瞬间有了浓浓的年味。从构图、雕版到套色印刷，每一道工序愈是精细，印出的画作愈显得饱满生动，寄托着“连年有余”“吉祥如意”的朴素祈愿。', pinyin: 'Měi yī dào gōngxù yù shì jīngxì, yìnchū de huàzuò yù xiǎnde bǎomǎn shēngdòng.', vi: 'Mỗi dịp Tết, tranh mộc bản mang lại không khí xuân rộn ràng. Công đoạn khắc ván in màu càng tỉ mỉ, bức tranh càng sống động, gửi gắm ước vọng cát tường.' },
      { zh: '尽管现代印刷术高度发达，手工木版年画那份温润的木纹质感与质朴温度终究难以替代。如今它正与文创潮牌跨界合作，重新走进年轻人的视野。', pinyin: 'Shǒugōng mùbǎn niánhuà de zhìpǔ wēndù zhōngjiū nányǐ tìdài.', vi: 'Dù in ấn hiện đại phát triển, chất mộc ấm áp của tranh khắc gỗ thủ công rốt cuộc khó thay thế và nay đang trở lại qua các sản phẩm sáng tạo trẻ trung.' },
    ],
    grammarNotes: [
      { title: '1. 终究 (zhōngjiū — rốt cuộc, cuối cùng thì)', rule: 'Phó từ văn viết nhấn mạnh kết cục tất yếu sau nhiều biến đổi (= 毕竟, 到底).', example: '纸终究包不住火，真相迟早会水落石出。' },
      { title: '2. 愈……愈…… (càng... càng...)', rule: 'Hình thức văn viết trang trọng của 越……越…… (愈演愈烈, 愈发精彩).', example: '这部经典名著愈读愈能体会其中深意。' },
    ],
    synonymNote: {
      pair: ['连年', '连续'],
      common: 'Đều chỉ sự nối tiếp liên tục theo thời gian.',
      diffA: '连年 (Liên niên): CHỈ dùng cho đơn vị NĂM liên tiếp (连年丰收, 连年亏损, 连年有余).',
      diffB: '连续 (Liên tục): Dùng cho MỌI đơn vị thời gian hoặc số lần (连续三小时, 连续五天, 连续三次夺冠).',
    },
    rhetoricNote: { title: '篇章（6）：重复关键词，推进主题', desc: 'Lặp lại có chủ đích từ khóa cốt lõi (木版年画) qua các đoạn giúp mạch văn tập trung và phát triển chủ đề theo chiều sâu.' },
    exercises: {
      fillBlank: [
        { id: 'l35-fb1', wordBank: ['终究', '连年', '连续', '吉祥'], sentence: '面对重重阻力，只要方向正确，坚持不懈_____会看到曙光。', answer: '终究', explanation: 'Cuối cùng rồi cũng sẽ thấy ánh sáng → 终究.' },
        { id: 'l35-fb2', wordBank: ['终究', '连年', '连续', '吉祥'], sentence: '这支年轻的女子排球队凭借顽强拼搏，_____三年蝉联联赛冠军。', answer: '连续', explanation: 'Đi kèm số lượng cụ thể "三年" → 连续三年.' },
      ],
      multipleChoice: [
        { id: 'l35-mc1', type: '词语辨析 (连年 — 连续)', question: '得益于兴修水利和良种推广，这片灌区粮食产量_____丰收。', options: ['连续', '连年', '终究', '尚且'], answer: 1, explanation: 'Cụm cố định "连年丰收" (được mùa liên tiếp nhiều năm).' },
        { id: 'l35-mc2', type: '课文理解', question: '手工木版年画在现代印刷高度发达的今天为何依然珍贵？', options: ['因为手工印刷比机器快得多', '因为它承载温润质感、民俗温度与吉祥寓意，难以替代', '因为现代机器无法印出红色', '因为法律规定每家必须购买'], answer: 1, explanation: 'Chất cảm thủ công ấm áp và giá trị văn hóa cát tường không gì thay thế được.' },
      ],
      ordering: [
        { id: 'l35-ord1', chunks: ['每一道工序', '愈是精细讲究', '印出的木版年画', '愈显得生动传神'], answer: '每一道工序愈是精细讲究印出的木版年画愈显得生动传神', translation: 'Mỗi công đoạn càng tỉ mỉ cầu kỳ, tranh Tết mộc bản in ra càng sống động có hồn.' },
      ],
    },
    summaryGuide: {
      points: ['Tranh Tết mộc bản là tinh hoa dân gian với quy trình khắc in công phu (愈……愈……) mang ý nghĩa cát tường (连年有余).', 'Dù in ấn hiện đại phát triển, giá trị thủ công ấm áp rốt cuộc khó thay thế (终究难以替代) và đang hồi sinh cùng văn hóa sáng tạo.'],
      model: '木版年画工序愈精细，画作愈生动，寄托着百姓连年有余、吉祥如意的祈愿。尽管现代印刷发达，手工木版年画的质朴温度终究难以替代，正通过文创跨界重新走进当代生活。',
    },
  },

  {
    id: 'lesson-36',
    book: 'xia',
    number: 36,
    page: 165,
    unit: 'Chủ đề 9: Tinh thông kim cổ (古今博览)',
    titleZh: '中国古代书院',
    titlePinyin: 'Zhōngguó gǔdài shūyuàn',
    titleVi: 'Trường học Trung Quốc thời xưa',
    summaryVi: 'Khám phá Tứ đại Thư viện cổ Trung Hoa (Nhạc Lộc, Bạch Lộc Động...): tinh thần tự do học thuật, tranh biện công khai và mối quan hệ thầy trò gắn bó.',
    vocab: mkVocab(36, [
      ['一经', 'yījīng', 'Nhất kinh', 'phó.', 'hễ một khi đã qua (bước gì đó) là liền...', ['一经发现', '一经采用', '一经提出'], '书院的“会讲”制度一经开创，便极大地促进了不同学派的交流。', 'Chế độ "hội giảng" của thư viện một khi được khai sáng liền thúc đẩy mạnh giao lưu học thuật.'],
      ['本着', 'běnzhe', 'Bản trước', 'giới.', 'dựa trên, xuất phát từ (nguyên tắc, tinh thần)', ['本着公平原则', '本着求真精神'], '古代书院本着自由探讨的精神，鼓励学生大胆向名师提问。', 'Thư viện cổ xuất phát từ tinh thần thảo luận tự do, khuyến khích học trò mạnh dạn đặt câu hỏi.'],
      ['截止', 'jiézhǐ', 'Tiệt chỉ', 'đgt.', 'kết thúc đến mốc thời gian (chốt hạn)', ['截止日期', '截至目前'], '本届传统文化征文大赛的投稿截止日期为本月底。', 'Hạn chót nộp bài cuộc thi viết văn hóa truyền thống là cuối tháng này.'],
      ['终止', 'zhōngzhǐ', 'Chung chỉ', 'đgt.', 'chấm dứt, đình chỉ hoàn toàn (hợp đồng, quan hệ, dự án)', ['终止合同', '终止合作'], '因不可抗力因素，双方协商一致决定提前终止合作协议。', 'Do bất khả kháng, hai bên thống nhất chấm dứt sớm thỏa thuận hợp tác.'],
    ]),
    textParagraphs: [
      { zh: '岳麓书院、白鹿洞书院……在中国古代教育史上，书院宛如隐于山林的学术圣地。它们本着“修身立德、自由讲学”的宗旨，开创了不同学派同台辩论的“会讲”风气，教学氛围一经形成，便影响了中国数百年。', pinyin: 'Zhōngguó gǔdài shūyuàn běnzhe "xiūshēn lìdé, zìyóu jiǎngxué" de zōngzhǐ...', vi: 'Nhạc Lộc, Bạch Lộc Động... là những thánh địa học thuật xưa với tôn chỉ tu thân lập đức, giảng học tự do và tranh biện học thuật sôi nổi.' },
      { zh: '书院不仅传授经史子集，更注重师生朝夕相处的品格熏陶。尽管传统书院制度已成历史，但其兼容并包、启发思考的教育理念至今仍为现代大学所借鉴。', pinyin: 'Qí jiānróng bìngbāo de jiàoyù lǐniàn zhìjīn réng wéi xiàndài dàxué suǒ jièjiàn.', vi: 'Dù chế độ thư viện cổ đã lùi vào lịch sử, tư tưởng bao dung khai phóng và đối thoại thầy trò vẫn được đại học hiện đại kế thừa.' },
    ],
    grammarNotes: [
      { title: '1. 一经 (yījīng — hễ một khi đã... liền...)', rule: 'Phó từ văn viết đứng trước động từ, nối với 便/就 ở vế sau (一经推出, 一经核实).', example: '这部学术专著一经出版，便在历史学界引起热烈反响。' },
      { title: '2. 本着 + Danh từ + 的原则/精神/态度', rule: 'Lưu ý tránh lỗi 句式杂糅: nói "本着……的原则" (ĐÚNG), KHÔNG nói "本着……为原则" (SAI).', example: '双方本着互利共赢的原则展开了深入会谈。' },
    ],
    synonymNote: {
      pair: ['截止', '终止'],
      common: 'Đều mang nghĩa dừng lại, kết thúc.',
      diffA: '截止 (Tiệt chỉ): Chốt dừng đến một MỐC THỜI GIAN quy định (报名截止, 截止时间). Không mang tân ngữ sự việc.',
      diffB: '终止 (Chung chỉ): Chấm dứt hẳn một QUÁ TRÌNH / HỢP ĐỒNG / QUAN HỆ đang diễn ra (终止合同, 终止比赛).',
    },
    rhetoricNote: { title: '篇章（7）：论点 + 例证 (Luận điểm + Dẫn chứng)', desc: 'Nêu luận điểm khái quát trước rồi đưa ví dụ cụ thể (岳麓书院、会讲制度) để chứng minh thuyết phục.' },
    exercises: {
      fillBlank: [
        { id: 'l36-fb1', wordBank: ['一经', '本着', '截止', '终止'], sentence: '所有参赛作品_____录用，主办方将颁发荣誉证书并支付稿酬。', answer: '一经', explanation: 'Hễ một khi được tuyển chọn → 一经录用.' },
        { id: 'l36-fb2', wordBank: ['一经', '本着', '截止', '终止'], sentence: '评审团队_____公开透明、实事求是的原则完成了全部打分工作。', answer: '本着', explanation: 'Cấu trúc 本着……的原则.' },
      ],
      multipleChoice: [
        { id: 'l36-mc1', type: '词语辨析 (截止 — 终止)', question: '由于暴雨导致场地严重积水，裁判组不得不宣布提前_____比赛。', options: ['截止', '终止', '一经', '本着'], answer: 1, explanation: 'Chấm dứt hẳn trận đấu đang diễn ra → 终止比赛.' },
        { id: 'l36-mc2', type: '课文理解', question: '中国古代书院最值得现代教育借鉴的核心理念是什么？', options: ['完全封闭拒绝与外界交流', '自由讲学、兼容并包、注重启发思考与品格熏陶', '只要求学生死记硬背标准答案', '学生之间禁止展开学术辩论'], answer: 1, explanation: 'Giảng học tự do, bao dung đa học phái và chú trọng rèn nhân cách.' },
      ],
      ordering: [
        { id: 'l36-ord1', chunks: ['古代书院本着', '自由讲学的宗旨', '开创了不同学派', '同台辩论的优良风气'], answer: '古代书院本着自由讲学的宗旨开创了不同学派同台辩论的优良风气', translation: 'Thư viện cổ dựa trên tôn chỉ giảng học tự do đã mở ra phong khí tranh biện giữa các học phái.' },
      ],
    },
    summaryGuide: {
      points: ['Thư viện cổ (Nhạc Lộc, Bạch Lộc Động) theo tôn chỉ giảng học tự do (本着自由讲学宗旨) và mở ra chế độ hội giảng.', 'Tinh thần bao dung, khơi gợi tư duy và hun đúc nhân cách vẫn giàu giá trị với giáo dục hiện đại.'],
      model: '中国古代书院本着修身立德、自由讲学的宗旨，一经开创便以开放辩论的“会讲”风气影响深远。其兼容并包、启发思考与品格熏陶的理念，至今仍为现代大学所借鉴。',
    },
  },

  {
    id: 'lesson-37',
    book: 'xia',
    number: 37,
    page: 176,
    unit: 'Chủ đề 10: Theo dấu các chủ đề nóng hổi (热点追踪)',
    titleZh: '警察的故事',
    titlePinyin: 'Jǐngchá de gùshi',
    titleVi: 'Chuyện của cảnh sát',
    summaryVi: 'Góc nhìn chân thực và ấm áp về công việc thường nhật của người cảnh sát: không chỉ phá án gay cấn mà còn kiên nhẫn giải quyết bao chuyện dân sinh, bảo vệ bình yên từng góc phố.',
    vocab: mkVocab(37, [
      ['起见', 'qǐjiàn', 'Khởi kiến', 'trợ.', 'vì mục đích... (cấu trúc 为……起见)', ['为安全起见', '为稳妥起见'], '为市民出行安全起见，交警在暴雨夜一直坚守在积水路口疏导交通。', 'Vì sự an toàn đi lại của người dân, cảnh sát giao thông bám trụ suốt đêm mưa bão điều tiết giao thông.'],
      ['暂且', 'zànqiě', 'Tạm thả', 'phó.', 'tạm thời (hãy tạm làm vậy trước đã)', ['暂且不说', '暂且住下'], '案情细节暂且保密，警方会在核实清楚后第一时间向社会公布。', 'Chi tiết vụ án tạm thời giữ mật, cảnh sát sẽ công bố ngay sau khi xác minh rõ.'],
      ['恐惧', 'kǒngjù', 'Khủng cụ', 'đgt./dt.', 'sợ hãi, nỗi sợ (tâm lý bên trong của người)', ['克服恐惧', '内心恐惧'], '面对手持利器的嫌疑人，老民警克服内心恐惧，果断上前保护群众。', 'Trước nghi phạm cầm hung khí, cảnh sát lão luyện vượt qua nỗi sợ lao lên bảo vệ người dân.'],
      ['恐怖', 'kǒngbù', 'Khủng bố', 'tt.', 'rùng rợn, kinh hoàng, khủng bố (tính chất gây sợ hãi)', ['恐怖分子', '恐怖电影'], '反恐特警常年高强度演练，只为坚决打击一切恐怖犯罪活动。', 'Cảnh sát đặc nhiệm chống khủng bố tập luyện quanh năm để trấn áp mọi tội phạm khủng bố.'],
    ]),
    textParagraphs: [
      { zh: '在影视作品里，警察总是伴随警笛与追逐战登场；而在现实生活中，社区民警的日常更多是帮迷路老人找回家、化解邻里纠纷、在深夜巡逻排查隐患。', pinyin: 'Zài xiànshí shēnghuó zhōng, shèqū mínjǐng de rìcháng gèng duō shì bāng mílù lǎorén zhǎo huíjiā...', vi: 'Khác với phim ảnh rượt đuổi, công việc hằng ngày của cảnh sát khu vực phần lớn là đưa cụ già lạc về nhà, hòa giải xóm giềng và tuần tra đêm.' },
      { zh: '为群众安全起见，他们节假日往往暂且放下与家人的团聚，默默守卫城市安宁。每当危险降临，普通人会本能产生恐惧，他们却选择逆向而行，用血肉之躯筑起平安防线。', pinyin: 'Wèi qúnzhòng ānquán qǐjiàn, tāmen chángcháng zànqiě fàngxià tuánjù, shǒuwèi chéngshì ānníng.', vi: 'Vì an toàn người dân, họ thường tạm gác sum họp ngày lễ, sẵn sàng đi ngược dòng nguy hiểm để giữ bình yên cho thành phố.' },
    ],
    grammarNotes: [
      { title: '1. 为……起见 (wèi... qǐjiàn — vì mục đích...)', rule: 'Cấu trúc văn viết đặt đầu câu chỉ mục đích bảo đảm điều tốt đẹp (为安全起见, 为慎重起见, 为节约时间起见).', example: '为慎重起见，合同签署前最好再请法务部门审核一遍。' },
      { title: '2. Phó từ 暂且 (zànqiě — tạm thời)', rule: 'Giống 暂时 nhưng thường mang sắc thái "tạm gác lại / tạm chấp nhận phương án hiện tại".', example: '这件事的最终方案暂且搁置，我们先解决眼前最紧迫的难题。' },
    ],
    synonymNote: {
      pair: ['恐惧', '恐怖'],
      common: 'Đều liên quan đến cảm giác sợ hãi mạnh mẽ.',
      diffA: '恐惧 (Khủng cụ): Động từ / danh từ chỉ TÂM LÝ SỢ HÃI của con người (感到恐惧, 消除恐惧).',
      diffB: '恐怖 (Khủng bố): Tính từ miêu tả TÍNH CHẤT rùng rợn, đáng sợ của sự vật/hành vi (气氛恐怖, 恐怖袭击, 恐怖片).',
    },
    rhetoricNote: { title: '篇章（8）：照应 (Phép hô ứng đầu – cuối)', desc: 'Phần kết quay lại đối ứng với chi tiết mở đầu (mở bằng cảnh sát trên phim vs đời thường, kết bằng hình ảnh bảo vệ bình yên đời thực) giúp bài văn chặt chẽ.' },
    exercises: {
      fillBlank: [
        { id: 'l37-fb1', wordBank: ['起见', '暂且', '恐惧', '恐怖'], sentence: '为公平_____，本次演讲比赛采取评委现场匿名打分制。', answer: '起见', explanation: 'Cấu trúc 为公平起见.' },
        { id: 'l37-fb2', wordBank: ['起见', '暂且', '恐惧', '恐怖'], sentence: '天色已晚山路湿滑，我们_____在山脚客栈休息一晚，明天再上山。', answer: '暂且', explanation: 'Tạm thời nghỉ lại một đêm → 暂且.' },
      ],
      multipleChoice: [
        { id: 'l37-mc1', type: '词语辨析 (恐惧 — 恐怖)', question: '通过反复登台演练，她终于彻底克服了对公开演讲的_____心理。', options: ['恐怖', '恐惧', '暂且', '起见'], answer: 1, explanation: 'Tâm lý sợ hãi bên trong con người → 恐惧心理.' },
        { id: 'l37-mc2', type: '课文理解', question: '现实中社区民警的工作与影视剧中的形象有什么不同？', options: ['现实中完全不需要出警', '现实中更多是处理琐碎民生、排查隐患、默默守护社区安宁', '现实中每天都在进行激烈枪战', '现实中只在节假日工作'], answer: 1, explanation: 'Phần lớn là công việc dân sinh thầm lặng và bảo vệ bình yên từng góc phố.' },
      ],
      ordering: [
        { id: 'l37-ord1', chunks: ['为群众安全起见', '他们常常暂且放下', '与家人的团聚', '默默守卫城市安宁'], answer: '为群众安全起见他们常常暂且放下与家人的团聚默默守卫城市安宁', translation: 'Vì an toàn của người dân, họ thường tạm gác sum họp gia đình để lặng lẽ giữ bình yên cho thành phố.' },
      ],
    },
    summaryGuide: {
      points: ['Công việc đời thực của cảnh sát gắn với những việc dân sinh bình dị chứ không chỉ phá án trên phim.', 'Vì an toàn người dân (为安全起见), họ tạm gác sum họp (暂且放下) và vượt qua nỗi sợ (恐惧) để giữ bình yên.'],
      model: '现实中的社区民警并非只存在于影视追逐战里，更多时候是在琐碎民生与深夜巡逻中守护平安。为群众安全起见，他们常暂且放下节假日团聚，在危难时刻克服恐惧逆向而行。',
    },
  },

  {
    id: 'lesson-38',
    book: 'xia',
    number: 38,
    page: 187,
    unit: 'Chủ đề 10: Theo dấu các chủ đề nóng hổi (热点追踪)',
    titleZh: '慧眼捕捉商机。',
    titlePinyin: 'Huìyǎn bǔzhuō shāngjī.',
    titleVi: '"Tuệ nhãn" nắm bắt thời cơ',
    summaryVi: 'Cơ hội kinh doanh luôn ẩn giấu trong những bất tiện nhỏ nhặt của đời sống — người có con mắt tinh tường biết quan sát nhu cầu thực và kiên trì thử nghiệm sẽ nắm bắt được thời cơ.',
    vocab: mkVocab(38, [
      ['屡次', 'lǚcì', 'Lũ thứ', 'phó.', 'nhiều lần, hết lần này đến lần khác', ['屡次失败', '屡次尝试'], '他在创业初期屡次碰壁，却始终没有放弃改进产品。', 'Thời kỳ đầu khởi nghiệp anh nhiều lần vấp ngã nhưng chưa từng bỏ cuộc cải tiến sản phẩm.'],
      ['依据', 'yījù', 'Y cứ', 'giới./dt.', 'căn cứ vào, dựa theo; cơ sở căn cứ', ['依据市场需求', '科学依据'], '商业决策必须依据扎实的市场调研数据，而非凭空臆测。', 'Quyết định kinh doanh phải căn cứ vào dữ liệu khảo sát thực tế chứ không đoán mò.'],
      ['就近', 'jiùjìn', 'Tựu cận', 'phó.', 'ở ngay gần đó, chọn nơi gần nhất', ['就近取材', '就近入学'], '社区便利店让居民可以就近购买生鲜蔬果，省去奔波之苦。', 'Cửa hàng tiện lợi khu dân cư giúp cư dân mua rau quả tươi ngay gần nhà.'],
      ['商机', 'shāngjī', 'Thương cơ', 'dt.', 'cơ hội kinh doanh, thời cơ thương mại', ['捕捉商机', '蕴藏商机'], '普通人眼中的生活不便，在创业者看来往往蕴藏着巨大商机。', 'Sự bất tiện đời thường trong mắt người khác lại thường ẩn chứa thời cơ kinh doanh lớn với người khởi nghiệp.'],
    ]),
    textParagraphs: [
      { zh: '许多改变了人们生活的成功企业，最初都源于一个极其微小的痛点。当大家习以为常地抱怨排队太久或购物不便时，拥有“慧眼”的创业者却能依据细微观察，从中捕捉到难得的商机。', pinyin: 'Yōngyǒu "huìyǎn" de chuàngyèzhě néng yījù xìwēi guānchá, bǔzhuō dào shāngjī.', vi: 'Nhiều doanh nghiệp thành công khởi nguồn từ một bất tiện rất nhỏ — người có "tuệ nhãn" dựa vào quan sát tinh tế để nắm bắt thời cơ.' },
      { zh: '当然，发现商机只是第一步。面对初期屡次试错，唯有坚持就近倾听用户反馈、持续打磨产品价值，才能把转瞬即逝的灵感转化为长久基业。', pinyin: 'Miànduì chūqī lǚcì shìcuò, wéiyǒu chíxù dǎmó chǎnpǐn jiàzhí...', vi: 'Tất nhiên thấy thời cơ mới là bước đầu; trước nhiều lần thử sai, phải liên tục lắng nghe người dùng và mài giũa giá trị sản phẩm mới tạo nên sự nghiệp bền lâu.' },
    ],
    grammarNotes: [
      { title: '1. 屡次 (lǚcì — nhiều lần liên tiếp)', rule: 'Phó từ văn viết nhấn mạnh hành động lặp lại nhiều lần (屡次获奖, 屡次受挫, 屡次提醒).', example: '这项创新技术屡次在国际发明展上摘得金奖。' },
      { title: '2. 依据 (yījù — căn cứ vào / cơ sở)', rule: 'Vừa là giới từ (依据法律, 依据事实), vừa là danh từ (法律依据, 理论依据).', example: '你的这个推断有充分的事实依据吗？' },
    ],
    synonymNote: {
      pair: ['就近', '附近'],
      common: 'Đều liên quan đến vị trí gần.',
      diffA: '就近 (Tựu cận): PHÓ TỪ đứng trước động từ nghĩa "chọn làm ngay ở chỗ gần nhất" (就近就医, 就近取材). KHÔNG đứng sau 在.',
      diffB: '附近 (Phụ cận): DANH TỪ chỉ khu vực lân cận (在学校附近, 附近的超市).',
    },
    rhetoricNote: { title: '修辞（10）：反复 (Phép điệp ngữ nhấn mạnh)', desc: 'Lặp lại có chủ ý một từ/cụm từ quan trọng để khắc sâu cảm xúc và nhịp điệu hùng biện.' },
    exercises: {
      fillBlank: [
        { id: 'l38-fb1', wordBank: ['屡次', '依据', '就近', '商机'], sentence: '面对_____失败，他并没有气馁，而是仔细复盘原因重新再来。', answer: '屡次', explanation: 'Nhiều lần thất bại liên tiếp → 屡次失败.' },
        { id: 'l38-fb2', wordBank: ['屡次', '依据', '就近', '商机'], sentence: '政府出台政策，保障外来务工人员子女能够_____入学。', answer: '就近', explanation: 'Nhập học tại trường gần nơi ở nhất → 就近入学.' },
      ],
      multipleChoice: [
        { id: 'l38-mc1', type: '词语辨析 (就近 — 附近)', question: '我们公司_____新开了一家环境优雅的书吧，午休时常去坐坐。', options: ['就近', '附近', '屡次', '依据'], answer: 1, explanation: 'Danh từ chỉ vị trí "gần công ty chúng tôi" → chọn 附近.' },
        { id: 'l38-mc2', type: '课文理解', question: '发现商机之后，创业者怎样才能把灵感转化为长久基业？', options: ['靠运气等待客户上门', '不畏屡次试错，倾听用户反馈并持续打磨产品价值', '不断频繁更换创业方向', '只依靠巨额广告宣传'], answer: 1, explanation: 'Kiên trì vượt qua thử sai, lắng nghe người dùng và mài giũa giá trị sản phẩm.' },
      ],
      ordering: [
        { id: 'l38-ord1', chunks: ['商业决策必须', '依据扎实的调研数据', '而不是凭空', '主观臆测'], answer: '商业决策必须依据扎实的调研数据而不是凭空主观臆测', translation: 'Quyết định kinh doanh phải căn cứ vào dữ liệu khảo sát vững chắc chứ không đoán mò chủ quan.' },
      ],
    },
    summaryGuide: {
      points: ['Thời cơ kinh doanh (商机) thường ẩn trong những bất tiện nhỏ hàng ngày.', 'Người có tuệ nhãn biết căn cứ vào quan sát (依据) và không ngại thử sai nhiều lần (屡次) để hoàn thiện sản phẩm.'],
      model: '许多成功企业源于生活中的微小痛点，有慧眼的创业者能依据细微观察捕捉商机。面对初期屡次试错，唯有持续倾听用户反馈并打磨产品价值，才能将灵感转化为长久事业。',
    },
  },

  {
    id: 'lesson-39',
    book: 'xia',
    number: 39,
    page: 198,
    unit: 'Chủ đề 10: Theo dấu các chủ đề nóng hổi (热点追踪)',
    titleZh: '互联网时代的生活',
    titlePinyin: 'Hùliánwǎng shídài de shēnghuó',
    titleVi: 'Cuộc sống trong thời đại Internet',
    summaryVi: 'Bức tranh hai mặt của đời sống kỷ nguyên số: kết nối tức thời, tri thức mở rộng vô biên, nhưng đòi hỏi bản lĩnh sàng lọc thông tin và giữ sự gắn kết thực ngoài đời.',
    vocab: mkVocab(39, [
      ['任意', 'rènyì', 'Nhậm ý', 'phó./tt.', 'tùy ý, bất kỳ, không bị giới hạn', ['任意选择', '任意篡改'], '打开在线课堂，学习者可以在任意时间、任意地点学习名校课程。', 'Mở lớp học trực tuyến, người học có thể học khóa học trường danh tiếng vào bất kỳ lúc nào, bất cứ đâu.'],
      ['尚未', 'shàngwèi', 'Thượng vị', 'phó.', 'vẫn chưa (văn viết = 还没有)', ['尚未解决', '尚未普及'], '尽管人工智能发展迅猛，但网络信息甄别机制尚未完全成熟。', 'Dù AI phát triển nhanh nhưng cơ chế sàng lọc tin giả trên mạng vẫn chưa hoàn toàn chín muồi.'],
      ['乐趣', 'lèqù', 'Lạc thú', 'dt.', 'niềm vui thú có chiều sâu (từ hoạt động mang lại)', ['生活乐趣', '无穷乐趣'], '在享受数字便利的同时，别忘了线下与亲友面对面交流的乐趣。', 'Tận hưởng tiện ích số nhưng đừng quên niềm vui trò chuyện trực tiếp cùng người thân.' ],
      ['兴趣', 'xìngqù', 'Hứng thú', 'dt.', 'sự hứng thú, sở thích (tâm lý muốn tìm hiểu)', ['产生兴趣', '浓厚兴趣'], '互联网让冷门小众的兴趣爱好者也能迅速找到志同道合的伙伴。', 'Internet giúp những người có sở thích ít phổ biến cũng nhanh chóng tìm được bạn đồng hành.'],
    ]),
    textParagraphs: [
      { zh: '在互联网时代，购物、办公、学习几乎都可以随时随地任意切换。海量公开课让偏远地区的孩子也能接触优质教育资源，生活效率达到了前所未有的高度。', pinyin: 'Zài hùliánwǎng shídài, gòuwù, bàngōng, xuéxí jīhū dōu kěyǐ suíshí suídì rènyì qiēhuàn.', vi: 'Trong thời đại Internet, mua sắm, làm việc, học tập có thể chuyển đổi tùy ý mọi lúc mọi nơi, giúp trẻ vùng xa tiếp cận giáo dục chất lượng cao.' },
      { zh: '然而，信息过载与网络谣言治理尚未彻底解决。唯有保持独立思考的习惯、善用网络拓展兴趣，同时珍惜现实中的人情温暖与生活乐趣，我们才能真正成为互联网时代的主人。', pinyin: 'Rán\'ér, xìnxī guòzǎi yǔ yáoyán zhìlǐ shàngwèi chèdǐ jiějué...', vi: 'Tuy nhiên quá tải thông tin và tin giả vẫn chưa giải quyết triệt để; cần giữ tư duy độc lập và trân trọng niềm vui đời thực để làm chủ kỷ nguyên số.' },
    ],
    grammarNotes: [
      { title: '1. 任意 (rènyì — tùy ý, bất kỳ)', rule: 'Làm trạng ngữ hoặc định ngữ: 任意发挥 (tích cực/trung tính), 任意破坏 (tiêu cực — tùy tiện phá hoại).', example: '公共场所的文物严禁游客任意触摸或刻画。' },
      { title: '2. 尚未 (shàngwèi — vẫn chưa)', rule: 'Phó từ văn viết trang trọng của 还没有, hay gặp trong tin tức và bài đọc HSK 6 (尚未完成, 尚未公布).', example: '该项考古发掘的最终报告目前尚未对外正式公布。' },
    ],
    synonymNote: {
      pair: ['乐趣', '兴趣'],
      common: 'Đều chỉ cảm giác vui thích liên quan đến một hoạt động.',
      diffA: '乐趣 (Lạc thú): Niềm vui, sự thú vị mà hoạt động MANG LẠI (充满乐趣, 体会到……的乐趣). Không nói 对……有乐趣.',
      diffB: '兴趣 (Hứng thú): Tâm lý yêu thích, muốn tìm hiểu của CON NGƯỜI hướng tới đối tượng (对……有兴趣 / 培养兴趣).',
    },
    rhetoricNote: { title: '修辞（11）：夸张 (Phép nói quá / khoa trương)', desc: 'Phóng đại hoặc thu nhỏ có chủ đích để làm nổi bật đặc trưng sự vật (VD: 眨眼之间传遍全球, 书山有路).' },
    exercises: {
      fillBlank: [
        { id: 'l39-fb1', wordBank: ['任意', '尚未', '乐趣', '兴趣'], sentence: '截至目前，关于该片古遗址的确切建造年代，学界_____达成一致结论。', answer: '尚未', explanation: 'Vẫn chưa đạt được kết luận thống nhất → 尚未.' },
        { id: 'l39-fb2', wordBank: ['任意', '尚未', '乐趣', '兴趣'], sentence: '这款音乐软件允许用户_____调节音轨节奏，创造个性旋律。', answer: '任意', explanation: 'Tùy ý điều chỉnh nhịp điệu → 任意调节.' },
      ],
      multipleChoice: [
        { id: 'l39-mc1', type: '词语辨析 (乐趣 — 兴趣)', question: '她从小就对天文学产生了浓厚的_____，立志成为一名宇航员。', options: ['乐趣', '兴趣', '任意', '尚未'], answer: 1, explanation: 'Cấu trúc "对……产生浓厚的兴趣" → chỉ dùng 兴趣.' },
        { id: 'l39-mc2', type: '课文理解', question: '如何在互联网时代真正做“时代的主人”？', options: ['彻底断网不再使用智能手机', '保持独立思考，善用网络拓展兴趣，同时珍惜现实生活乐趣', '轻信网上转发量最高的所有消息', '把所有社交活动全部搬到线上'], answer: 1, explanation: 'Giữ tư duy độc lập, tận dụng mạng lưới mở rộng sở thích và trân trọng đời sống thực.' },
      ],
      ordering: [
        { id: 'l39-ord1', chunks: ['唯有保持独立思考', '并珍惜现实中的生活乐趣', '我们才能真正成为', '互联网时代的主人'], answer: '唯有保持独立思考并珍惜现实中的生活乐趣我们才能真正成为互联网时代的主人', translation: 'Chỉ khi giữ tư duy độc lập và trân trọng niềm vui đời thực, ta mới thực sự làm chủ thời đại Internet.' },
      ],
    },
    summaryGuide: {
      points: ['Internet cho phép học tập làm việc linh hoạt tùy ý (任意切换), nâng cao hiệu suất.', 'Nhưng quá tải thông tin và tin giả vẫn chưa xử lý triệt để (尚未彻底解决) → cần tư duy độc lập và giữ niềm vui đời thực (生活乐趣).'],
      model: '互联网让学习与生活可以随时随地任意切换，极大提升了效率，但信息过载与谣言治理尚未完全解决。唯有保持独立思考、善用网络拓展兴趣并珍惜现实生活乐趣，才能真正成为互联网时代的主人。',
    },
  },

  {
    id: 'lesson-40',
    book: 'xia',
    number: 40,
    page: 208,
    unit: 'Chủ đề 10: Theo dấu các chủ đề nóng hổi (热点追踪)',
    titleZh: '人类超能力会改变世界纪录吗？',
    titlePinyin: 'Rénlèi chāonénglì huì gǎibiàn shìjiè jìlù ma?',
    titleVi: 'Siêu năng lực của con người có làm thay đổi kỷ lục thế giới?',
    summaryVi: 'Bài kết thúc trọn bộ Giáo trình chuẩn HSK 6: khám phá giới hạn thể chất và ý chí con người — từ khoa học thể thao, công nghệ hỗ trợ đến tinh thần kiên cường không ngừng vượt qua chính mình.',
    vocab: mkVocab(40, [
      ['放在眼里', 'fàngzài yǎnlǐ', 'Phóng tại nhãn lý', 'cụm.', 'coi ra gì, để vào mắt (thường dùng phủ định: 不把……放在眼里)', ['不把困难放在眼里'], '真正的冠军从不轻视对手，也不会把任何一道难关不放在眼里。', 'Nhà vô địch thực thụ không bao giờ khinh địch cũng luôn tôn trọng từng thử thách.'],
      ['不无', 'bùwú', 'Bất vô', 'phó.', 'không phải không có (= 很有, 颇有 — phủ định kép uyển chuyển)', ['不无道理', '不无关系', '不无裨益'], '科学家关于基因与科技提升运动极限的预测，其实不无道理。', 'Dự đoán của nhà khoa học về gen và công nghệ nâng giới hạn thể thao kỳ thực không phải không có lý.'],
      ['顽强', 'wánqiáng', 'Ngoan cường', 'tt.', 'ngoan cường, bền bỉ không chịu khuất phục (nhấn mạnh đấu tranh)', ['顽强拼搏', '生命力顽强'], '无数世界纪录的诞生，都凝聚着运动员顽强拼搏的汗水。', 'Sự ra đời của vô số kỷ lục thế giới đều kết tinh mồ hôi chiến đấu ngoan cường của vận động viên.'],
      ['坚强', 'jiānqiáng', 'Kiên cường', 'tt.', 'kiên cường, vững vàng mạnh mẽ (ý chí, tính cách)', ['意志坚强', '坚强后盾'], '面对伤病低谷，她以坚强的意志重返赛场并刷新了个人最好成绩。', 'Trước giai đoạn chấn thương, cô bằng ý chí kiên cường trở lại sân đấu và phá kỷ lục cá nhân.'],
    ]),
    textParagraphs: [
      { zh: '百米跑进九秒五、跳高突破两米五——人类体能的极限究竟在哪里？有人认为未来科技与基因研究或将催生“超能力”刷新一切世界纪录，这种猜想听起来科幻，其实不无道理。', pinyin: 'Rénlèi tǐnéng de jíxiàn jiūjìng zài nǎlǐ? Zhè zhǒng cāixiǎng qíshí bùwú dàolǐ.', vi: 'Giới hạn thể chất con người nằm ở đâu? Giả thuyết công nghệ và nghiên cứu gen có thể giúp phá vỡ mọi kỷ lục nghe như viễn tưởng nhưng kỳ thực không phải không có lý.' },
      { zh: '然而，体育竞技最动人之处，从来不是冰冷的基因改造，而是普通人凭着坚强意志与顽强拼搏，一次次向极限发起挑战的精神。先总说科学赋能，再分说拼搏之魂——永不言弃，才是人类最伟大的“超能力”。', pinyin: 'Yǒng bù yánqì, cái shì rénlèi zuì wěidà de "chāonénglì".', vi: 'Nhưng điều lay động nhất của thể thao không phải biến đổi gen mà là tinh thần kiên cường ngoan cường của con người vượt qua giới hạn — không bao giờ bỏ cuộc mới là "siêu năng lực" vĩ đại nhất!' },
    ],
    grammarNotes: [
      { title: '1. (把)……放在眼里 (coi ra gì — thường dùng phủ định 不放在眼里)', rule: 'Biểu thị thái độ coi thường hoặc không sợ hãi trước đối thủ/khó khăn.', example: '他仗着自己经验丰富，根本没把这次新挑战放在眼里，结果吃了大亏。' },
      { title: '2. 不无 (bùwú — không phải không có)', rule: 'Phủ định kép văn viết mang sắc thái khách quan, khiêm tốn (不无道理, 不无关系, 不无遗憾).', example: '她的成功与平时日积月累的严格训练不无关系。' },
    ],
    synonymNote: {
      pair: ['顽强', '坚强'],
      common: 'Đều là tính từ khen ngợi sức mạnh ý chí, không dễ bị đánh bại.',
      diffA: '顽强 (Ngoan cường): Nhấn mạnh sự BỀN BỈ ĐẤU TRANH không chịu khuất phục trước nghịch cảnh/kẻ thù (顽强拼搏, 顽强抵抗, 生命力顽强).',
      diffB: '坚强 (Kiên cường): Nhấn mạnh sự VỮNG VÀNG, mạnh mẽ từ nội tâm hoặc làm chỗ dựa (意志坚强, 坚强后盾, 性格坚强).',
    },
    rhetoricNote: { title: '篇章（9）：先总说，再分说 (Kết cấu Tổng – Phân)', desc: 'Mở đầu khái quát luận điểm tổng quát rồi phân tích chi tiết từng phương diện — kết cấu vàng cho bài đọc hiểu và viết luận HSK 6.' },
    exercises: {
      fillBlank: [
        { id: 'l40-fb1', wordBank: ['放在眼里', '不无', '顽强', '坚强'], sentence: '老教练的这番分析切中要害，听起来确实_____道理。', answer: '不无', explanation: 'Cụm cố định 不无道理 (không phải không có lý).' },
        { id: 'l40-fb2', wordBank: ['放在眼里', '不无', '顽强', '坚强'], sentence: '落后两局的绝境下，球队展现出_____的斗志，最终实现惊天逆转。', answer: '顽强', explanation: 'Chiến đấu ngoan cường không khuất phục → 顽强的斗志.' },
      ],
      multipleChoice: [
        { id: 'l40-mc1', type: '词语辨析 (顽强 — 坚强)', question: '家人始终如一的理解与陪伴，是他逐梦路上最_____的后盾。', options: ['顽强', '坚强', '不无', '尚未'], answer: 1, explanation: 'Cụm cố định "坚强的后盾" (hậu thuẫn vững chắc) → chọn 坚强.' },
        { id: 'l40-mc2', type: '课文理解', question: '文章结尾认为人类最伟大的“超能力”究竟是什么？', options: ['昂贵的基因改造技术', '坚强意志、顽强拼搏、永不言弃的精神', '完全依靠外骨骼机器人', '打破所有体育比赛规则'], answer: 1, explanation: 'Tinh thần kiên cường, chiến đấu ngoan cường và không bao giờ bỏ cuộc.' },
      ],
      ordering: [
        { id: 'l40-ord1', chunks: ['坚强意志与顽强拼搏', '永不言弃的精神', '才是人类最伟大的', '真正超能力'], answer: '坚强意志与顽强拼搏永不言弃的精神才是人类最伟大的真正超能力', translation: 'Ý chí kiên cường, tinh thần chiến đấu ngoan cường không bỏ cuộc mới là siêu năng lực vĩ đại nhất của nhân loại.' },
      ],
    },
    summaryGuide: {
      points: ['Giả thuyết công nghệ nâng giới hạn kỷ lục thế giới không phải không có lý (不无道理).', 'Nhưng điều vĩ đại nhất của thể thao và nhân loại chính là ý chí kiên cường (坚强), ngoan cường không bỏ cuộc (顽强拼搏).'],
      model: '关于未来科技和基因研究能否催生“超能力”改写世界纪录的猜想，其实不无道理。然而体育最动人之处，在于人类凭借坚强意志与顽强拼搏不断挑战自我——永不言弃，才是人类最伟大的“超能力”。',
    },
  },
];
