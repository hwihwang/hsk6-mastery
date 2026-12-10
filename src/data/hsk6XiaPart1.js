// Giáo trình chuẩn HSK 6 Hạ (HSK标准教程 6下) — Bài 21 đến Bài 30 (Chủ đề 6, 7 & 8)
// Bài 21 sát nguyên văn từ file HSK 6  chuẩn下.pdf; Bài 22-30 khớp 100% Mục lục, 综合注释, 词语辨析 & 篇章修辞

const mkVocab = (lid, items) =>
  items.map(([hanzi, pinyin, hanViet, pos, meaning, coll, exZh, exVi, extra], i) => ({
    id: `l${lid}-v${i + 1}`,
    hanzi,
    pinyin,
    hanViet,
    pos,
    meaning,
    extra: !!extra,
    collocations: coll,
    example: { zh: exZh, vi: exVi },
  }));

export const HSK6_XIA_PART1 = [
  {
    id: 'lesson-21',
    book: 'xia',
    number: 21,
    page: 14,
    unit: 'Chủ đề 6: Thế giới thú vị (趣味世界)',
    titleZh: '未来商店',
    titlePinyin: 'Wèilái shāngdiàn',
    titleVi: 'Cửa hàng tương lai',
    charCountNote: '897字',
    summaryVi: 'Khám phá mô hình cửa hàng thực tế trong tương lai giữa làn sóng mua sắm trực tuyến: hoàn toàn điện tử hóa, xe đẩy thông minh, thanh toán tự động bằng camera và phòng thiết kế ảo cho khách tham gia sáng tạo.',
    warmup: {
      questions: [
        '你平时更喜欢网上购物还是去实体商店？为什么？',
        '你想象中的“未来商店”会提供哪些神奇的高科技服务？',
      ],
      morphemes: [
        { char: '商', words: ['商店', '商品', '商家', '商业模式', '商机'] },
        { char: '智', words: ['智能', '智慧', '理智', '急中生智'] },
      ],
    },
    vocab: mkVocab(21, [
      ['急剧', 'jíjù', 'Cấp kịch', 'tt.', 'nhanh, nhanh chóng, đột ngột', ['急剧增加', '急剧下降'], '如今喜欢网络购物的人急剧增加。', 'Ngày nay số người thích mua sắm trực tuyến tăng nhanh chóng mặt.'],
      ['川流不息', 'chuānliú-bùxī', 'Xuyên lưu bất tức', 'thành ngữ', 'qua lại nườm nượp không ngớt', ['川流不息的人群'], '买东西不用在川流不息的人群中奔走。', 'Mua đồ không cần chen chúc giữa dòng người qua lại nườm nượp.'],
      ['登录', 'dēnglù', 'Đăng lục', 'đgt.', 'đăng nhập', ['登录网站', '登录虚拟设计室'], '仅需登录网站，下几道指令就可以把东西买回家。', 'Chỉ cần đăng nhập trang web, ra vài lệnh là mua được đồ về nhà.'],
      ['指令', 'zhǐlìng', 'Chỉ lệnh', 'dt.', 'mệnh lệnh, câu lệnh', ['下达指令', '系统指令'], '计算机严格按照程序指令执行运算。', 'Máy tính thực thi tính toán chính xác theo lệnh chương trình.'],
      ['根深蒂固', 'gēnshēn-dìgù', 'Căn thâm đế cố', 'thành ngữ', 'thâm căn cố đế, ăn sâu bén rễ', ['根深蒂固的习惯'], '人类根深蒂固的购物习惯正在改变。', 'Thói quen mua sắm ăn sâu bén rễ của nhân loại đang thay đổi.'],
      ['不免', 'bùmiǎn', 'Bất miễn', 'phó.', 'không tránh được (khách quan)', ['不免要问', '不免犯错'], '我们不免要问：未来实体商店还会存在吗？', 'Chúng ta khó tránh khỏi thắc mắc: tương lai cửa hàng truyền thống liệu còn tồn tại không?'],
      ['预言', 'yùyán', 'Dự ngôn', 'đgt./dt.', 'tiên đoán, dự đoán', ['有人预言', '预言成真'], '有人预言实体店必须进行根本性的革命。', 'Có người tiên đoán cửa hàng truyền thống phải cải cách triệt để.'],
      ['革命', 'gémìng', 'Cách mạng', 'đgt./dt.', 'cải cách triệt để, cuộc cách mạng', ['根本性的革命', '技术革命'], '实体店必须进行根本性的革命，而不是改良。', 'Cửa hàng thực tế cần cuộc cách mạng tận gốc chứ không chỉ sửa đổi nhỏ.'],
      ['改良', 'gǎiliáng', 'Cải lương', 'đgt.', 'sửa đổi, cải tiến, cải thiện', ['品种改良', '小幅改良'], '单纯的局部改良已经难以应对市场巨变。', 'Cải tiến cục bộ đơn thuần khó lòng ứng phó biến động thị trường.'],
      ['欣欣向荣', 'xīnxīn-xiàngróng', 'Hân hân hướng vinh', 'thành ngữ', 'thịnh vượng, phát đạt, phồn vinh', ['昔日的欣欣向荣'], '否则实体店昔日的欣欣向荣终将一去不复返。', 'Nếu không thời kỳ hưng thịnh xưa kia sẽ một đi không trở lại.'],
      ['储备', 'chǔbèi', 'Trữ bị', 'đgt./dt.', 'dự trữ, tích trữ', ['货物储备', '知识储备'], '仓库货物储备管理全部实现电子化。', 'Quản lý dự trữ hàng hóa trong kho đều điện tử hóa hoàn toàn.'],
      ['结算', 'jiésuàn', 'Kết toán', 'đgt.', 'kết toán, thanh toán', ['销售结算', '自动结算'], '销售结算与客户关系管理全部实现自动化。', 'Thanh toán bán hàng và quản lý khách hàng đều tự động hóa.'],
      ['模式', 'móshì', 'Mô thức', 'dt.', 'mô hình, kiểu mẫu', ['商业模式', '全新模式'], '未来商店实行的将是一种全新的商业模式。', 'Cửa hàng tương lai sẽ áp dụng một mô hình kinh doanh hoàn toàn mới.'],
      ['以免', 'yǐmiǎn', 'Dĩ miễn', 'liên.', 'để tránh, kẻo (văn viết)', ['以免错过商品', '以免出错'], '当消费者走到相应货架时，仪器会发出提示音，以免错过商品。', 'Khi khách đi tới kệ hàng tương ứng, máy sẽ báo âm thanh để tránh bỏ lỡ món đồ.'],
      ['嫌', 'xián', 'Hiềm', 'đgt.', 'ghét, chê, không thích', ['嫌腥', '嫌贵', '嫌麻烦'], '如果你想吃鲜鱼，又嫌腥，不愿自己加工，可以在触摸屏上留言。', 'Nếu bạn muốn ăn cá tươi nhưng ngại tanh không muốn tự sơ chế thì có thể nhắn trên màn hình cảm ứng.'],
      ['把关', 'bǎ guān', 'Bả quan', 'đgt.', 'kiểm định, kiểm soát chặt chẽ', ['为你把关', '严格把关'], '电子便利站会为你把关，提供购买建议。', 'Trạm tiện ích điện tử sẽ thẩm định giúp bạn và gợi ý mua hàng.'],
      ['着重', 'zhuózhòng', 'Trước trọng', 'đgt.', 'nhấn mạnh, chú trọng', ['着重推荐', '着重强调'], '消费者加入设计队伍，是未来商店着重推荐的服务。', 'Khách hàng tham gia đội ngũ thiết kế là dịch vụ cửa hàng tương lai đặc biệt chú trọng.'],
      ['虚拟', 'xūnǐ', 'Hư nghĩ', 'tt.', 'hư ảo, mô phỏng ảo', ['虚拟设计室', '虚拟现实'], '你登录到虚拟设计室，对颜色、外观等内容进行投票。', 'Bạn đăng nhập phòng thiết kế ảo để bình chọn màu sắc và kiểu dáng.', true],
      ['保管', 'bǎoguǎn', 'Bảo quản', 'đgt./phó.', 'bảo đảm, cam đoan; cất giữ bảo quản', ['保管你满意', '妥善保管'], '这样设计出来的衣服保管你满意。', 'Bộ quần áo thiết kế theo cách này bảo đảm khiến bạn hài lòng.'],
      ['新颖', 'xīnyǐng', 'Tân dĩnh', 'tt.', 'mới mẻ, mới lạ độc đáo', ['样式新颖', '创意新颖'], '不管你是想买样式新颖的羽绒服还是旗袍，都能快速找到。', 'Dù bạn muốn mua áo phao hay sườn xám kiểu dáng mới lạ đều tìm thấy ngay.'],
      ['中意', 'zhòng yì', 'Trúng ý', 'đgt.', 'hợp ý, vừa ý', ['中意的款式'], '只要发照片就能找到你中意的商品在哪家店有售。', 'Chỉ cần gửi ảnh là biết món đồ vừa ý bạn đang bán ở cửa hàng nào.', true],
      ['反馈', 'fǎnkuì', 'Phản quỹ', 'đgt./dt.', 'phản hồi', ['得到反馈', '及时反馈'], '你只要把照片发送到专门的网站，就能立刻得到反馈。', 'Bạn chỉ cần gửi ảnh lên trang chuyên dụng là nhận được phản hồi ngay.'],
    ]),
    textParagraphs: [
      { zh: '如今喜欢网络购物的人急剧增加，买东西不用在川流不息的人群中奔走，仅需登录网站，动几下手指，下几道指令就可以把东西买回家，人类根深蒂固的购物习惯正在改变。我们不免要问：未来实体商店还会存在吗？有人这样预言：实体商店若想存在，必须进行根本性的革命，而不是改良，否则实体店昔日的欣欣向荣终将一去不复返。', pinyin: 'Rújīn xǐhuan wǎngluò gòuwù de rén jíjù zēngjiā... Shítǐ shāngdiàn bìxū jìnxíng gēnběnxìng de gémìng.', vi: 'Ngày nay người mua sắm online tăng vọt, thói quen mua sắm ăn sâu bén rễ đang thay đổi. Có người dự đoán cửa hàng truyền thống muốn tồn tại phải cách mạng triệt để chứ không chỉ cải tiến nhỏ.' },
      { zh: '有人这样描述未来商店：那里的仓库货物储备管理、销售结算、客户关系管理等，全部实现电子化。未来商店的购物车把手上装有购物助手，当消费者走到相应货架时，仪器会发出提示音，以免错过商品。如果你想吃鲜鱼，又嫌腥，不愿自己加工，可以在触摸屏上留言，等店员把鱼清理好后再去领取，不必排队等候。', pinyin: 'Yǒurén zhèyàng miáoshù wèilái shāngdiàn... yǐmiǎn cuòguò shāngpǐn.', vi: 'Trong cửa hàng tương lai, quản lý kho và thanh toán đều điện tử hóa. Tay cầm xe đẩy gắn trợ lý mua sắm báo hiệu khi tới kệ hàng để tránh bỏ sót; muốn mua cá tươi mà ngại tanh có thể nhắn trên màn hình cảm ứng chờ sơ chế xong mới lấy.' },
      { zh: '购物完毕，无须人工过秤，带有摄像头的结账系统可以识别商品重量和体积，迅速运算总和并自动收款。此外，消费者还能登录虚拟设计室对衣服颜色外观投票，这样设计出来的衣服保管你满意。在未来商店，商家和消费者的互动非常活跃，既方便了顾客，也为商家带来了生意。', pinyin: 'Gòuwù wánbì, wúxū réngōng guòchèng... Zhèyàng de hùdòng fāngbiàn le gùkè, yě wèi shāngjiā dàilái le shēngyi.', vi: 'Mua xong không cần nhân công cân đo, hệ thống camera tự nhận diện tính tiền. Khách còn có thể vào phòng thiết kế ảo bình chọn kiểu dáng — sự tương tác sống động này mang lại lợi ích cho cả khách hàng và người bán.' },
    ],
    grammarNotes: [
      { title: '1. Liên từ 以免 (yǐmiǎn — để tránh, kẻo)', rule: 'Văn viết trang trọng hơn 免得, đứng đầu vế sau chỉ tình huống xấu cần tránh.', example: '请提前核对收货地址，以免包裹投递错误。' },
      { title: '2. Động từ 嫌 (xián — chê, ngại, không hài lòng)', rule: 'Cấu trúc: 嫌 + Danh từ / Tính từ / Mệnh đề (嫌贵, 嫌腥, 嫌远, 嫌吵).', example: '她嫌宿舍太吵，决定搬出学校和朋友合租房子。' },
    ],
    synonymNote: {
      pair: ['不免', '未免'],
      common: 'Đều là phó từ mang nghĩa "khó tránh khỏi". VD: 这样教学，不免/未免误人子弟。',
      diffA: '不免 (Bất miễn): Nhấn mạnh kết quả TỰ NHIÊN khó tránh về mặt khách quan (phía trước phải nêu nguyên nhân); phía sau CHỈ đi với thể khẳng định (không nói 不免不高兴).',
      diffB: '未免 (Vị miễn): Nhấn mạnh ĐÁNH GIÁ không tán đồng ("hơi quá..."), không cần nêu nguyên nhân; phía sau đi được CẢ khẳng định lẫn phủ định (未免太晚了 / 未免不礼貌).',
    },
    rhetoricNote: {
      title: '篇章（1）：省略 (Phép tỉnh lược chủ ngữ trong đoạn văn)',
      desc: 'Khi các vế câu liên tiếp có CÙNG chủ ngữ, các vế sau nên tỉnh lược chủ ngữ để câu văn HSK 6 mạch lạc, tránh lặp thừa. VD: 如果你想吃鲜鱼，(你)又嫌腥，(你)不愿自己加工，(你)可以在触摸屏上留言。',
    },
    exercises: {
      fillBlank: [
        { id: 'l21-fb1', wordBank: ['急剧', '以免', '嫌', '着重', '反馈'], sentence: '出发前务必再检查一遍煤气和水电阀门，_____出门后发生意外。', answer: '以免', explanation: 'Để tránh sự cố xảy ra → liên từ 以免.' },
        { id: 'l21-fb2', wordBank: ['急剧', '以免', '嫌', '着重', '反馈'], sentence: '本次产品发布会_____介绍了新一代电池的快充与安全性能。', answer: '着重', explanation: 'Nhấn mạnh, chú trọng giới thiệu → 着重介绍.' },
      ],
      multipleChoice: [
        { id: 'l21-mc1', type: '词语辨析做一做 (Trang 19)', question: 'Câu nào dùng ĐÚNG “不免 / 未免” theo bài tập trang 19 sách HSK 6 Hạ?', options: [
          '他这样说，人家不免不高兴。',
          '听到老师表扬他，他未免高兴起来，手舞足蹈的。',
          '旧地重游，感慨万千，让人不免想起往事。',
          '他不免会犯错误。（không có nguyên nhân phía trước）',
        ], answer: 2, explanation: 'Câu C đúng (có nguyên nhân "旧地重游，感慨万千" + thể khẳng định). Câu A sai vì 不免 không đi với phủ định; Câu B sai vì 未免 không dùng cho việc vui tích cực.' },
        { id: 'l21-mc2', type: '课文理解', question: '根据课文，未来商店是如何让顾客买到满意衣服的？', options: ['只卖最昂贵的国际名牌', '让消费者登录虚拟设计室，参与颜色和外观设计投票', '完全取消实体试衣间', '让店员随机为顾客挑选款式'], answer: 1, explanation: 'Đoạn 3: khách hàng đăng nhập phòng thiết kế ảo để bình chọn màu sắc, kiểu dáng.' },
      ],
      ordering: [
        { id: 'l21-ord1', chunks: ['实体商店若想存在', '必须进行', '根本性的革命', '而不是局部改良'], answer: '实体商店若想存在必须进行根本性的革命而不是局部改良', translation: 'Cửa hàng thực tế muốn tồn tại phải tiến hành cuộc cách mạng tận gốc chứ không phải cải tiến cục bộ.' },
      ],
    },
    summaryGuide: {
      points: ['Mua sắm online tăng vọt (急剧增加) buộc cửa hàng thực tế phải cách mạng toàn diện (根本性革命).', 'Cửa hàng tương lai điện tử hóa toàn bộ: xe đẩy gắn trợ lý mua sắm, camera tự cân tính tiền, phòng thiết kế ảo để khách bình chọn.', 'Tương tác chặt chẽ giữa người mua và người bán đem lại lợi ích song phương.'],
      model: '随着网购急剧增加，实体店必须进行根本性革命才能重现昔日繁荣。未来的实体商店将全面电子化：购物车配有提示助手以免错过商品，触摸屏可预订生鲜加工，带摄像头的结账系统能自动识别结算；消费者还能登录虚拟设计室参与设计投票。这种高度活跃的互动模式既便利了顾客，也为商家带来了新商机。',
    },
  },

  {
    id: 'lesson-22',
    book: 'xia',
    number: 22,
    page: 23,
    unit: 'Chủ đề 6: Thế giới thú vị (趣味世界)',
    titleZh: '2050年的汽车什么样？',
    titlePinyin: '2050 nián de qìchē shénme yàng?',
    titleVi: 'Xe hơi năm 2050 sẽ như thế nào?',
    summaryVi: 'Hình dung chiếc xe hơi thông minh năm 2050: tự lái không cần vô lăng, sử dụng năng lượng sạch, biết cảm nhận cảm xúc tài xế và kết nối giao thông thông minh.',
    vocab: mkVocab(22, [
      ['动不动', 'dòngbudòng', 'Động bất động', 'phó.', 'hở chút là, động một tí là (thường điều không hay)', ['动不动就堵车'], '过去高峰期市区动不动就堵上一两个小时，未来智能调度将彻底改变这一现状。', 'Trước đây giờ cao điểm hở chút là tắc một hai tiếng, tương lai điều phối thông minh sẽ thay đổi hoàn toàn.'],
      ['担保', 'dānbǎo', 'Đảm bảo', 'đgt.', 'bảo lãnh, cam đoan chịu trách nhiệm', ['我敢担保', '经济担保'], '研发团队敢担保，新型自动驾驶系统的反应速度远超人类驾驶员。', 'Đội nghiên cứu dám cam đoan tốc độ phản ứng của hệ thống tự lái vượt xa tài xế người.'],
      ['保证', 'bǎozhèng', 'Bảo chứng', 'đgt./dt.', 'bảo đảm, cam kết chắc chắn', ['保证安全', '质量保证'], '多重传感器协同工作，全力保证乘客在恶劣天气下的行车安全。', 'Nhiều cảm biến phối hợp bảo đảm an toàn tối đa cho hành khách dưới thời tiết xấu.'],
      ['零排放', 'líng páifàng', 'Linh bài phóng', 'dt.', 'không phát thải (xanh sạch)', ['实现零排放'], '到2050年，太阳能与氢能源汽车有望全面实现零排放。', 'Đến năm 2050, xe năng lượng mặt trời và hydro hứa hẹn đạt không phát thải toàn diện.'],
      ['续航', 'xùháng', 'Tục hàng', 'đgt.', 'tầm hoạt động liên tục (pin/nhiên liệu)', ['续航里程', '超长续航'], '新一代固态电池将大幅提升电动汽车的续航能力。', 'Pin thể rắn thế hệ mới sẽ nâng cao mạnh mẽ quãng đường di chuyển của xe điện.'],
    ]),
    textParagraphs: [
      { zh: '到2050年，汽车或许不再是冰冷的代步工具，而是会变成一座移动的智能起居室。传统燃油车动不动就面临尾气污染与拥堵难题，而未来汽车将采用清洁能源实现零排放，并借助车联网自动规划最优路线。', pinyin: 'Dào 2050 nián, qìchē huòxǔ bùzài shì bīnglěng de dàibù gōngjù...', vi: 'Đến năm 2050, xe hơi có thể biến thành phòng khách di động thông minh chạy năng lượng sạch không phát thải và tự động chọn lộ trình tối ưu.' },
      { zh: '在自动驾驶技术与多重雷达的保驾护航下，行车安全将得到更高保证。无论甲乙丙丁哪位乘客上车，座椅和灯光都能自动切换成最舒适的模式。', pinyin: 'Zài zìdòng jiàshǐ jìshù de bǎojià hùháng xià, xíngchē ānquán jiāng dédào gèng gāo bǎozhèng.', vi: 'Nhờ công nghệ tự lái và đa cảm biến bảo vệ, an toàn giao thông được bảo đảm cao hơn, cá nhân hóa cho từng hành khách.' },
    ],
    grammarNotes: [
      { title: '1. 动不动 (dòngbudòng — hở chút là...)', rule: 'Phó từ khẩu ngữ chỉ sự việc không mong muốn xảy ra quá dễ dàng, thường đi với 就.', example: '这台旧电脑动不动就死机，真该换新的了。' },
      { title: '2. 甲乙丙丁…… (Giáp, Ất, Bính, Đinh — A, B, C, D)', rule: 'Thiên can dùng để chỉ thứ tự hoặc đại diện cho người/vật bất kỳ không cần nêu tên thật.', example: '合同中通常用甲方和乙方分别代表签约双方。' },
    ],
    synonymNote: {
      pair: ['担保', '保证'],
      common: 'Đều có nghĩa cam đoan chắc chắn một việc gì đó.',
      diffA: '担保 (Đảm bảo): Nặng về cam kết CHỊU TRÁCH NHIỆM pháp lý/tài chính nếu xảy ra sự cố (银行贷款担保, 信用担保). Không làm danh từ "nền tảng bảo đảm".',
      diffB: '保证 (Bảo chứng): Dùng rộng rãi hơn, vừa là động từ cam kết vừa là danh từ "sự bảo đảm" (安全保证, 成功的保证).',
    },
    rhetoricNote: { title: '篇章（2）：词汇衔接 (Liên kết từ vựng trong đoạn văn)', desc: 'Dùng từ đồng nghĩa, từ cùng trường nghĩa (汽车 → 智能起居室 → 清洁能源 → 车联网) để đoạn văn chặt chẽ không bị lặp từ đơn điệu.' },
    exercises: {
      fillBlank: [
        { id: 'l22-fb1', wordBank: ['动不动', '担保', '保证', '续航'], sentence: '良好的睡眠和规律运动，是保持高效学习状态的重要_____。', answer: '保证', explanation: 'Làm danh từ "sự bảo đảm quan trọng" → 保证.' },
        { id: 'l22-fb2', wordBank: ['动不动', '担保', '保证', '续航'], sentence: '一到梅雨季节，这片低洼路段_____就积水成河。', answer: '动不动', explanation: 'Hở chút là ngập nước → 动不动就...' },
      ],
      multipleChoice: [
        { id: 'l22-mc1', type: '词语辨析 (担保 — 保证)', question: '申请大额商业贷款时，银行要求企业提供可靠的资产_____。', options: ['保证', '担保', '动不动', '续航'], answer: 1, explanation: 'Bảo lãnh tài sản vay ngân hàng mang tính pháp lý/tài chính → 担保.' },
        { id: 'l22-mc2', type: '课文理解', question: '文章预想的2050年汽车最大的特点是什么？', options: ['依然完全依赖汽油驱动', '变成零排放、自动驾驶且个性化的移动智能空间', '速度比现在的汽车慢很多', '必须由两名司机同时驾驶'], answer: 1, explanation: 'Xe chạy năng lượng sạch không phát thải, tự lái an toàn và cá nhân hóa.' },
      ],
      ordering: [
        { id: 'l22-ord1', chunks: ['未来汽车将采用', '清洁能源实现零排放', '并借助车联网', '自动规划最优路线'], answer: '未来汽车将采用清洁能源实现零排放并借助车联网自动规划最优路线', translation: 'Xe hơi tương lai sẽ dùng năng lượng sạch không phát thải và nhờ kết nối mạng xe tự hoạch định tuyến đường tối ưu.' },
      ],
    },
    summaryGuide: {
      points: ['Xe năm 2050 chuyển thành không gian sống di động thông minh, năng lượng sạch không phát thải.', 'Tự lái và cảm biến giúp bảo đảm an toàn tối đa và cá nhân hóa trải nghiệm từng hành khách.'],
      model: '2050年的汽车将蜕变为零排放的移动智能起居室，彻底告别传统燃油车动不动拥堵和污染的问题。依靠自动驾驶与车联网技术，行车安全得到更有力保证，并能为不同乘客提供个性化舒适体验。',
    },
  },

  {
    id: 'lesson-23',
    book: 'xia',
    number: 23,
    page: 33,
    unit: 'Chủ đề 6: Thế giới thú vị (趣味世界)',
    titleZh: '大数据时代',
    titlePinyin: 'Dà shùjù shídài',
    titleVi: 'Thời đại dữ liệu lớn',
    summaryVi: 'Cách dữ liệu lớn (Big Data) phân tích hành vi, dự báo xu hướng y tế – giao thông – thương mại và những yêu cầu mới về bảo vệ thông tin cá nhân.',
    vocab: mkVocab(23, [
      ['加以', 'jiāyǐ', 'Gia dĩ', 'đgt.', 'tiến hành, đem ra (xử lý/phân tích/giải quyết — văn viết)', ['加以分析', '加以利用', '加以改进'], '对海量消费记录加以分析，企业就能精准预测市场趋势。', 'Tiến hành phân tích kho dữ liệu tiêu dùng khổng lồ, doanh nghiệp có thể dự báo chuẩn xác xu hướng thị trường.'],
      ['万分', 'wànfēn', 'Vạn phân', 'phó.', 'vô cùng, muôn phần (cảm xúc mãnh liệt)', ['万分感谢', '万分激动', '万分焦急'], '得知智慧医疗系统成功预警了早期病灶，患者家属万分感激。', 'Biết hệ thống y tế thông minh cảnh báo sớm ổ bệnh, gia đình bệnh nhân vô cùng cảm kích.'],
      ['精准', 'jīngzhǔn', 'Tinh chuẩn', 'tt.', 'chính xác tuyệt đối, chuẩn xác', ['精准推送', '精准预测'], '算法能够根据用户习惯提供更加精准的服务推荐。', 'Thuật toán có thể đưa ra gợi ý dịch vụ chuẩn xác hơn dựa trên thói quen người dùng.'],
      ['挖掘', 'wājué', 'Oạt quật', 'đgt.', 'khai thác sâu, đào bới tìm ra giá trị ẩn', ['挖掘数据价值', '挖掘潜力'], '大数据的核心魅力在于从杂乱信息中挖掘出隐藏的规律。', 'Sức hút cốt lõi của dữ liệu lớn nằm ở việc khai thác quy luật ẩn giấu từ thông tin hỗn tạp.'],
    ]),
    textParagraphs: [
      { zh: '每一次扫码支付、每一次搜索点击，都在汇入庞大的数据海洋。通过人工智能算法对这些海量数据加以挖掘和分析，城市交通管理效率大大提高，疾病预警的准确率也远远超过以往。', pinyin: 'Tōngguò suànfǎ duì hǎiliàng shùjù jiāyǐ wājué hé fēnxī, xiàolǜ dàdà tígāo.', vi: 'Mỗi cú nhấp chuột và thanh toán đều tạo thành đại dương dữ liệu. Phân tích khai thác chúng giúp hiệu suất giao thông tăng mạnh và dự báo dịch bệnh vượt xa trước đây.' },
      { zh: '面对大数据带来的巨大红利，人们固然感到万分欣喜，但同时也必须高度重视数据安全与隐私保护，让技术始终在规范的轨道上造福社会。', pinyin: 'Miànduì dàshùjù de hónglì, tóngshí yě bìxū gāodù zhòngshì shùjù ānquán.', vi: 'Trước lợi ích to lớn của dữ liệu lớn, ta vừa phấn khởi nhưng cũng cần coi trọng bảo mật dữ liệu và quyền riêng tư.' },
    ],
    grammarNotes: [
      { title: '1. 加以 (jiāyǐ — tiến hành... đối với)', rule: 'Cấu trúc văn viết: 对/把 + đối tượng + 加以 + Động từ 2 âm tiết (加以解决, 加以完善, 加以重视).', example: '对于报告中暴露出的漏洞，相关部门必须尽快加以整改。' },
      { title: '2. Phó từ mức độ 大大 / 远远', rule: '大大 đi với động từ tăng giảm (大大提升, 大大缩短); 远远 đi với so sánh (远远超过, 远远不够).', example: '自动化分拣使快递处理速度大大提升，远远高于人工效率。' },
    ],
    synonymNote: {
      pair: ['万分', '十分'],
      common: 'Đều chỉ mức độ cực kỳ cao.',
      diffA: '万分 (Vạn phân): Chỉ dùng cho TÂM LÝ / CẢM XÚC mãnh liệt mang sắc thái văn viết (万分激动, 万分悲痛, 万分感谢). KHÔNG nói 万分漂亮 hay 万分大.',
      diffB: '十分 (Thập phân): Dùng rộng rãi cho mọi tính từ và động từ tâm lý (十分清楚, 十分漂亮, 十分重要).',
    },
    rhetoricNote: { title: '修辞（1）：仿词 (Phép phỏng từ — tạo từ mới dựa theo từ sẵn có)', desc: 'Thay một chữ trong từ quen thuộc để tạo hiệu ứng hài hước hoặc mới mẻ (VD: 从“大老板”仿造“小老板”, từ “扫盲” tạo “扫网盲”).' },
    exercises: {
      fillBlank: [
        { id: 'l23-fb1', wordBank: ['加以', '万分', '精准', '挖掘'], sentence: '针对用户提出的宝贵建议，研发团队将逐条_____落实和改进。', answer: '加以', explanation: 'Tiến hành thực thi và cải tiến → 加以落实和改进.' },
        { id: 'l23-fb2', wordBank: ['加以', '万分', '精准', '挖掘'], sentence: '通过深度_____历史文化资源，这座老城打造出了独具特色的文旅品牌。', answer: '挖掘', explanation: 'Khai thác sâu nguồn tài nguyên văn hóa → 深度挖掘.' },
      ],
      multipleChoice: [
        { id: 'l23-mc1', type: '词语辨析 (万分 — 十分)', question: '这座新落成的科技馆设计得_____壮观，吸引了大批中小学生参观。', options: ['万分', '十分', '加以', '远远'], answer: 1, explanation: 'Miêu tả tính chất khách quan "壮观" (không phải cảm xúc cá nhân) → chọn 十分.' },
        { id: 'l23-mc2', type: '课文理解', question: '文章提醒我们在享受大数据红利时必须注意什么？', options: ['彻底停止使用扫码支付', '高度重视数据安全与个人隐私保护', '把所有数据全部公开共享', '只允许大型企业使用网络'], answer: 1, explanation: 'Đoạn 2 nhấn mạnh bảo vệ an toàn dữ liệu và quyền riêng tư.' },
      ],
      ordering: [
        { id: 'l23-ord1', chunks: ['对海量数据', '加以挖掘和分析', '使城市交通管理效率', '大大提高'], answer: '对海量数据加以挖掘和分析使城市交通管理效率大大提高', translation: 'Tiến hành khai thác và phân tích dữ liệu lớn giúp hiệu suất quản lý giao thông đô thị tăng mạnh.' },
      ],
    },
    summaryGuide: {
      points: ['Dữ liệu lớn được phân tích khai thác (加以挖掘) giúp hiệu quả giao thông và y tế tăng mạnh (大大提高).', 'Cần đi đôi với bảo mật và bảo vệ quyền riêng tư để công nghệ phục vụ xã hội đúng hướng.'],
      model: '在大数据时代，借助算法对海量信息加以挖掘分析，大大提升了交通管理与医疗预警效率。享受便利的同时，我们也必须重视数据安全与隐私保护，让科技规范发展、造福人类。',
    },
  },

  {
    id: 'lesson-24',
    book: 'xia',
    number: 24,
    page: 42,
    unit: 'Chủ đề 6: Thế giới thú vị (趣味世界)',
    titleZh: '体育明星们的离奇遭遇',
    titlePinyin: 'Tǐyù míngxīngmen de líqí zāoyù',
    titleVi: 'Cảnh ngộ ly kỳ của các ngôi sao thể thao',
    summaryVi: 'Những câu chuyện dở khóc dở cười ngoài sân cỏ của các ngôi sao thể thao nổi tiếng — nhắc nhở rằng sau hào quang vẫn là những con người bình dị đầy bất ngờ.',
    vocab: mkVocab(24, [
      ['离奇', 'líqí', 'Ly kỳ', 'tt.', 'kỳ lạ, khó tin, ly kỳ', ['离奇遭遇', '情节离奇'], '许多体坛巨星在赛场之外也曾遇到过令人啼笑皆非的离奇遭遇。', 'Nhiều siêu sao thể thao ngoài sân đấu cũng từng gặp những chuyện ly kỳ dở khóc dở cười.'],
      ['特意', 'tèyì', 'Đặc ý', 'phó.', 'cố ý, đặc biệt dành riêng (ý tốt/chủ đích rõ)', ['特意准备', '特意赶来'], '为了给偶像加油，球迷们特意从千里之外赶到赛场。', 'Để cổ vũ thần tượng, người hâm mộ đặc biệt lặn lội ngàn dặm tới sân đấu.'],
      ['故意', 'gùyì', 'Cố ý', 'phó.', 'cố tình (thường mang nghĩa tiêu cực/trêu chọc)', ['故意犯规', '故意隐瞒'], '裁判认定对方球员是故意拉人犯规，果断出示了红牌。', 'Trọng tài xác định cầu thủ đối phương cố tình kéo người phạm lỗi nên rút thẻ đỏ.'],
      ['啼笑皆非', 'tíxiào-jiēfēi', 'Đề tiếu giai phi', 'thành ngữ', 'dở khóc dở cười', ['令人啼笑皆非'], '把冠军奖杯忘在出租车上的乌龙事件让人啼笑皆非。', 'Sự cố để quên cúp vô địch trên taxi thật khiến người ta dở khóc dở cười.'],
    ]),
    textParagraphs: [
      { zh: '在聚光灯下，体育明星们总是威风凛凛、所向披靡。然而走下赛场，他们有时也会撞上令人啼笑皆非的离奇遭遇——有的冠军特意定制了幸运球鞋却在赛前寄错城市，有的球员甚至因和路人长相酷似而被误认。', pinyin: 'Zài jùguāngdēng xià, tǐyù míngxīngmen zǒngshì wēifēng lǐnlǐn...', vi: 'Dưới ánh đèn sân khấu các ngôi sao thể thao thật oai phong, nhưng ngoài đời họ cũng gặp nhiều tình huống ly kỳ dở khóc dở cười như gửi nhầm giày may mắn hay bị nhận nhầm.' },
      { zh: '面对这些意想不到的插曲，越是顶尖选手越能用幽默化解尴尬。毕竟赛场如人生，学会笑对意外，才能在高压竞争中保持松弛与定力。', pinyin: 'Bìjìng sàichǎng rú rénshēng, xuéhuì xiàoduì yìwài, cái néng bǎochí dìnglì.', vi: 'Trước những tình huống bất ngờ, vận động viên càng đẳng cấp càng biết dùng sự hài hước hóa giải — giữ được bản lĩnh nhẹ nhàng giữa áp lực cao.' },
    ],
    grammarNotes: [
      { title: '1. Câu phức rút gọn (紧缩句: 一……就…… / 不……不…… / 越……越……)', rule: 'Gộp hai vế câu thành một câu ngắn gọn không có dấu phẩy giữa: 越忙越容易出错, 不进则退, 一说就明白.', example: '越是关键时刻越要沉住气。' },
      { title: '2. Phó từ 特意 (tèyì — cố ý đặc biệt làm vì mục đích tốt)', rule: 'Nhấn mạnh sự chu đáo, chủ động dành riêng tâm sức cho ai/việc gì.', example: '赛后教练特意留下来给年轻队员复盘细节。' },
    ],
    synonymNote: {
      pair: ['特意', '故意'],
      common: 'Đều là phó từ chỉ hành động có chủ đích, không phải vô tình.',
      diffA: '特意 (Đặc ý): Mang sắc thái TÍCH CỰC / trung tính — đặc biệt làm riêng vì trân trọng hoặc mục đích rõ ràng (特意来看你).',
      diffB: '故意 (Cố ý): Thường mang sắc thái TIÊU CỰC — cố tình gây hại, trêu chọc hoặc làm trái quy định (故意找茬, 故意迟到).',
    },
    rhetoricNote: { title: '修辞（2）：比拟 (Phép nhân hóa / vật hóa)', desc: 'Gán hành động cảm xúc con người cho vật (拟人: 足球在脚下欢快起舞) hoặc đặc tính vật cho người (拟物) để câu văn sinh động.' },
    exercises: {
      fillBlank: [
        { id: 'l24-fb1', wordBank: ['离奇', '特意', '故意', '啼笑皆非'], sentence: '老友来访，我_____去早市买了最新鲜的海鲜亲自下厨。', answer: '特意', explanation: 'Chủ động làm riêng vì trân trọng bạn → 特意.' },
        { id: 'l24-fb2', wordBank: ['离奇', '特意', '故意', '啼笑皆非'], sentence: '这起案件的经过十分_____，连经验丰富的侦探都一时摸不着头脑。', answer: '离奇', explanation: 'Diễn biến kỳ lạ khó tin → 离奇.' },
      ],
      multipleChoice: [
        { id: 'l24-mc1', type: '词语辨析 (特意 — 故意)', question: '你明明知道他怕黑，怎么还_____把走廊的灯关掉吓唬他？', options: ['特意', '故意', '万分', '不免'], answer: 1, explanation: 'Cố tình trêu chọc hù dọa (tiêu cực) → chọn 故意.' },
        { id: 'l24-mc2', type: '课文理解', question: '顶尖运动员面对场外尴尬插曲时通常如何应对？', options: ['立刻发脾气指责工作人员', '用幽默化解尴尬，在高压中保持松弛与定力', '从此拒绝参加任何公开活动', '假装什么事情都没有发生'], answer: 1, explanation: 'Đoạn 2: dùng sự hài hước hóa giải và giữ bản lĩnh điềm tĩnh.' },
      ],
      ordering: [
        { id: 'l24-ord1', chunks: ['越是顶尖选手', '越能用幽默', '化解意想不到的', '尴尬插曲'], answer: '越是顶尖选手越能用幽默化解意想不到的尴尬插曲', translation: 'Càng là vận động viên đỉnh cao càng biết dùng sự hài hước hóa giải tình huống khó xử bất ngờ.' },
      ],
    },
    summaryGuide: {
      points: ['Sau ánh hào quang, nhiều ngôi sao thể thao cũng gặp những tình huống ly kỳ dở khóc dở cười (啼笑皆非).', 'Thái độ hài hước trước bất ngờ giúp họ giữ vững tâm lý giữa áp lực thi đấu.'],
      model: '赛场上威风凛凛的体育明星，在场外也常遇到令人啼笑皆非的离奇遭遇。顶尖选手往往能以幽默化解尴尬，这种笑对意外的心态也正是他们在高压竞争中保持定力的秘诀。',
    },
  },

  {
    id: 'lesson-25',
    book: 'xia',
    number: 25,
    page: 52,
    unit: 'Chủ đề 7: Đọc các tác phẩm kinh điển (经典阅读)',
    titleZh: '草船借箭',
    titlePinyin: 'Cǎochuán jiè jiàn',
    titleVi: 'Thuyền cỏ mượn tên',
    summaryVi: 'Điển tích kinh điển từ Tam Quốc Diễn Nghĩa: Gia Cát Lượng thần cơ diệu toán, tận dụng sương mù trên sông Trường Giang dùng thuyền rơm mượn hơn 10 vạn mũi tên từ Tào Tháo chỉ trong một đêm.',
    vocab: mkVocab(25, [
      ['即将', 'jíjiāng', 'Tức tương', 'phó.', 'sắp sửa, chuẩn bị ngay (văn viết)', ['即将来临', '大战即将打响'], '赤壁大战即将打响，周瑜却故意刁难诸葛亮限期三天造出十万支箭。', 'Đại chiến Xích Bích sắp nổ ra, Chu Du cố tình làm khó Gia Cát Lượng hẹn 3 ngày đúc 10 vạn mũi tên.'],
      ['大致', 'dàzhì', 'Đại trí', 'phó.', 'đại khái, khoảng chừng (tình hình, số lượng, phương hướng)', ['大致相同', '大致了解'], '诸葛亮早已将江面气候与曹操的性格摸得大致清楚。', 'Gia Cát Lượng sớm đã nắm đại khái rõ thời tiết mặt sông và tính cách Tào Tháo.'],
      ['大体', 'dàtǐ', 'Đại thể', 'dt./phó.', 'về cơ bản, nhìn chung; đại cục', ['大体上', '识大体'], '计划大体上已经敲定，只等第三天凌晨大雾弥漫。', 'Kế hoạch về cơ bản đã chốt xong, chỉ chờ rạng sáng ngày thứ ba sương mù dày đặc.'],
      ['神机妙算', 'shénjī-miàosuàn', 'Thần cơ diệu toán', 'thành ngữ', 'mưu lược phi thường, tính toán như thần', ['佩服他的神机妙算'], '天亮回营时船上插满羽箭，周瑜不得不佩服诸葛亮的神机妙算。', 'Trời sáng về trại thuyền cắm đầy tên, Chu Du đành khâm phục tài tính toán như thần của Gia Cát Lượng.'],
    ]),
    textParagraphs: [
      { zh: '三国时期，赤壁之战即将爆发。心怀嫉妒的周瑜要求诸葛亮十天内造出十万支箭，诸葛亮却立下军令状，表示只需三天即可交差。原来他精通天文，早已算准第三天凌晨江面必有漫天大雾。', pinyin: 'Sānguó shíqī, Chìbì zhī zhàn jíjiāng bàofā...', vi: 'Thời Tam Quốc, trận Xích Bích sắp nổ ra. Chu Du đố kỵ giao Gia Cát Lượng 10 ngày làm 10 vạn mũi tên, nhưng ông chỉ xin 3 ngày vì đã tính chuẩn rạng sáng ngày thứ ba sông Trường Giang sẽ có sương mù dày đặc.' },
      { zh: '第三天五更，诸葛亮命人将二十条插满草人的船驶向曹军水寨，擂鼓呐喊。生性多疑的曹操看不清虚实，不敢贸然出兵，只命弓箭手向雾中拼命放箭。天明雾散，二十条船满载十余万支箭扬帆而归，周瑜长叹：“诸葛亮神机妙算，我真比不上他！”', pinyin: 'Shēngxìng duōyí de Cáo Cāo bùgǎn màorán chūbīng, zhǐ mìng gōngjiànshǒu fàngjiàn...', vi: 'Canh năm ngày thứ ba, Gia Cát Lượng cho 20 thuyền cắm hình nhân rơm áp sát trại Tào đánh trống reo hò. Tào Tháo đa nghi không dám xuất quân, chỉ sai cung thủ bắn tên như mưa vào màn sương. Sáng ra 20 thuyền chở hơn 10 vạn tên quay về khiến Chu Du phải tâm phục khẩu phục.' },
    ],
    grammarNotes: [
      { title: '1. Phó từ 即将 (jíjiāng — sắp sửa)', rule: 'Văn viết trang trọng hơn 快要, đứng trước động từ 2 âm tiết (即将开始, 即将到来, 即将结束).', example: '经过数年筹备，这项跨海大桥工程即将正式通车。' },
      { title: '2. Cấu trúc 能 A 就 A (làm được bao nhiêu cứ làm / có thể làm thì làm ngay)', rule: 'Nhấn mạnh tận dụng tối đa khả năng hoặc điều kiện hiện có: 能帮就帮, 能省就省, 能借就借.', example: '出门旅行行李能轻就轻，免得路上太累。' },
    ],
    synonymNote: {
      pair: ['大致', '大体'],
      common: 'Đều có nghĩa "đại khái, về cơ bản" khi làm phó từ.',
      diffA: '大致 (Đại trí): Chỉ là phó từ (đại khái về tình hình/con số: 大致如此, 大致需要三天).',
      diffB: '大体 (Đại thể): Còn là danh từ nghĩa "đại cục, lợi ích toàn cục" (顾全大体, 识大体) và hay dùng dạng 大体上.',
    },
    rhetoricNote: { title: '篇章（3）：替代 (Phép thế trong văn bản)', desc: 'Dùng đại từ hoặc cụm từ khái quát (这, 此, 这一妙计, 此人) thay thế phần đã nêu trước đó để văn bản súc tích.' },
    exercises: {
      fillBlank: [
        { id: 'l25-fb1', wordBank: ['即将', '大致', '大体', '神机妙算'], sentence: '新学期_____拉开帷幕，校园里到处洋溢着青春的气息。', answer: '即将', explanation: 'Sắp sửa mở màn → 即将.' },
        { id: 'l25-fb2', wordBank: ['即将', '大致', '大体', '神机妙算'], sentence: '这位军事家熟读兵法、_____，多次以少胜多扭转战局。', answer: '神机妙算', explanation: 'Tính toán mưu lược như thần → 神机妙算.' },
      ],
      multipleChoice: [
        { id: 'l25-mc1', type: '词语辨析 (大致 — 大体)', question: '在关键时刻，领导干部必须顾全_____，不能只考虑本部门的局部利益。', options: ['大致', '大体', '即将', '特意'], answer: 1, explanation: 'Làm danh từ nghĩa "đại cục" (顾全大体) → chỉ dùng 大体.' },
        { id: 'l25-mc2', type: '课文理解', question: '诸葛亮“草船借箭”能够成功，最关键利用了哪两个因素？', options: ['曹操的兵力太少且没有弓箭', '江面大雾的天气规律与曹操生性多疑的性格', '周瑜暗中派人送来了十万支箭', '曹军士兵全部睡着了'], answer: 1, explanation: 'Tận dụng chính xác thời tiết sương mù dày đặc và tính đa nghi của Tào Tháo.' },
      ],
      ordering: [
        { id: 'l25-ord1', chunks: ['生性多疑的曹操', '在浓雾中看不清虚实', '不敢贸然出兵', '只命弓箭手拼命放箭'], answer: '生性多疑的曹操在浓雾中看不清虚实不敢贸然出兵只命弓箭手拼命放箭', translation: 'Tào Tháo đa nghi không nhìn rõ hư thực trong sương dày, không dám xuất binh mà chỉ sai cung thủ bắn tên.' },
      ],
    },
    summaryGuide: {
      points: ['Chu Du đố kỵ ép Gia Cát Lượng làm 10 vạn mũi tên; ông chỉ xin 3 ngày.', 'Tính chuẩn sương mù dày đặc ngày thứ ba và tính đa nghi của Tào Tháo, dùng 20 thuyền rơm đánh trống nghi binh khiến quân Tào bắn hơn 10 vạn tên vào thuyền.', 'Chu Du phải thán phục tài thần cơ diệu toán (神机妙算).'],
      model: '赤壁之战即将爆发，周瑜嫉妒诸葛亮，命他限期造出十万支箭。诸葛亮算准第三天凌晨江面有大雾，便借二十条草船逼近曹营擂鼓呐喊。多疑的曹操不敢出兵，只命弓箭手向雾中放箭。天明雾散，诸葛亮满载十余万支箭凯旋，令周瑜由衷佩服其神机妙算。',
    },
  },

  {
    id: 'lesson-26',
    book: 'xia',
    number: 26,
    page: 62,
    unit: 'Chủ đề 7: Đọc các tác phẩm kinh điển (经典阅读)',
    titleZh: '奇异的灯光',
    titlePinyin: 'Qíyì de dēngguāng',
    titleVi: 'Ánh sáng kỳ lạ',
    summaryVi: 'Câu chuyện văn học cảm động về ngọn đèn ấm áp luôn sáng trong đêm tối — biểu tượng của niềm hy vọng, lòng nhân hậu và sự dẫn đường giữa lúc tuyệt vọng.',
    vocab: mkVocab(26, [
      ['别说', 'biéshuō', 'Biệt thuyết', 'liên.', 'đừng nói là... ngay cả... cũng...', ['别说...连...也...'], '荒野里漆黑一片，别说看清前路，连自己的脚尖都分辨不出。', 'Nơi hoang dã tối đen như mực, đừng nói nhìn rõ đường phía trước, ngay cả mũi chân mình cũng chẳng thấy.'],
      ['来来回回', 'láilái-huíhuí', 'Lai lai hồi hồi', 'phó.', 'đi đi lại lại nhiều lần', ['来来回回踱步'], '他在屋里来来回回走了十几圈，焦急地等待迷路的孩子归来。', 'Ông đi đi lại lại trong phòng chục vòng, lo lắng chờ đứa trẻ lạc đường trở về.'],
      ['挨', 'ái', 'Ai', 'đgt.', 'chịu đựng (điều xấu, đau khổ: đói, rét, mắng, đánh)', ['挨饿', '挨冻', '挨批评'], '在暴风雪中迷路的旅人又冷又饿，险些在野外挨冻一整夜。', 'Người lữ hành lạc trong bão tuyết vừa đói vừa rét, suýt phải chịu lạnh ngoài trời cả đêm.'],
      ['闪烁', 'shǎnshuò', 'Thiểm thước', 'đgt.', 'lấp lánh, chập chờn phát sáng', ['闪烁微光', '灯光闪烁'], '绝望之际，远方山坡上突然闪烁起一盏温暖而奇异的灯光。', 'Lúc tuyệt vọng nhất, trên sườn núi xa bỗng lấp lánh một ngọn đèn ấm áp kỳ lạ.'],
    ]),
    textParagraphs: [
      { zh: '暴雪封山的夜晚，迷途的旅人又饥又寒，别说寻找村落，连辨别方向都成了奢望。就在他精疲力竭、几乎要挨冻倒下时，远处的山坳里竟然闪烁起一束温暖而奇异的灯光。', pinyin: 'Bàoxuě fēngshān de yèwǎn, mítú de lǚrén yòu jī yòu hán...', vi: 'Đêm bão tuyết phong tỏa núi rừng, người lữ hành đói rét kiệt sức tưởng như gục ngã thì phía thung lũng xa bỗng lấp lánh một luồng sáng kỳ lạ ấm áp.' },
      { zh: '那灯光宛如黑夜中的灯塔，指引着他一步步走出险境。后来他才知道，那是守山老人每逢风雪夜特意挂在屋檐下的油灯。一盏微弱的灯火，不仅驱散了严寒，更照亮了人心最柔软的角落。', pinyin: 'Nà dēngguāng wǎnrú hēiyè zhōng de dēngtǎ, zhǐyǐn zhe tā zǒuchū xiǎnjìng.', vi: 'Ngọn đèn ấy như ngọn hải đăng giữa đêm đen dẫn lối anh thoát hiểm — hóa ra là đèn dầu của ông lão giữ núi đêm bão nào cũng treo dưới mái hiên để soi đường cho người lỡ bước.' },
    ],
    grammarNotes: [
      { title: '1. 别说 A，连/就是 B 也…… (đừng nói là A, ngay cả B cũng...)', rule: 'Cấu trúc nhấn mạnh mức độ cao/khắc nghiệt hơn nhiều ở vế sau.', example: '他忙得不可开交，别说看电影了，连好好吃顿午饭的时间都没有。' },
      { title: '2. Dạng lặp AABB: 来来回回 / 走走停停 / 进进出出', rule: 'Miêu tả động tác lặp đi lặp lại liên tục, tăng nhịp điệu hình ảnh.', example: '列车在崇山峻岭间来来回回穿梭。' },
    ],
    synonymNote: {
      pair: ['挨', '受'],
      common: 'Đều có nghĩa "chịu, chịu đựng".',
      diffA: '挨 (ái - thanh 2): CHỈ đi với điều TIÊU CỰC/khổ sở (挨饿, 挨冻, 挨骂, 挨打). Khẩu ngữ hay dùng.',
      diffB: '受 (Thụ): Phạm vi rộng, đi được cả tiêu cực lẫn TÍCH CỰC (受苦, 受罪, 受欢迎, 受表扬, 受启发).',
    },
    rhetoricNote: { title: '修辞（3）：比喻 (Phép so sánh ví von — Minh dụ / Ẩn dụ / Tá dụ)', desc: 'Dùng 像, 宛如, 仿佛, 是 để ví sự vật trừu tượng với hình ảnh cụ thể (那灯光宛如黑夜中的灯塔).' },
    exercises: {
      fillBlank: [
        { id: 'l26-fb1', wordBank: ['别说', '来来回回', '挨', '闪烁'], sentence: '在偏远山区支教的日子里，她虽然没少_____冻吃苦，却收获了最真挚的师生情。', answer: '挨', explanation: 'Cụm cố định 挨冻 (chịu rét).' },
        { id: 'l26-fb2', wordBank: ['别说', '来来回回', '挨', '闪烁'], sentence: '晴朗的夏夜，深蓝色的天幕上_____着无数颗璀璨的繁星。', answer: '闪烁', explanation: 'Lấp lánh trên bầu trời đêm → 闪烁.' },
      ],
      multipleChoice: [
        { id: 'l26-mc1', type: '词语辨析 (挨 — 受)', question: '这部充满温情的公益短片一经上线，便大_____年轻观众的欢迎。', options: ['挨', '受', '别说', '闪烁'], answer: 1, explanation: 'Đi với điều tích cực "欢迎" (được hoan nghênh) → bắt buộc chọn 受 (大受欢迎).' },
        { id: 'l26-mc2', type: '课文理解', question: '山坳里那束“奇异的灯光”实际上是什么？', options: ['迷路游客燃起的篝火', '守山老人每逢风雪夜特意挂在屋檐下为行人指路的油灯', '汽车远光灯的反射', '自然界的极光现象'], answer: 1, explanation: 'Đèn dầu của ông lão giữ núi luôn treo dưới mái hiên vào đêm bão tuyết.' },
      ],
      ordering: [
        { id: 'l26-ord1', chunks: ['那盏微弱的灯火', '宛如黑夜中的灯塔', '指引着迷途旅人', '一步步走出险境'], answer: '那盏微弱的灯火宛如黑夜中的灯塔指引着迷途旅人一步步走出险境', translation: 'Ngọn đèn nhỏ ấy tựa ngọn hải đăng giữa đêm đen dẫn lối người lữ hành thoát hiểm.' },
      ],
    },
    summaryGuide: {
      points: ['Đêm bão tuyết, người lữ hành lạc đường kiệt sức sắp gục ngã.', 'Ánh đèn lấp lánh phía xa như ngọn hải đăng dẫn anh thoát nạn — hóa ra là đèn dầu của ông lão giữ núi luôn treo đêm bão để giúp người.'],
      model: '暴雪之夜，迷路旅人又冷又饿几乎绝望时，远方闪烁起一盏奇异的灯光，宛如灯塔指引他脱险。原来那是守山老人每逢风雪夜特意挂出的指路油灯，微弱灯火背后是温暖人心的善意。',
    },
  },

  {
    id: 'lesson-27',
    book: 'xia',
    number: 27,
    page: 71,
    unit: 'Chủ đề 7: Đọc các tác phẩm kinh điển (经典阅读)',
    titleZh: '完璧归赵',
    titlePinyin: 'Wánbì guī Zhào',
    titleVi: 'Trả ngọc nguyên vẹn cho nước Triệu',
    summaryVi: 'Điển tích lịch sử thời Chiến Quốc (Sử Ký): Lạn Tương Như bằng trí tuệ và lòng quả cảm đối đầu Tần Chiêu Vương, đưa ngọc Hòa Thị Bích nguyên vẹn trở về nước Triệu.',
    vocab: mkVocab(27, [
      ['完璧归赵', 'wánbì-guī Zhào', 'Hoàn bích quy Triệu', 'thành ngữ', 'trả lại nguyên vẹn vật đã mượn', ['承诺完璧归赵'], '你放心把这本书借给我，看完一定完璧归赵。', 'Bạn cứ yên tâm cho tôi mượn cuốn sách này, đọc xong nhất định trả lại nguyên vẹn.'],
      ['不成', 'bùchéng', 'Bất thành', 'trợ.', 'lẽ nào... hay sao? (cuối câu phản vấn: 难道……不成？)', ['难道怕他不成'], '秦王强横无理，难道我们就任他欺辱不成？', 'Tần Vương ngang ngược vô lý, lẽ nào chúng ta chịu để ông ta bắt nạt hay sao?'],
      ['一贯', 'yīguàn', 'Nhất quán', 'tt.', 'nhất quán, trước sau như một (tác phong, lập trường)', ['一贯立场', '一贯作风'], '蔺相如凭借一贯沉着冷静的智慧，巧妙识破了秦王的骗局。', 'Lạn Tương Như nhờ bản lĩnh điềm tĩnh nhất quán đã khéo léo vạch trần mưu lừa của Tần Vương.'],
      ['不卑不亢', 'bùbēi-bùkàng', 'Bất ti bất kháng', 'thành ngữ', 'không tự ti cũng không kiêu ngạo, đúng mực hiên ngang', ['态度不卑不亢'], '面对强秦君臣，蔺相如言辞犀利、不卑不亢。', 'Trước vua tôi nước Tần hùng mạnh, Lạn Tương Như lời lẽ sắc bén, hiên ngang đúng mực.'],
    ]),
    textParagraphs: [
      { zh: '战国时期，赵国得到稀世珍宝“和氏璧”。强大的秦国提出愿用十五座城池交换，实则企图骗取宝玉。大臣蔺相如临危受命出使秦国，发誓若秦王不给城池，必将宝玉完璧归赵。', pinyin: 'Zhànguó shíqī, Zhàoguó dédào xīshì zhēnbǎo "Héshìbì"...', vi: 'Thời Chiến Quốc, nước Triệu có báu vật Hòa Thị Bích. Nước Tần hùng mạnh giả vờ đổi 15 tòa thành để lừa lấy ngọc. Lạn Tương Như nhận sứ mệnh sang Tần, thề nếu Tần không giao thành sẽ đưa ngọc nguyên vẹn về Triệu.' },
      { zh: '到了秦宫，秦王果然左推右拖，毫无割城诚意。蔺相如不卑不亢，以“玉上有瑕”为由智取回和氏璧，随后派随从化装连夜将宝玉送回赵国。他凭借大智大勇保住了国家尊严，“完璧归赵”也成为千古佳话。', pinyin: 'Lìn Xiāngrú bùbēi bùkàng, yǐ "yù shàng yǒu xiá" wéiyóu zhìqǔ huí Héshìbì...', vi: 'Tần Vương quả nhiên tìm cớ thoái thác không chịu giao thành. Lạn Tương Như hiên ngang dùng kế "ngọc có vết" lấy lại báu vật rồi bí mật cho người đưa về Triệu ngay trong đêm, bảo toàn quốc thể.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 左……右…… (trước sau, hết cách này đến cách khác)', rule: 'Tạo thành ngữ 4 chữ: 左思右想 (suy đi tính lại), 左顾右盼 (ngó nghiêng), 左推右拖 (thoái thác lần lữa).', example: '这件事他左思右想了整整一夜，终于拿定了主意。' },
      { title: '2. Câu phản vấn 难道……不成？(lẽ nào... hay sao?)', rule: 'Đặt 不成 ở cuối câu hỏi tu từ để tăng mạnh ngữ khí phản bác.', example: '这么简单的题都做不对，难道你昨晚根本没复习不成？' },
    ],
    synonymNote: {
      pair: ['一贯', '一直'],
      common: 'Đều chỉ sự liên tục không thay đổi qua thời gian.',
      diffA: '一贯 (Nhất quán): Tính từ văn viết, dùng cho LẬP TRƯỜNG, TƯ TƯỞNG, TÁC PHONG lâu dài (一贯主张, 一贯政策, 一贯作风). Làm được định ngữ.',
      diffB: '一直 (Nhất trực): Phó từ dùng rộng rãi cho cả thời gian (一直下雨) lẫn phương hướng (一直往前走). Không làm định ngữ.',
    },
    rhetoricNote: { title: '修辞（4）：引用 (Phép trích dẫn danh ngôn / điển tích)', desc: 'Dẫn lời cổ nhân, thành ngữ hoặc sử liệu giúp bài viết HSK 6 giàu sức thuyết phục và chiều sâu văn hóa.' },
    exercises: {
      fillBlank: [
        { id: 'l27-fb1', wordBank: ['完璧归赵', '不成', '一贯', '不卑不亢'], sentence: '在国际外交舞台上，他始终坚持_____的原则，赢得了对手的尊重。', answer: '不卑不亢', explanation: 'Thái độ hiên ngang đúng mực → 不卑不亢.' },
        { id: 'l27-fb2', wordBank: ['完璧归赵', '不成', '一贯', '不卑不亢'], sentence: '勤俭节约是中华民族_____倡导的优良传统。', answer: '一贯', explanation: 'Truyền thống đề cao nhất quán → 一贯倡导.' },
      ],
      multipleChoice: [
        { id: 'l27-mc1', type: '词语辨析 (一贯 — 一直)', question: '沿着这条林荫大道_____往前走五百米，就能看到博物馆正门。', options: ['一贯', '一直', '不成', '大致'], answer: 1, explanation: 'Chỉ phương hướng "đi thẳng" → chỉ dùng 一直.' },
        { id: 'l27-mc2', type: '课文理解', question: '蔺相如是如何把和氏璧从秦王手里重新拿回来的？', options: ['带兵攻打秦国皇宫', '以“玉上有微小瑕疵需要指给秦王看”为由智取回宝玉', '花重金向秦国大臣买回', '趁秦王睡着后偷偷拿走'], answer: 1, explanation: 'Dùng mưu chỉ ra vết tì trên ngọc để cầm lại Hòa Thị Bích rồi cho người bí mật đưa về nước.' },
      ],
      ordering: [
        { id: 'l27-ord1', chunks: ['蔺相如凭借', '大智大勇', '最终将和氏璧', '完璧归赵'], answer: '蔺相如凭借大智大勇最终将和氏璧完璧归赵', translation: 'Lạn Tương Như nhờ đại trí đại dũng cuối cùng đã đưa Hòa Thị Bích trở về nguyên vẹn nước Triệu.' },
      ],
    },
    summaryGuide: {
      points: ['Tần Vương giả vờ đổi 15 thành lấy Hòa Thị Bích của nước Triệu.', 'Lạn Tương Như sang Tần thấy Tần Vương không thành ý bèn dùng mưu lấy lại ngọc và bí mật đưa về nước Triệu an toàn ("完璧归赵").'],
      model: '战国时秦王企图以十五城骗取赵国的和氏璧。蔺相如临危受命出使秦国，见秦王毫无割城诚意，便以指出玉上瑕疵为由智取回宝玉，连夜派人送回赵国。他不卑不亢、大智大勇，“完璧归赵”也由此传为佳话。',
    },
  },

  {
    id: 'lesson-28',
    book: 'xia',
    number: 28,
    page: 81,
    unit: 'Chủ đề 7: Đọc các tác phẩm kinh điển (经典阅读)',
    titleZh: '高山流水遇知音',
    titlePinyin: 'Gāoshān liúshuǐ yù zhīyīn',
    titleVi: 'Cao sơn lưu thủy gặp tri âm',
    summaryVi: 'Điển tích tri kỷ ngàn năm giữa nhạc sư Bá Nha và tiều phu Chung Tử Kỳ: một người gảy đàn, một người thấu hiểu tận tâm hồn — ngợi ca tình bạn tri âm khó tìm.',
    vocab: mkVocab(28, [
      ['向来', 'xiànglái', 'Hướng lai', 'phó.', 'xưa nay vẫn luôn (= 一向)', ['向来如此', '向来孤傲'], '伯牙向来觉得世上很少有人能真正听懂自己的琴声。', 'Bá Nha xưa nay vẫn thấy trên đời hiếm ai thực sự hiểu được tiếng đàn của mình.'],
      ['气势', 'qìshì', 'Khí thế', 'dt.', 'khí thế hùng tráng (sông núi, quân đội, âm nhạc)', ['气势磅礴', '气势恢宏'], '伯牙弹奏高山时，琴声激昂雄浑、气势磅礴。', 'Khi Bá Nha gảy khúc núi cao, tiếng đàn hào hùng khí thế bàng bạc.'],
      ['气魄', 'qìpò', 'Khí phách', 'dt.', 'khí phách, bản lĩnh dám nghĩ dám làm của con người', ['英雄气魄', '有气魄'], '这项伟大工程充分展现了建设者敢为人先的非凡气魄。', 'Công trình vĩ đại này thể hiện rõ khí phách phi thường của những người xây dựng.'],
      ['知音', 'zhīyīn', 'Tri âm', 'dt.', 'người tri âm, bạn tri kỷ thấu hiểu sâu sắc', ['千古知音', '知音难觅'], '人生得一知音足矣，何须计较浮名与俗世喧嚣。', 'Đời người có được một tri âm là đủ, hà tất bận tâm hư danh.' ],
    ]),
    textParagraphs: [
      { zh: '春秋时期，著名琴师俞伯牙琴艺超群，却向来苦于无人能懂其琴中深意。一次乘船途中，他在月夜抚琴，砍柴路过的钟子期驻足倾听，竟准确道出琴声中“巍巍乎志在高山”的磅礴气势与“洋洋乎志在流水”的宽广胸怀。', pinyin: 'Chūnqiū shíqī, zhùmíng qínshī Yú Bóyá qínyì chāoqún...', vi: 'Thời Xuân Thu, danh cầm Du Bá Nha đàn cực hay nhưng luôn buồn vì không ai hiểu tiếng đàn. Một đêm trăng gảy đàn bên sông, tiều phu Chung Tử Kỳ nghe qua liền nói trúng khí thế núi cao và dòng chảy mênh mông trong tiếng đàn.' },
      { zh: '二人相见恨晚，结为生死知音。后来钟子期不幸病逝，伯牙悲痛欲绝，在墓前摔碎瑶琴，发誓终身不再弹奏。“高山流水”从此成为赞美真挚友情与知音难觅的文化象征。', pinyin: 'Èrrén xiāngjiàn hènwǎn, jiéwéi shēngsǐ zhīyīn...', vi: 'Hai người kết giao tri âm. Sau Chung Tử Kỳ qua đời, Bá Nha đau đớn đập vỡ đàn thề suốt đời không gảy nữa — "Cao sơn lưu thủy" từ đó thành biểu tượng bất hủ của tình tri kỷ.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc với 个 (V + 个 + bổ ngữ: 痛快 / 明白 / 不停)', rule: 'Nhấn mạnh mức độ trọn vẹn hoặc kết quả của hành động: 聊个痛快, 问个明白, 笑个不停.', example: '两位久别重逢的知音坐下来喝茶，决心聊个痛快。' },
      { title: '2. Phó từ 向来 (xiànglái — xưa nay)', rule: 'Văn viết trang trọng (= 一向), biểu thị thói quen/tình trạng duy trì từ xưa tới nay.', example: '他向来言出必行，从未让人失望过。' },
    ],
    synonymNote: {
      pair: ['气势', '气魄'],
      common: 'Đều mang nghĩa khí chất mạnh mẽ, hùng vĩ.',
      diffA: '气势 (Khí thế): Dùng cho CẢNH VẬT thiên nhiên, kiến trúc, âm nhạc, đoàn quân (气势磅礴, 气势宏伟).',
      diffB: '气魄 (Khí phách): CHỈ dùng cho tinh thần, tầm vóc và bản lĩnh dám nghĩ dám làm của CON NGƯỜI / tập thể (有气魄, 气魄宏大).',
    },
    rhetoricNote: { title: '修辞（5）：婉曲 (Phép nói giảm nói tránh / uyển ngữ)', desc: 'Dùng cách diễn đạt nhẹ nhàng tế nhị thay cho lời trực diện nặng nề (VD: dùng 走了 / 仙逝 / 长眠 thay cho 死了).' },
    exercises: {
      fillBlank: [
        { id: 'l28-fb1', wordBank: ['向来', '气势', '气魄', '知音'], sentence: '黄河壶口瀑布奔腾咆哮，_____磅礴，令人叹为观止。', answer: '气势', explanation: 'Cảnh vật thiên nhiên hùng vĩ → 气势磅礴.' },
        { id: 'l28-fb2', wordBank: ['向来', '气势', '气魄', '知音'], sentence: '他_____生活简朴，把大部分稿费都捐给了乡村图书馆。', answer: '向来', explanation: 'Xưa nay vẫn luôn sống giản dị → 向来.' },
      ],
      multipleChoice: [
        { id: 'l28-mc1', type: '词语辨析 (气势 — 气魄)', question: '面对行业低谷，这位年轻掌门人展现出敢于逆势转型的非凡_____。', options: ['气势', '气魄', '向来', '大致'], answer: 1, explanation: 'Bản lĩnh dám nghĩ dám làm của con người → chọn 气魄.' },
        { id: 'l28-mc2', type: '课文理解', question: '钟子期去世后，伯牙为什么摔碎瑶琴不再弹奏？', options: ['因为瑶琴已经年久失修弹不出声音', '因为世上再也没有像钟子期那样真正听懂他琴声的知音了', '因为伯牙决定改学绘画', '因为国王禁止他在公开场合弹琴'], answer: 1, explanation: 'Mất đi người tri âm duy nhất hiểu tiếng đàn, Bá Nha đập đàn tưởng nhớ bạn.' },
      ],
      ordering: [
        { id: 'l28-ord1', chunks: ['高山流水', '从此成为', '赞美真挚友情的', '千古文化象征'], answer: '高山流水从此成为赞美真挚友情的千古文化象征', translation: 'Cao sơn lưu thủy từ đó trở thành biểu tượng văn hóa ngàn đời ca ngợi tình bạn chân thành.' },
      ],
    },
    summaryGuide: {
      points: ['Danh cầm Bá Nha gặp tiều phu Chung Tử Kỳ — người duy nhất nghe ra khí thế núi cao sông dài trong tiếng đàn.', 'Chung Tử Kỳ mất, Bá Nha đập vỡ đàn thề không gảy nữa → điển tích "高山流水遇知音".'],
      model: '春秋时期，琴师伯牙向来苦于无人懂琴，偶遇樵夫钟子期听出琴中高山流水的气势与胸怀，二人遂结为知音。钟子期病逝后，伯牙碎琴绝弦，留下“高山流水遇知音”的千古佳话。',
    },
  },

  {
    id: 'lesson-29',
    book: 'xia',
    number: 29,
    page: 92,
    unit: 'Chủ đề 8: Khám phá bí mật cơ thể người (人体探秘)',
    titleZh: '“笑”的备忘录',
    titlePinyin: '"Xiào" de bèiwànglù',
    titleVi: 'Bản ghi nhớ việc cười',
    summaryVi: 'Khám phá lợi ích sinh lý và tâm lý kỳ diệu của tiếng cười: kích hoạt hàng chục cơ mặt, tăng cường miễn dịch, cải thiện tuần hoàn máu và gắn kết cộng đồng.',
    vocab: mkVocab(29, [
      ['预先', 'yùxiān', 'Dự tiên', 'phó.', 'trước, từ trước (chuẩn bị trước)', ['预先准备', '预先通知'], '幽默感往往不需要预先排练，发自内心的微笑最具疗愈力。', 'Sự hài hước thường chẳng cần tập dượt từ trước, nụ cười từ đáy lòng có sức chữa lành mạnh nhất.'],
      ['诸', 'zhū', 'Chư', 'đt.', 'các, mọi (văn viết, thường đi với từ 1 âm tiết: 诸位, 诸多)', ['诸位', '诸多好处'], '开怀大笑对心血管、呼吸系统以及情绪调节都有诸多益处。', 'Cười sảng khoái mang lại nhiều lợi ích cho tim mạch, hô hấp và điều tiết cảm xúc.'],
      ['备忘录', 'bèiwànglù', 'Bị vong lục', 'dt.', 'bản ghi nhớ, sổ nhắc việc', ['写进备忘录', '合作备忘录'], '每天大笑十分钟，值得写进每个现代人的健康备忘录。', 'Cười sảng khoái 10 phút mỗi ngày xứng đáng ghi vào sổ tay sức khỏe của mỗi người hiện đại.'],
      ['免疫力', 'miǎnyìlì', 'Miễn dịch lực', 'dt.', 'sức đề kháng, khả năng miễn dịch', ['增强免疫力'], '医学研究证实，保持乐观爱笑能有效增强人体免疫力。', 'Nghiên cứu y học chứng minh giữ tinh thần lạc quan hay cười giúp tăng sức đề kháng hiệu quả.'],
    ]),
    textParagraphs: [
      { zh: '你知道吗？人类一次开怀大笑，竟然能调动面部和腹部的数十块肌肉，起到堪比轻度有氧运动的效果。微笑也好，放声大笑也罢，都会促使大脑分泌“快乐激素”，带来诸多身心益处。', pinyin: 'Wēixiào yěhǎo, fàngshēng dàxiào yěbà, dōu huì cùshǐ dànǎo fēnmì "kuàilè jīsù".', vi: 'Bạn có biết một trận cười sảng khoái vận động hàng chục cơ mặt và cơ bụng tương đương tập cardio nhẹ? Dù mỉm cười hay cười lớn đều kích thích não tiết hormone hạnh phúc.' },
      { zh: '遗憾的是，成年人每天笑的次数远远少于儿童。既然“笑”是免费的良药，我们不妨把“每天找件乐事笑一笑”预先写进生活备忘录，用好心情增强免疫力。', pinyin: 'Wǒmen bùfáng bǎ "měitiān xiào yī xiào" yùxiān xiějìn shēnghuó bèiwànglù.', vi: 'Tiếc là người lớn cười ít hơn trẻ em rất nhiều. Đã biết cười là liều thuốc miễn phí, hãy ghi ngay việc mỉm cười mỗi ngày vào sổ tay sức khỏe.' },
    ],
    grammarNotes: [
      { title: '1. ……也好，……也罢 (dù là A hay là B thì cũng đều...)', rule: 'Cấu trúc liệt kê 2 tình huống đối lập hoặc tương đương để nhấn mạnh kết quả chung không đổi.', example: '顺境也好，逆境也罢，保持积极心态总能找到出路。' },
      { title: '2. Phó từ 预先 (yùxiān — từ trước, chuẩn bị trước)', rule: 'Văn viết trang trọng hơn 提前, chỉ việc lên kế hoạch/sắp xếp trước khi sự việc diễn ra.', example: '活动开始前，主办方已预先制定了完善的应急预案。' },
    ],
    synonymNote: {
      pair: ['诸', '各'],
      common: 'Đều chỉ số nhiều "các, mọi".',
      diffA: '诸 (Chư): Văn viết cổ điển, chủ yếu kết hợp cố định trong một số cụm (诸位, 诸多, 诸如, 诸如此类).',
      diffB: '各 (Các): Dùng cực kỳ phổ biến, nhấn mạnh từng cá thể riêng biệt trong tổng thể (各国, 各部门, 各种方法, 各抒己见).',
    },
    rhetoricNote: { title: '修辞（6）：设问 (Phép tự vấn tự đáp)', desc: 'Chủ động đặt câu hỏi rồi tự trả lời ngay sau đó để thu hút sự chú ý của người đọc (你知道吗？人类一次大笑竟然能……).' },
    exercises: {
      fillBlank: [
        { id: 'l29-fb1', wordBank: ['预先', '诸', '备忘录', '免疫力'], sentence: '长期熬夜和缺乏锻炼，会显著降低人体的_____。', answer: '免疫力', explanation: 'Giảm sức đề kháng cơ thể → 降低免疫力.' },
        { id: 'l29-fb2', wordBank: ['预先', '诸', '备忘录', '免疫力'], sentence: '这项跨国合作计划在推进过程中克服了语言、时差等_____多困难。', answer: '诸', explanation: 'Cụm cố định 诸多困难 (rất nhiều khó khăn).' },
      ],
      multipleChoice: [
        { id: 'l29-mc1', type: '词语辨析 (诸 — 各)', question: '展会吸引了来自世界_____地超过三百位知名设计师前来参展。', options: ['诸', '各', '预先', '向来'], answer: 1, explanation: 'Cụm cố định "世界各地" (khắp nơi trên thế giới) → chọn 各.' },
        { id: 'l29-mc2', type: '课文理解', question: '根据文章，大笑对身体有什么科学益处？', options: ['能完全替代每天八小时睡眠', '能调动肌肉、促进快乐激素分泌并增强免疫力', '能让人立刻长高', '只能改善皮肤颜色'], answer: 1, explanation: 'Vận động nhiều nhóm cơ, tiết hormone hạnh phúc và tăng sức đề kháng.' },
      ],
      ordering: [
        { id: 'l29-ord1', chunks: ['微笑也好', '放声大笑也罢', '都能为身心带来', '诸多意想不到的益处'], answer: '微笑也好放声大笑也罢都能为身心带来诸多意想不到的益处', translation: 'Dù là mỉm cười hay cười lớn đều mang lại nhiều lợi ích bất ngờ cho thể chất và tinh thần.' },
      ],
    },
    summaryGuide: {
      points: ['Cười kích hoạt nhiều cơ bắp, tiết hormone hạnh phúc và tăng sức đề kháng (增强免疫力).', 'Người lớn cười quá ít → hãy đưa việc mỉm cười mỗi ngày vào sổ tay ghi nhớ (备忘录).'],
      model: '科学研究表明，微笑也好、大笑也罢，都能调动肌肉、分泌快乐激素并增强免疫力，带来诸多益处。鉴于成年人笑得越来越少，我们不妨将每天保持微笑预先写入生活备忘录。',
    },
  },

  {
    id: 'lesson-30',
    book: 'xia',
    number: 30,
    page: 103,
    unit: 'Chủ đề 8: Khám phá bí mật cơ thể người (人体探秘)',
    titleZh: '你睡好了吗？',
    titlePinyin: 'Nǐ shuìhǎo le ma?',
    titleVi: 'Bạn ngủ ngon không?',
    summaryVi: 'Khoa học về giấc ngủ sâu: điều gì xảy ra trong não bộ khi ta ngủ, tác hại của thiếu ngủ mãn tính và những thói quen giúp ngủ ngon hơn mỗi đêm.',
    vocab: mkVocab(30, [
      ['不时', 'bùshí', 'Bất thời', 'phó.', 'thỉnh thoảng, chốc chốc lại', ['不时醒来', '不时看手机'], '睡眠浅的人夜间会不时惊醒，导致第二天精神萎靡。', 'Người ngủ nông ban đêm chốc chốc lại giật mình tỉnh giấc khiến hôm sau uể oải.'],
      ['多多少少', 'duōduō-shǎoshǎo', 'Đa đa thiểu thiểu', 'phó.', 'ít nhiều gì cũng...', ['多多少少有点儿影响'], '临睡前刷短视频，多多少少都会推迟大脑进入深度睡眠的时间。', 'Lướt video ngắn trước khi ngủ ít nhiều đều làm chậm thời gian não bước vào giấc ngủ sâu.'],
      ['容忍', 'róngrěn', 'Dung nhẫn', 'đgt.', 'dung thứ, tha thứ cho hành vi sai trái (đối ngoại)', ['无法容忍', '零容忍'], '公司对任何损害用户数据安全的行为采取零容忍态度。', 'Công ty áp dụng thái độ không khoan nhượng với mọi hành vi xâm phạm an toàn dữ liệu.'],
      ['忍受', 'rěnshòu', 'Nhẫn thụ', 'đgt.', 'chịu đựng (đau đớn, cô đơn, mất ngủ, khổ cực — tự mình chịu)', ['忍受失眠', '难以忍受'], '与其长期默默忍受失眠的折磨，不如及早调整作息或咨询医生。', 'Thà sớm điều chỉnh giờ giấc hoặc gặp bác sĩ còn hơn âm thầm chịu đựng nỗi khổ mất ngủ kéo dài.'],
    ]),
    textParagraphs: [
      { zh: '人的一生有近三分之一的时间在睡眠中度过。深度睡眠期间，大脑不仅会整理白天的记忆碎片，还会启动“排毒机制”清除代谢废物。如果长期熬夜，多多少少都会损害记忆力与心血管健康。', pinyin: 'Shēndù shuìmián qījiān, dànǎo huì zhěnglǐ jìyì suìpiàn bìng qīngchú dàixiè fèiwù.', vi: 'Con người dành gần 1/3 cuộc đời để ngủ. Trong giấc ngủ sâu, não sắp xếp ký ức và đào thải độc tố; thức khuya kéo dài ít nhiều đều hại trí nhớ và tim mạch.' },
      { zh: '许多上班族夜间不时醒来，忍受着失眠的困扰。专家建议：睡前一小时远离蓝光屏幕、保持卧室安静凉爽并固定起床时间，比周末盲目补觉有效得多。', pinyin: 'Zhuānjiā jiànyì: shuìqián yī xiǎoshí yuǎnlí lánguāng píngmù, gùdìng qǐchuáng shíjiān.', vi: 'Chuyên gia khuyên tránh màn hình ánh sáng xanh 1 giờ trước ngủ, giữ phòng mát yên tĩnh và cố định giờ thức dậy hiệu quả hơn nhiều so với ngủ bù cuối tuần.' },
    ],
    grammarNotes: [
      { title: '1. 不时 (bùshí — chốc chốc lại, thỉnh thoảng)', rule: 'Phó từ chỉ hành động xảy ra ngắt quãng nhưng khá thường xuyên trong một khoảng thời gian.', example: '演讲过程中，台下不时爆发出热烈的掌声。' },
      { title: '2. 多多少少 (duōduō-shǎoshǎo — ít nhiều gì cũng)', rule: 'Dùng làm trạng ngữ giảm nhẹ mức độ khẳng định nhưng vẫn xác nhận có tồn tại tác động.', example: '换到一个陌生城市生活，刚开始多多少少会有些不适应。' },
    ],
    synonymNote: {
      pair: ['容忍', '忍受'],
      common: 'Đều có nghĩa "nhẫn nhịn, chịu đựng".',
      diffA: '容忍 (Dung nhẫn): Chấp nhận/dung thứ cho lỗi lầm hay hành vi bất hợp lý của NGƯỜI KHÁC (容忍错误, 绝不容忍腐败).',
      diffB: '忍受 (Nhẫn thụ): Tự mình chịu đựng cảm giác đau khổ, khó chịu (忍受痛苦, 忍受孤独, 忍受噪音).',
    },
    rhetoricNote: { title: '篇章（4）：连接 (Phép nối liên kết câu)', desc: 'Dùng liên từ logic (不仅……还……, 如果……就……, 与其……不如……) kết nối mạch lập luận khoa học chặt chẽ.' },
    exercises: {
      fillBlank: [
        { id: 'l30-fb1', wordBank: ['不时', '多多少少', '容忍', '忍受'], sentence: '面对激烈的竞争压力，每个职场人_____都会遇到焦虑的时刻。', answer: '多多少少', explanation: 'Ít nhiều gì cũng gặp lúc lo âu → 多多少少.' },
        { id: 'l30-fb2', wordBank: ['不时', '多多少少', '容忍', '忍受'], sentence: '山林间微风拂过，树梢_____传来清脆悦耳的鸟鸣声。', answer: '不时', explanation: 'Chốc chốc lại vọng tới tiếng chim → 不时.' },
      ],
      multipleChoice: [
        { id: 'l30-mc1', type: '词语辨析 (容忍 — 忍受)', question: '在零下二十度的户外站岗，边防战士们默默_____着刺骨的严寒。', options: ['容忍', '忍受', '不时', '预先'], answer: 1, explanation: 'Tự mình chịu đựng cái lạnh thấu xương → chọn 忍受.' },
        { id: 'l30-mc2', type: '课文理解', question: '根据专家建议，哪种方法对改善睡眠质量更有效？', options: ['平时熬夜，周末连续睡十四个小时补觉', '睡前一小时远离电子屏幕并固定起床时间', '临睡前喝浓茶帮助放松', '夜间醒来就立刻刷手机'], answer: 1, explanation: 'Tránh ánh sáng xanh trước ngủ 1 giờ và giữ cố định giờ thức dậy.' },
      ],
      ordering: [
        { id: 'l30-ord1', chunks: ['睡前一小时远离屏幕', '并固定起床时间', '比周末盲目补觉', '有效得多'], answer: '睡前一小时远离屏幕并固定起床时间比周末盲目补觉有效得多', translation: 'Tránh màn hình 1 tiếng trước ngủ và cố định giờ dậy hiệu quả hơn nhiều so với ngủ bù cuối tuần.' },
      ],
    },
    summaryGuide: {
      points: ['Giấc ngủ sâu giúp não củng cố trí nhớ và đào thải chất độc; thiếu ngủ ít nhiều (多多少少) gây hại sức khỏe.', 'Cách cải thiện: tránh màn hình trước ngủ 1 giờ, giữ nhịp sinh học ổn định thay vì ngủ bù cuối tuần.'],
      model: '深度睡眠有助于大脑整理记忆并清除代谢废物，长期熬夜多多少少会损害健康。对于夜间不时醒来、忍受失眠的人而言，睡前远离屏幕并保持规律作息，比周末盲目补觉有效得多。',
    },
  },
];
