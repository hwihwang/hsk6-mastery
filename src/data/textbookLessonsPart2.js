// Giáo trình chuẩn HSK 6 Thượng — Bài 7 đến Bài 13 (Đơn nguyên 2, 3, 4)

export const TEXTBOOK_LESSONS_PART2 = [
  {
    id: 'lesson-7',
    number: 7,
    unit: 'Đơn nguyên 2: Tư duy & Trưởng thành',
    titleZh: '一条大鱼',
    titlePinyin: 'Yī tiáo dà yú',
    titleVi: 'Một con cá lớn',
    summaryVi: 'Bài học về tính trung thực và tuân thủ nguyên tắc ngay cả khi không có ai giám sát, qua câu chuyện hai cha con đi câu cá đêm trước mùa khai câu.',
    vocab: [
      { id: 'l7-v1', hanzi: '诱惑', pinyin: 'yòu huò', hanViet: 'Dụ hoặc', pos: 'Động từ / Danh từ', meaning: 'Cám dỗ, mê hoặc', collocations: ['抵挡诱惑', '经不住诱惑', '巨大的诱惑'], example: { zh: '面对眼前巨大的利益诱惑，他依然坚守了自己的职业操守。', vi: 'Trước sự cám dỗ lợi ích to lớn trước mắt, anh ấy vẫn giữ vững đạo đức nghề nghiệp.' } },
      { id: 'l7-v2', hanzi: '争辩', pinyin: 'zhēng biàn', hanViet: 'Tranh biện', pos: 'Động từ', meaning: 'Tranh luận, biện bạch', collocations: ['激烈争辩', '与人争辩', '无可争辩'], example: { zh: '孩子委屈地和父亲争辩，认为附近根本没有人看见。', vi: 'Đứa trẻ ấm ức tranh luận với cha, cho rằng xung quanh chẳng có ai nhìn thấy.' } },
      { id: 'l7-v3', hanzi: '斩钉截铁', pinyin: 'zhǎn dīng jié tiě', hanViet: 'Trảm đinh tiệt thiết', pos: 'Thành ngữ', meaning: 'Dứt khoát, kiên quyết không chút do dự', collocations: ['斩钉截铁地说', '态度斩钉截铁'], example: { zh: '父亲看着手表，斩钉截铁地要求儿子把大鱼放回湖里。', vi: 'Người cha nhìn đồng hồ, dứt khoát yêu cầu con trai thả con cá lớn về lại hồ.' } },
      { id: 'l7-v4', hanzi: '遵守', pinyin: 'zūn shǒu', hanViet: 'Tuân thủ', pos: 'Động từ', meaning: 'Tuân thủ, chấp hành (quy định, pháp luật)', collocations: ['严格遵守', '遵守规则', '遵守诺言'], example: { zh: '真正的自律，是在无人监督时依然自觉遵守规则。', vi: 'Tự giác thực sự là vẫn tự nguyện tuân thủ quy tắc ngay cả khi không có ai giám sát.' } },
      { id: 'l7-v5', hanzi: '依依不舍', pinyin: 'yī yī bù shě', hanViet: 'Y y bất xá', pos: 'Thành ngữ', meaning: 'Lưu luyến không nỡ rời xa', collocations: ['依依不舍地告别', '依依不舍地放回'], example: { zh: '男孩依依不舍地摘下鱼钩，看着大鱼摆尾游向深水区。', vi: 'Cậu bé lưu luyến gỡ lưỡi câu, nhìn con cá lớn vẫy đuôi bơi về vùng nước sâu.' } },
      { id: 'l7-v6', hanzi: '是非', pinyin: 'shì fēi', hanViet: 'Thị phi', pos: 'Danh từ', meaning: 'Đúng sai, phải trái', collocations: ['明辨是非', '是非观念', '颠倒是非'], example: { zh: '童年时期建立的是非观，往往会影响人一生的选择。', vi: 'Quan niệm đúng sai hình thành từ thuở nhỏ thường ảnh hưởng đến lựa chọn cả đời người.' } },
    ],
    textParagraphs: [
      { zh: '在距离鲈鱼开放捕捞时间还有两个小时的夜晚，十一岁的汤姆跟着父亲去湖边钓鱼。没想到，汤姆竟然钓起了一条平生从未见过的特大鲈鱼，兴奋得几乎跳了起来。', pinyin: 'Zài jùlí lúyú kāifàng bǔlāo shíjiān háiyǒu liǎng gè xiǎoshí de yèwǎn, shíyī suì de Tāngmǔ gēnzhe fùqīn qù húbiān diàoyú.', vi: 'Vào đêm chỉ còn 2 tiếng nữa mới tới giờ mở mùa câu cá vược, cậu bé Tom 11 tuổi theo cha ra hồ câu cá. Không ngờ Tom câu được một con cá vược khổng lồ chưa từng thấy, mừng rỡ đến suýt nhảy cẫng lên.' },
      { zh: '父亲借着月光看了一眼手表，平静却斩钉截铁地说：“孩子，距离规定时间还差两小时，你必须把它放回去。”汤姆急得眼泪打转，忍不住争辩道：“四周漆黑一片，根本没人看见呀！”父亲坚定地回答：“道德只是个简单的是非问题，实践起来却很难。没人看见时，更要遵守规则。”', pinyin: 'Fùqīn píngjìng què zhǎndīng jiétiě de shuō: "Nǐ bìxū bǎ tā fàng huíqù." ... "Méirén kànjiàn shí, gèng yào zūnshǒu guīzé."', vi: 'Người cha soi ánh trăng xem đồng hồ, bình tĩnh nhưng dứt khoát nói: "Con phải thả nó lại, còn thiếu 2 tiếng mới tới giờ quy định." Tom ứa nước mắt tranh cãi: "Xung quanh tối om, có ai thấy đâu!" Người cha đáp kiên định: "Đạo đức chỉ là vấn đề đúng sai đơn giản nhưng thực hành rất khó. Lúc không ai thấy càng phải tuân thủ quy tắc."' },
      { zh: '汤姆只好依依不舍地把大鱼放回湖中。三十四年后，汤姆成了纽约著名的建筑师。每当在商界遇到巨大的利益诱惑时，他耳边总会响起父亲当年那句铿锵有力的话，让他始终守住内心的底线。', pinyin: 'Sānshísì nián hòu, Tāngmǔ chéngle Niǔyuē zhùmíng de jiànzhùshī. Měidāng yùdào jùdà de lìyì yòuhuò shí, tā ěrbiān zǒng huì xiǎngqǐ fùqīn de huà.', vi: 'Tom đành lưu luyến thả cá về hồ. 34 năm sau, cậu trở thành kiến trúc sư nổi tiếng ở New York. Mỗi khi đối mặt cám dỗ lợi ích lớn trên thương trường, lời cha năm xưa lại vang lên giúp ông giữ vững lằn ranh đạo đức.' },
    ],
    grammarNotes: [
      { title: '1. Thành ngữ 斩钉截铁 (zhǎndīng jiétiě)', rule: 'Dùng làm trạng ngữ hoặc vị ngữ, miêu tả lời nói/hành động cực kỳ dứt khoát, không do dự.', example: '面对不合理的条款，谈判代表斩钉截铁地表示拒绝。' },
      { title: '2. Cấu trúc 距离...还有/还差... (cách thời điểm/mục tiêu còn...)', rule: 'Dùng để biểu thị khoảng cách về thời gian hoặc không gian so với mốc quy định.', example: '距离HSK六级考试还有不到两个月的时间。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l7-fb1', wordBank: ['诱惑', '争辩', '斩钉截铁', '遵守', '依依不舍'], sentence: '面对外界五花八门的短期_____，科研人员必须耐得住寂寞。', answer: '诱惑', explanation: 'Cám dỗ ngắn hạn từ bên ngoài → 诱惑.' },
        { id: 'l7-fb2', wordBank: ['诱惑', '争辩', '斩钉截铁', '遵守', '依依不舍'], sentence: '毕业典礼结束后，朝夕相处四年的同学们_____地相互道别。', answer: '依依不舍', explanation: 'Lưu luyến không nỡ chia tay → 依依不舍.' },
      ],
      multipleChoice: [
        { id: 'l7-mc1', type: 'Chọn từ đúng (词语选择)', question: '在是非原则问题上，他向来态度鲜明，从不模棱两可，总是_____地表明立场。', options: ['依依不舍', '斩钉截铁', '潜移默化', '理所当然'], answer: 1, explanation: 'Bày tỏ lập trường dứt khoát rõ ràng → 斩钉截铁.' },
        { id: 'l7-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '父亲坚持让汤姆放回大鱼的核心原因是什么？', options: ['那条鱼太小不适合食用', '距离合法捕捞时间还差两小时，无人看见也应遵守规则', '湖边有管理员正在巡逻', '父亲不喜欢吃鲈鱼'], answer: 1, explanation: 'Còn thiếu 2 tiếng mới đến giờ mở mùa câu; người cha muốn dạy con tuân thủ quy tắc kể cả khi không ai thấy.' },
      ],
      ordering: [
        { id: 'l7-ord1', chunks: ['真正的自律', '是在无人监督时', '依然自觉', '遵守规则'], answer: '真正的自律是在无人监督时依然自觉遵守规则', translation: 'Sự tự giác thực sự là vẫn tự nguyện tuân thủ quy tắc khi không có ai giám sát.' },
      ],
    },
    summaryGuide: {
      points: ['Bối cảnh: Tom 11 tuổi đi câu cá cùng cha trước giờ mở mùa câu 2 tiếng, câu được cá vược khổng lồ.', 'Xung đột: Cha dứt khoát bắt thả lại; Tom tranh cãi vì không ai thấy.', 'Bài học: 34 năm sau thành kiến trúc sư, Tom nhờ ký ức đó luôn vượt qua cám dỗ giữ vững nguyên tắc.'],
      model: '十一岁的汤姆在距离允许捕捞鲈鱼还差两小时的夜晚，钓到了一条特大鲈鱼。父亲斩钉截铁地要求他把鱼放回湖里，尽管汤姆争辩四周无人看见，父亲仍强调无人监督时更要遵守规则。汤姆只好依依不舍地放生。三十四年后，成为著名建筑师的汤姆每当面临利益诱惑，都会想起父亲的教诲，始终坚守道德底线。',
    },
  },

  {
    id: 'lesson-8',
    number: 8,
    unit: 'Đơn nguyên 2: Tư duy & Trưởng thành',
    titleZh: '孩子，我为什么打你',
    titlePinyin: 'Háizi, wǒ wèishénme dǎ nǐ',
    titleVi: 'Con ơi, tại sao mẹ đánh con',
    summaryVi: 'Lời tự bạch đầy cảm xúc của người mẹ (tác giả Tất Thục Mẫn) giải thích ranh giới giữa kỷ luật cần thiết và tình yêu sâu thẳm dành cho con.',
    vocab: [
      { id: 'l8-v1', hanzi: '惩罚', pinyin: 'chéng fá', hanViet: 'Trừng phạt', pos: 'Động từ / Danh từ', meaning: 'Trừng phạt, xử phạt', collocations: ['严厉惩罚', '受到惩罚', '惩罚措施'], example: { zh: '惩罚本身不是目的，让孩子认识错误并承担后果才是关键。', vi: 'Bản thân sự trừng phạt không phải mục đích, giúp trẻ nhận lỗi và chịu hậu quả mới là cốt lõi.' } },
      { id: 'l8-v2', hanzi: '忍无可忍', pinyin: 'rěn wú kě rěn', hanViet: 'Nhẫn vô khả nhẫn', pos: 'Thành ngữ', meaning: 'Nhịn hết nổi, không thể chịu đựng thêm được nữa', collocations: ['到了忍无可忍的地步'], example: { zh: '在多次耐心劝阻无效后，母亲终于忍无可忍地发了火。', vi: 'Sau nhiều lần kiên nhẫn khuyên ngăn vô ích, người mẹ cuối cùng không nhịn nổi nữa mà nổi giận.' } },
      { id: 'l8-v3', hanzi: '侥幸', pinyin: 'jiǎo xìng', hanViet: 'Kiểu hạnh', pos: 'Tính từ', meaning: 'Cầu may, ăn may (tâm lý mong thoát tội)', collocations: ['侥幸心理', '心存侥幸', '侥幸逃脱'], example: { zh: '绝不能对违章行为抱有侥幸心理，否则迟早酿成大祸。', vi: 'Tuyệt đối không được ôm tâm lý cầu may với hành vi vi phạm, nếu không sớm muộn sẽ gây họa lớn.' } },
      { id: 'l8-v4', hanzi: '分寸', pinyin: 'fēn cun', hanViet: 'Phân thốn', pos: 'Danh từ', meaning: 'Chừng mực, giới hạn thích đáng', collocations: ['掌握分寸', '说话有分寸', '不知分寸'], example: { zh: '无论是批评还是开玩笑，都必须掌握好分寸。', vi: 'Dù là phê bình hay nói đùa đều phải nắm vững chừng mực.' } },
      { id: 'l8-v5', hanzi: '克制', pinyin: 'kè zhì', hanViet: 'Khắc chế', pos: 'Động từ', meaning: 'Kiềm chế, nén lại (cảm xúc, ham muốn)', collocations: ['克制情绪', '保持克制', '难以克制'], example: { zh: '在愤怒时学会克制冲动，是一个人走向成熟的标志。', vi: 'Học cách kiềm chế sự bốc đồng khi tức giận là dấu hiệu trưởng thành của một người.' } },
      { id: 'l8-v6', hanzi: '警醒', pinyin: 'jǐng xǐng', hanViet: 'Cảnh tỉnh', pos: 'Động từ', meaning: 'Cảnh tỉnh, thức tỉnh đề phòng', collocations: ['时刻警醒', '警醒世人', '令人警醒'], example: { zh: '这次教训如同一记警钟，时刻警醒我不可掉以轻心。', vi: 'Bài học lần này như hồi chuông cảnh báo, luôn cảnh tỉnh tôi không được chủ quan.' } },
    ],
    textParagraphs: [
      { zh: '每一次举起手管教孩子，做母亲的心里其实比孩子还要疼。我曾暗暗发誓要做一位永远温和的妈妈，可当孩子一再触碰安全与诚信的红线，且心存侥幸屡教不改时，我才不得不采取严厉的惩罚。', pinyin: 'Měi yī cì jǔqǐ shǒu guǎnjiào háizi, zuò mǔqīn de xīnlǐ qíshí bǐ háizi hái yào téng.', vi: 'Mỗi lần giơ tay dạy dỗ con, trong lòng người mẹ thực ra còn đau hơn cả con. Tôi từng thầm thề sẽ làm một người mẹ mãi dịu dàng, nhưng khi con liên tục chạm lằn ranh an toàn và trung thực, lại ôm tâm lý cầu may tái phạm, tôi đành phải áp dụng hình phạt nghiêm khắc.' },
      { zh: '管教绝不是宣泄大人的坏情绪，而必须克制冲动、掌握分寸。打你，不是因为妈妈不爱你，而是因为这个世界并不总是温柔的；如果今天家庭没有给你及时的警醒，明天社会就会用更沉重的代价来教育你。', pinyin: 'Guǎnjiào juébù shì xuānxiè dàrén de huài qíngxù, ér bìxū kèzhì chōngdòng, zhǎngwò fēncun.', vi: 'Dạy dỗ tuyệt đối không phải trút cơn giận của người lớn mà phải kiềm chế bốc đồng, giữ đúng chừng mực. Đánh con không phải vì mẹ không yêu con, mà vì thế giới này không phải lúc nào cũng dịu dàng; nếu hôm nay gia đình không kịp thời cảnh tỉnh, ngày mai xã hội sẽ dạy con bằng cái giá nặng nề hơn.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 不得不 (bùdébù — đành phải, bắt buộc phải)', rule: 'Phủ định kép nhấn mạnh hoàn cảnh khách quan ép buộc phải làm dù trong lòng không muốn.', example: '由于突降大雪，航班不得不临时取消。' },
      { title: '2. Phân biệt 克制 (kèzhì) vs 控制 (kòngzhì)', rule: '克制: tự kiềm chế cảm xúc/ham muốn của bản thân (tự nội tâm). 控制: kiểm soát rộng hơn (cảm xúc, tốc độ, dịch bệnh, tình hình).', example: '他努力克制住内心的激动。/ 消防员迅速控制了火势。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l8-fb1', wordBank: ['惩罚', '侥幸', '分寸', '克制', '警醒'], sentence: '面对对方的恶意挑衅，他依然保持冷静，努力_____着自己的怒火。', answer: '克制', explanation: 'Tự kiềm chế cơn giận của bản thân → 克制.' },
        { id: 'l8-fb2', wordBank: ['惩罚', '侥幸', '分寸', '克制', '警醒'], sentence: '开车上路绝不能抱有_____心理，系好安全带是对生命最基本的负责。', answer: '侥幸', explanation: 'Ôm tâm lý cầu may → 抱有侥幸心理.' },
      ],
      multipleChoice: [
        { id: 'l8-mc1', type: 'Chọn từ đúng (词语选择)', question: '他在社交场合说话极有_____，既能活跃气氛又从不让人感到尴尬。', options: ['分寸', '滋味', '诱惑', '闪念'], answer: 0, explanation: 'Nói năng có chừng mực → 说话有分寸.' },
        { id: 'l8-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '作者认为家长在管教孩子时最应该注意什么？', options: ['随时发泄自己的不满情绪', '克制冲动、掌握分寸，以警醒孩子为目的', '无论孩子犯什么错都绝对不能批评', '把教育责任全部交给学校'], answer: 1, explanation: 'Đoạn 2 nhấn mạnh kỷ luật không phải để trút giận mà phải kiềm chế, giữ chừng mực và cảnh tỉnh con.' },
      ],
      ordering: [
        { id: 'l8-ord1', chunks: ['在愤怒时', '学会克制冲动', '是一个人', '走向成熟的标志'], answer: '在愤怒时学会克制冲动是一个人走向成熟的标志', translation: 'Học cách kiềm chế bốc đồng lúc tức giận là dấu hiệu một người trưởng thành.' },
      ],
    },
    summaryGuide: {
      points: ['Tâm trạng người mẹ: đau lòng nhưng buộc phải phạt khi con chạm lằn ranh nguyên tắc và ôm tâm lý cầu may.', 'Nguyên tắc kỷ luật: kiềm chế cảm xúc (克制), giữ chừng mực (分寸), không trút giận.', 'Mục đích: cảnh tỉnh sớm (警醒) để con không phải trả giá đắt khi bước ra xã hội.'],
      model: '做母亲的本想永远温和，但当孩子触碰原则红线且心存侥幸时，不得不采取严厉的惩罚。母亲强调，管教绝非宣泄坏情绪，而要克制冲动、掌握分寸。今天家庭给予及时的警醒，是为了让孩子懂得敬畏规则，避免将来在社会上付出更沉重的代价。',
    },
  },

  {
    id: 'lesson-9',
    number: 9,
    unit: 'Đơn nguyên 3: Giao tiếp & Nhân sinh',
    titleZh: '一生的承诺',
    titlePinyin: 'Yīshēng de chéngnuò',
    titleVi: 'Lời hứa cả đời',
    summaryVi: 'Giá trị của chữ tín (诚信) — một lời hứa dù nhỏ bé nhưng nếu giữ trọn suốt đời sẽ tạo nên nhân cách cao quý và niềm tin bền vững.',
    vocab: [
      { id: 'l9-v1', hanzi: '承诺', pinyin: 'chéng nuò', hanViet: 'Thừa nặc', pos: 'Động từ / Danh từ', meaning: 'Cam kết, hứa hẹn', collocations: ['兑现承诺', '郑重承诺', '信守承诺'], example: { zh: '既然许下了承诺，无论遇到多大困难都应当设法兑现。', vi: 'Đã đưa ra lời hứa thì dù gặp khó khăn lớn thế nào cũng nên tìm cách thực hiện.' } },
      { id: 'l9-v2', hanzi: '兑现', pinyin: 'duì xiàn', hanViet: 'Đoái hiện', pos: 'Động từ', meaning: 'Thực hiện lời hứa; đổi ra tiền mặt', collocations: ['兑现诺言', '兑现支票', '如期兑现'], example: { zh: '这家老字号凭借始终如一地兑现品质承诺，赢得了百年口碑。', vi: 'Thương hiệu lâu đời này nhờ luôn thực hiện đúng cam kết chất lượng đã giành được uy tín trăm năm.' } },
      { id: 'l9-v3', hanzi: '诚信', pinyin: 'chéng xìn', hanViet: 'Thành tín', pos: 'Danh từ / Tính từ', meaning: 'Trung thực, uy tín, giữ chữ tín', collocations: ['讲诚信', '诚实守信', '商业诚信'], example: { zh: '在商业社会里，诚信比一时的利润更加宝贵。', vi: 'Trong xã hội thương mại, chữ tín còn quý giá hơn lợi nhuận nhất thời.' } },
      { id: 'l9-v4', hanzi: '郑重', pinyin: 'zhèng zhòng', hanViet: 'Trịnh trọng', pos: 'Tính từ', meaning: 'Trang trọng, nghiêm túc, trịnh trọng', collocations: ['郑重声明', '郑重其事', '郑重托付'], example: { zh: '临终前，老人郑重地把那本珍藏的家谱交给了孙子。', vi: 'Trước lúc lâm chung, cụ ông trịnh trọng trao cuốn gia phả quý cho cháu trai.' } },
      { id: 'l9-v5', hanzi: '违背', pinyin: 'wéi bèi', hanViet: 'Vi bối', pos: 'Động từ', meaning: 'Làm trái, vi phạm (lời hứa, nguyên tắc, quy luật)', collocations: ['违背诺言', '违背良心', '违背规律'], example: { zh: '为了短期利益而违背合约精神，最终必然失去合作伙伴。', vi: 'Vì lợi ích ngắn hạn mà làm trái tinh thần hợp đồng, cuối cùng tất yếu mất đối tác.' } },
      { id: 'l9-v6', hanzi: '一诺千金', pinyin: 'yī nuò qiān jīn', hanViet: 'Nhất nặc thiên kim', pos: 'Thành ngữ', meaning: 'Một lời hứa đáng giá ngàn vàng (rất giữ chữ tín)', collocations: ['向来一诺千金'], example: { zh: '老林向来一诺千金，只要他答应的事，大家从来不用担心。', vi: 'Ông Lâm xưa nay một lời đáng ngàn vàng, hễ ông đã nhận lời thì mọi người chẳng bao giờ phải lo.' } },
    ],
    textParagraphs: [
      { zh: '中国古人常说“一诺千金”，意思是真正有担当的人，一旦郑重许下承诺，就会把它看得比黄金还重。在快节奏的现代社会里，轻率许诺的人很多，能够几十年如一日兑现诺言的人却格外可贵。', pinyin: 'Zhōngguó gǔrén cháng shuō "yīnuò qiānjīn", yìsi shì zhēnzhèng yǒu dāndāng de rén, yīdàn zhèngzhòng xǔxià chéngnuò, jiù huì bǎ tā kànde bǐ huángjīn hái zhòng.', vi: 'Người xưa ở Trung Quốc thường nói "nhất nặc thiên kim", nghĩa là người có trách nhiệm một khi đã trịnh trọng hứa hẹn sẽ coi trọng lời hứa hơn cả vàng. Trong xã hội hiện đại hối hả, người hứa suông thì nhiều nhưng người thực hiện trọn vẹn hàng chục năm lại vô cùng đáng quý.' },
      { zh: '人与人之间的信任就像一座精密的桥梁，建立起来需要漫长的时间，而一旦违背诚信，瞬间便会崩塌。因此，在开口答应别人之前务必量力而行；而既然答应了，就绝不找借口推脱，用行动守护一生的信誉。', pinyin: 'Rén yǔ rén zhījiān de xìnrèn jiù xiàng yī zuò jīngmì de qiáoliáng, jiànlì qǐlái xūyào màncháng de shíjiān, ér yīdàn wéibèi chéngxìn, shùnjiān biàn huì bēngtā.', vi: 'Niềm tin giữa người với người như một cây cầu tinh xảo, xây dựng mất rất nhiều thời gian nhưng một khi làm trái chữ tín sẽ sụp đổ trong chớp mắt. Vì vậy trước khi nhận lời cần lượng sức mình; đã hứa thì tuyệt đối không thoái thác.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 一旦...便/就... (yīdàn — một khi... thì liền...)', rule: 'Đặt ở vế giả thiết, nhấn mạnh nếu sự việc nào đó xảy ra (thường là điều quan trọng hoặc khó cứu vãn) thì sẽ dẫn đến kết quả lớn.', example: '信任一旦遭到破坏，想要重新修复便非常困难。' },
      { title: '2. Phân biệt 违背 (wéibèi) vs 违反 (wéifǎn)', rule: '违背: làm trái lời hứa, lương tâm, nguyên tắc, quy luật tự nhiên (trừu tượng). 违反: vi phạm pháp luật, kỷ luật, quy định cụ thể (违反法律/交通规则).', example: '不能违背做人的良心。/ 严禁违反交通法规。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l9-fb1', wordBank: ['承诺', '兑现', '郑重', '违背', '一诺千金'], sentence: '政府推出的惠民政策必须逐项落实，按时向百姓_____。', answer: '兑现', explanation: 'Thực hiện đúng lời hứa/chính sách đã đề ra → 兑现.' },
        { id: 'l9-fb2', wordBank: ['承诺', '兑现', '郑重', '违背', '一诺千金'], sentence: '任何企业的经营活动都不能_____诚实守信的基本商业伦理。', answer: '违背', explanation: 'Làm trái đạo đức/nguyên tắc kinh doanh → 违背.' },
      ],
      multipleChoice: [
        { id: 'l9-mc1', type: 'Chọn từ đúng (词语选择)', question: '他在业内素以_____著称，因此许多国际客户都愿意与他长期合作。', options: ['一诺千金', '忍无可忍', '半途而废', '敷衍了事'], answer: 0, explanation: 'Nổi tiếng giữ chữ tín như vàng → 一诺千金.' },
        { id: 'l9-mc2', type: 'Tìm câu sai (病句 — Đọc Phần 1)', question: 'Chọn 1 câu CÓ LỖI NGỮ PHÁP:', options: [
          '诚信是立身之本，也是企业基业长青的核心竞争力。',
          '既然郑重许下了诺言，就应当全力以赴去兑现。',
          '由于他屡次违背诚信，导致使合作伙伴纷纷取消了订单。',
          '在答应别人的请求之前，我们应当先衡量自己的能力。',
        ], answer: 2, explanation: 'Câu C dư thừa từ ngữ (成分赘余): "导致" và "使" cùng nghĩa "khiến cho", không dùng liền nhau "导致使".' },
      ],
      ordering: [
        { id: 'l9-ord1', chunks: ['在开口答应之前', '务必量力而行', '既然答应了', '就应当设法兑现'], answer: '在开口答应之前务必量力而行既然答应了就应当设法兑现', translation: 'Trước khi mở lời nhận lời nhất định phải lượng sức mình, đã hứa rồi thì phải tìm cách thực hiện.' },
      ],
    },
    summaryGuide: {
      points: ['Giá trị của "一诺千金" trong xã hội hiện đại.', 'Niềm tin khó xây dựng nhưng dễ sụp đổ nếu làm trái chữ tín (违背诚信).', 'Nguyên tắc: lượng sức trước khi hứa, đã hứa phải thực hiện trọn vẹn (兑现承诺).'],
      model: '古人崇尚“一诺千金”，在快节奏的今天，坚守承诺显得尤为珍贵。信任建立不易，但一旦违背诚信便会瞬间崩塌。因此，我们在许诺前应量力而行，一旦答应就要用实际行动兑现，守护一生的信誉。',
    },
  },

  {
    id: 'lesson-10',
    number: 10,
    unit: 'Đơn nguyên 3: Giao tiếp & Nhân sinh',
    titleZh: '最难开的门',
    titlePinyin: 'Zuì nán kāi de mén',
    titleVi: 'Cánh cửa khó mở nhất',
    summaryVi: 'Cánh cửa khó mở nhất không phải cửa sắt khóa chặt mà là "cánh cửa lòng" — vượt qua định kiến và tự ti để lắng nghe, thấu hiểu người khác.',
    vocab: [
      { id: 'l10-v1', hanzi: '偏见', pinyin: 'piān jiàn', hanViet: 'Thiên kiến', pos: 'Danh từ', meaning: 'Định kiến, cái nhìn phiến diện', collocations: ['消除偏见', '怀有偏见', '打破偏见'], example: { zh: '放下先入为主的偏见，你才能看到别人身上真正的闪光点。', vi: 'Gác lại định kiến có sẵn, bạn mới nhìn thấy điểm sáng thực sự ở người khác.' } },
      { id: 'l10-v2', hanzi: '隔阂', pinyin: 'gé hé', hanViet: 'Cách hạch', pos: 'Danh từ', meaning: 'Sự ngăn cách, hiểu lầm trong tình cảm', collocations: ['消除隔阂', '产生隔阂', '心理隔阂'], example: { zh: '一次坦诚的长谈，彻底消除了他们父子之间多年的隔阂。', vi: 'Một cuộc trò chuyện thẳng thắn đã xóa bỏ hoàn toàn khoảng cách nhiều năm giữa hai cha con họ.' } },
      { id: 'l10-v3', hanzi: '敞开', pinyin: 'chǎng kāi', hanViet: 'Sưởng khai', pos: 'Động từ', meaning: 'Mở rộng, cởi mở (tấm lòng, cánh cửa)', collocations: ['敞开心扉', '敞开大门'], example: { zh: '唯有主动敞开心扉，才能收获真诚而深厚的友谊。', vi: 'Chỉ khi chủ động mở lòng mới có thể gặt hái tình bạn chân thành sâu sắc.' } },
      { id: 'l10-v4', hanzi: '固执', pinyin: 'gù zhí', hanViet: 'Cố chấp', pos: 'Tính từ', meaning: 'Cố chấp, khăng khăng giữ ý mình', collocations: ['固执己见', '性格固执'], example: { zh: '如果总是固执己见，就很难听进团队成员的建设性意见。', vi: 'Nếu lúc nào cũng cố chấp giữ ý riêng thì rất khó nghe lọt ý kiến đóng góp của đồng đội.' } },
      { id: 'l10-v5', hanzi: '化解', pinyin: 'huà jiě', hanViet: 'Hóa giải', pos: 'Động từ', meaning: 'Hóa giải, xoa dịu (mâu thuẫn, hiểu lầm, khủng hoảng)', collocations: ['化解矛盾', '化解误会', '化解危机'], example: { zh: '一句真诚的道歉，往往能迅速化解积压已久的矛盾。', vi: 'Một lời xin lỗi chân thành thường có thể nhanh chóng hóa giải mâu thuẫn tích tụ lâu ngày.' } },
      { id: 'l10-v6', hanzi: '倾听', pinyin: 'qīng tīng', hanViet: 'Khuynh thính', pos: 'Động từ', meaning: 'Lắng nghe chăm chú', collocations: ['耐心倾听', '倾听心声'], example: { zh: '学会耐心倾听，是打开他人心门最有效的钥匙。', vi: 'Học cách kiên nhẫn lắng nghe là chiếc chìa khóa hiệu quả nhất để mở cửa lòng người khác.' } },
    ],
    textParagraphs: [
      { zh: '世上有各式各样的门，木门、铁门、密码门，只要找对钥匙总能打开。但世上最难开的门，其实是人与人之间的心门。它往往被偏见、傲慢或过去的误解紧紧锁住，在彼此之间筑起无形的隔阂。', pinyin: 'Shìshàng zuì nán kāi de mén, qíshí shì rén yǔ rén zhījiān de xīnmén. Tā wǎngwǎng bèi piānjiàn, àomàn huò wùjiě jǐnjǐn suǒzhù.', vi: 'Trên đời có đủ loại cửa gỗ, cửa sắt, cửa mật mã, tìm đúng chìa đều mở được. Nhưng cánh cửa khó mở nhất thực ra là cánh cửa lòng giữa người với người — nó thường bị khóa chặt bởi định kiến, kiêu ngạo hay hiểu lầm, tạo nên sự ngăn cách vô hình.' },
      { zh: '想要推开这扇门，靠争吵和固执己见永远无济于事。真正能化解隔阂的，是放下成见、耐心倾听对方的心声，并勇敢地先一步敞开心扉。当你释放出善意与尊重时，那扇紧闭的心门自然会为你缓缓打开。', pinyin: 'Zhēnzhèng néng huàjiě géhé de, shì fàngxià chéngjiàn, nàixīn qīngtīng duìfāng de xīnshēng, bìng yǒnggǎn de xiān yībù chǎngkāi xīnfēi.', vi: 'Muốn đẩy mở cánh cửa này, cãi vã và cố chấp mãi mãi vô ích. Điều thực sự hóa giải ngăn cách là buông bỏ thành kiến, kiên nhẫn lắng nghe tiếng lòng đối phương và dũng cảm mở lòng trước một bước.' },
    ],
    grammarNotes: [
      { title: '1. Thành ngữ 无济于事 (wújì yúshì — không giúp ích gì cho sự việc)', rule: 'Thường làm vị ngữ cuối câu, nhấn mạnh cách làm nào đó hoàn toàn không giải quyết được vấn đề.', example: '事已至此，光靠抱怨和后悔已经无济于事，不如抓紧想办法补救。' },
      { title: '2. Cụm từ cố định 敞开心扉 (chǎngkāi xīnfēi)', rule: 'Nghĩa là mở rộng cánh cửa tâm hồn, cởi mở chia sẻ suy nghĩ thật với người khác.', example: '在心理咨询师的耐心引导下，他终于敞开心扉说出了压抑多年的烦恼。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l10-fb1', wordBank: ['偏见', '隔阂', '敞开', '化解', '倾听'], sentence: '跨文化交流的最大障碍，往往源于彼此缺乏了解而产生的_____。', answer: '偏见', explanation: 'Định kiến nảy sinh do thiếu hiểu biết lẫn nhau → 偏见.' },
        { id: 'l10-fb2', wordBank: ['偏见', '隔阂', '敞开', '化解', '倾听'], sentence: '面对突如其来的公关危机，公司以透明坦诚的态度成功_____了公众质疑。', answer: '化解', explanation: 'Hóa giải nghi ngờ/khủng hoảng → 化解.' },
      ],
      multipleChoice: [
        { id: 'l10-mc1', type: 'Chọn từ đúng (词语选择)', question: '多年不见的老友重逢后促膝长谈，迅速消除了时间带来的心理_____。', options: ['隔阂', '承诺', '分寸', '逆境'], answer: 0, explanation: 'Xóa bỏ sự ngăn cách tâm lý → 消除心理隔阂.' },
        { id: 'l10-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '作者认为打开“心门”最有效的方法是什么？', options: ['坚持自己的观点说服对方', '放下偏见、耐心倾听并主动敞开心扉', '避免与他人产生深入交往', '等待对方先来向自己道歉'], answer: 1, explanation: 'Đoạn 2: buông bỏ thành kiến, kiên nhẫn lắng nghe và dũng cảm mở lòng trước.' },
      ],
      ordering: [
        { id: 'l10-ord1', chunks: ['学会耐心倾听', '是打开', '他人心门', '最有效的钥匙'], answer: '学会耐心倾听是打开他人心门最有效的钥匙', translation: 'Học cách kiên nhẫn lắng nghe là chiếc chìa khóa hiệu quả nhất để mở cửa lòng người khác.' },
      ],
    },
    summaryGuide: {
      points: ['Cánh cửa khó mở nhất là cửa lòng (心门), bị khóa bởi định kiến và hiểu lầm (偏见、隔阂).', 'Cãi vã và cố chấp không giải quyết được gì (无济于事).', 'Giải pháp: lắng nghe (倾听), chủ động mở lòng (敞开心扉) và trao đi sự tôn trọng.'],
      model: '世上最难开的门是人与人之间的心门，它常被偏见与误解锁住，形成无形的隔阂。争吵和固执己见无济于事，唯有放下成见、耐心倾听对方心声，并主动敞开心扉释放善意，才能真正化解矛盾、打开心门。',
    },
  },

  {
    id: 'lesson-11',
    number: 11,
    unit: 'Đơn nguyên 3: Giao tiếp & Nhân sinh',
    titleZh: '给自己留点儿遗憾',
    titlePinyin: 'Gěi zìjǐ liú diǎnr yíhàn',
    titleVi: 'Để lại cho mình chút tiếc nuối',
    summaryVi: 'Học cách chấp nhận sự không hoàn hảo: theo đuổi sự hoàn mỹ tuyệt đối dễ gây kiệt sức, còn chút tiếc nuối lại là động lực để tiến về phía trước.',
    vocab: [
      { id: 'l11-v1', hanzi: '遗憾', pinyin: 'yí hàn', hanViet: 'Di hận', pos: 'Danh từ / Tính từ', meaning: 'Tiếc nuối, điều đáng tiếc', collocations: ['留下遗憾', '弥补遗憾', '深感遗憾'], example: { zh: '人生本来就不可能十全十美，偶尔留点遗憾反而更真实。', vi: 'Cuộc đời vốn không thể thập toàn thập mỹ, thỉnh thoảng có chút tiếc nuối lại càng chân thực.' } },
      { id: 'l11-v2', hanzi: '苛求', pinyin: 'kē qiú', hanViet: 'Hà cầu', pos: 'Động từ', meaning: 'Đòi hỏi khắt khe, cầu toàn quá mức', collocations: ['过度苛求', '苛求完美', '不要苛求自己'], example: { zh: '对自己过度苛求完美，反而会让人在焦虑中停滞不前。', vi: 'Đòi hỏi hoàn hảo quá mức với bản thân lại khiến con người dậm chân tại chỗ trong lo âu.' } },
      { id: 'l11-v3', hanzi: '弥补', pinyin: 'mí bǔ', hanViet: 'Di bổ', pos: 'Động từ', meaning: 'Bù đắp, khắc phục (thiếu sót, tổn thất)', collocations: ['弥补不足', '弥补损失', '弥补遗憾'], example: { zh: '正因为意识到之前的疏漏，我们才更有动力在后续项目中弥补不足。', vi: 'Chính vì nhận ra sơ suất trước đó nên ta càng có động lực bù đắp thiếu sót ở dự án sau.' } },
      { id: 'l11-v4', hanzi: '十全十美', pinyin: 'shí quán shí měi', hanViet: 'Thập toàn thập mỹ', pos: 'Thành ngữ', meaning: 'Hoàn hảo không tì vết', collocations: ['追求十全十美'], example: { zh: '世上没有十全十美的方案，只能在权衡利弊后选择最优解。', vi: 'Trên đời không có phương án nào hoàn hảo tuyệt đối, chỉ có thể cân nhắc lợi hại rồi chọn giải pháp tối ưu.' } },
      { id: 'l11-v5', hanzi: '释怀', pinyin: 'shì huái', hanViet: 'Thích hoài', pos: 'Động từ', meaning: 'Buông bỏ được nỗi lòng, thanh thản nhẹ nhõm', collocations: ['难以释怀', '渐渐释怀', '彻底释怀'], example: { zh: '学会与过去的失误和解并渐渐释怀，才能轻装上阵。', vi: 'Học cách hòa giải với sai lầm quá khứ và dần buông bỏ mới có thể nhẹ nhàng bước tiếp.' } },
      { id: 'l11-v6', hanzi: '鞭策', pinyin: 'biān cè', hanViet: 'Tiên sách', pos: 'Động từ', meaning: 'Thúc đẩy, đốc thúc bản thân tiến bộ', collocations: ['不断鞭策自己', '一种鞭策'], example: { zh: '那次与金牌擦肩而过的遗憾，一直鞭策着她刻苦训练。', vi: 'Nỗi tiếc nuối lần hụt huy chương vàng ấy luôn thúc đẩy cô ấy tập luyện chăm chỉ.' } },
    ],
    textParagraphs: [
      { zh: '许多完美主义者凡事都追求十全十美，容不得半点瑕疵。可现实往往事与愿违，过度苛求完美不仅让人背负沉重的心理包袱，甚至会因害怕失败而迟迟不敢迈出第一步。', pinyin: 'Xǔduō wánměi zhǔyìzhě fánshì dōu zhuīqiú shíquán shíměi, róngbude bàndiǎn xiácī.', vi: 'Nhiều người cầu toàn làm gì cũng theo đuổi sự hoàn hảo tuyệt đối, không chấp nhận chút tì vết nào. Nhưng thực tế thường trái ý muốn, đòi hỏi quá khắt khe khiến ta gánh áp lực nặng nề, thậm chí sợ thất bại mà không dám bước bước đầu tiên.' },
      { zh: '其实，适度的遗憾并非人生的败笔，而是一种珍贵的留白。它让我们保持谦逊，看清自身需要弥补的短板，并化作不断鞭策自己向前的动力。懂得接纳不完美、对过往学会释怀，生命才会拥有更广阔的成长空间。', pinyin: 'Qíshí, shìdù de yíhàn bìngfēi rénshēng de bàibǐ, érshì yīzhǒng zhēnguì de liúbái.', vi: 'Thực ra chút tiếc nuối vừa phải không phải nét hỏng của đời người mà là khoảng trống quý giá. Nó giúp ta khiêm tốn, thấy rõ điểm yếu cần bù đắp và hóa thành động lực thúc đẩy bản thân tiến lên.' },
    ],
    grammarNotes: [
      { title: '1. Thành ngữ 事与愿违 (shì yǔ yuàn wéi)', rule: 'Sự việc diễn biến trái ngược với mong muốn ban đầu.', example: '他本想早点出发避开堵车，结果事与愿违，半路遇上了修路。' },
      { title: '2. Động từ 弥补 (míbǔ) vs 补偿 (bǔcháng)', rule: '弥补: bù đắp thiếu sót, lỗi lầm, tiếc nuối, thâm hụt. 补偿: bồi thường thiệt hại về vật chất/tinh thần cho người khác.', example: '努力学习以弥补基础薄弱的不足。/ 公司按规定给予受影响客户经济补偿。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l11-fb1', wordBank: ['苛求', '弥补', '十全十美', '释怀', '鞭策'], sentence: '任何新技术的初期版本都很难做到_____，需要在实际应用中持续迭代。', answer: '十全十美', explanation: 'Khó đạt mức hoàn hảo tuyệt đối → 十全十美.' },
        { id: 'l11-fb2', wordBank: ['苛求', '弥补', '十全十美', '释怀', '鞭策'], sentence: '虽然那次比赛没能夺冠，但这段经历一直_____着团队不断突破极限。', answer: '鞭策', explanation: 'Thúc đẩy đội ngũ không ngừng bứt phá → 鞭策.' },
      ],
      multipleChoice: [
        { id: 'l11-mc1', type: 'Chọn từ đúng (词语选择)', question: '我们应当正视自己的局限性，不要总是过分_____自己做到面面俱到。', options: ['苛求', '兑现', '倾听', '遵守'], answer: 0, explanation: 'Đòi hỏi quá khắt khe với bản thân → 苛求.' },
        { id: 'l11-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '文章认为“适度的遗憾”有什么积极意义？', options: ['让人彻底放弃追求目标', '让人看清短板并化作不断鞭策自己的动力', '证明一个人完全没有能力', '让人更加害怕尝试新事物'], answer: 1, explanation: 'Đoạn 2: giúp giữ sự khiêm tốn, nhìn rõ thiếu sót cần bù đắp và thúc đẩy bản thân tiến lên.' },
      ],
      ordering: [
        { id: 'l11-ord1', chunks: ['过度苛求完美', '不仅让人背负', '沉重的心理包袱', '还容易止步不前'], answer: '过度苛求完美不仅让人背负沉重的心理包袱还容易止步不前', translation: 'Đòi hỏi hoàn hảo quá mức không chỉ khiến ta mang gánh nặng tâm lý mà còn dễ chững lại.' },
      ],
    },
    summaryGuide: {
      points: ['Tác hại của cầu toàn quá mức (苛求完美): áp lực tâm lý, sợ thất bại.', 'Ý nghĩa tích cực của tiếc nuối (遗憾): giữ sự khiêm tốn, nhận ra thiếu sót để bù đắp (弥补) và thúc đẩy tiến bộ (鞭策).', 'Kết luận: chấp nhận sự không hoàn hảo và học cách thanh thản buông bỏ (释怀).'],
      model: '过度追求十全十美往往会带来沉重的心理包袱，甚至让人因害怕失败而不敢迈步。其实，适度的遗憾是人生的留白，它提醒我们保持谦逊、看清短板并鞭策自己不断弥补进步。接纳不完美并学会释怀，生命才能获得更广阔的成长空间。',
    },
  },

  {
    id: 'lesson-12',
    number: 12,
    unit: 'Đơn nguyên 3: Giao tiếp & Nhân sinh',
    titleZh: '微笑的力量',
    titlePinyin: 'Wēixiào de lìliàng',
    titleVi: 'Sức mạnh của nụ cười',
    summaryVi: 'Nụ cười chân thành là ngôn ngữ chung của nhân loại — giúp xóa tan căng thẳng, truyền năng lượng tích cực và cải thiện sức khỏe tinh thần.',
    vocab: [
      { id: 'l12-v1', hanzi: '感染力', pinyin: 'gǎn rǎn lì', hanViet: 'Cảm nhiễm lực', pos: 'Danh từ', meaning: 'Sức truyền cảm, sức lan tỏa cảm xúc', collocations: ['极具感染力', '富有感染力'], example: { zh: '她发自内心的微笑极具感染力，瞬间拉近了与观众的距离。', vi: 'Nụ cười xuất phát từ trái tim của cô ấy có sức lan tỏa cực mạnh, lập tức kéo gần khoảng cách với khán giả.' } },
      { id: 'l12-v2', hanzi: '僵局', pinyin: 'jiāng jú', hanViet: 'Cương cục', pos: 'Danh từ', meaning: 'Thế bế tắc, tình trạng căng thẳng đóng băng', collocations: ['打破僵局', '陷入僵局'], example: { zh: '谈判一度陷入僵局，主持人一句幽默的话配以微笑瞬间缓和了气氛。', vi: 'Cuộc đàm phán có lúc rơi vào bế tắc, câu nói hài hước kèm nụ cười của người dẫn đã lập tức dịu không khí.' } },
      { id: 'l12-v3', hanzi: '缓解', pinyin: 'huǎn jiě', hanViet: 'Hoãn giải', pos: 'Động từ', meaning: 'Làm dịu đi, giảm bớt (áp lực, căng thẳng, đau đớn)', collocations: ['缓解压力', '缓解焦虑', '缓解紧张'], example: { zh: '医学研究表明，经常微笑能促进内啡肽分泌，有效缓解精神压力。', vi: 'Nghiên cứu y học cho thấy thường xuyên mỉm cười giúp tiết endorphin, giảm căng thẳng tinh thần hiệu quả.' } },
      { id: 'l12-v4', hanzi: '友善', pinyin: 'yǒu shàn', hanViet: 'Hữu thiện', pos: 'Tính từ', meaning: 'Thân thiện, hòa nhã, thiện chí', collocations: ['态度友善', '友善的微笑'], example: { zh: '向陌生人报以一个友善的微笑，或许就能点亮他一整天的心情。', vi: 'Trao cho người lạ một nụ cười thân thiện có lẽ sẽ thắp sáng tâm trạng cả ngày của họ.' } },
      { id: 'l12-v5', hanzi: '无形', pinyin: 'wú xíng', hanViet: 'Vô hình', pos: 'Tính từ', meaning: 'Vô hình, không nhìn thấy bằng mắt thường', collocations: ['无形的力量', '无形资产', '无形的压力'], example: { zh: '真诚的鼓励是一种无形的力量，能帮助身处低谷的人重拾信心。', vi: 'Lời khích lệ chân thành là sức mạnh vô hình giúp người đang ở đáy vực lấy lại niềm tin.' } },
    ],
    textParagraphs: [
      { zh: '微笑不需要花费任何成本，却蕴含着惊人的无形力量。在跨文化交流中，即使语言不通，一个友善而真诚的微笑也能瞬间传递善意，打破陌生人之间的防备与僵局。', pinyin: 'Wēixiào bù xūyào huāfèi rènhé chéngběn, què yùnhán zhe jīngrén de wúxíng lìliàng.', vi: 'Nụ cười chẳng tốn chi phí nào nhưng ẩn chứa sức mạnh vô hình đáng kinh ngạc. Trong giao tiếp đa văn hóa, dù bất đồng ngôn ngữ, một nụ cười thân thiện chân thành vẫn tức thì truyền tải thiện chí và phá vỡ thế bế tắc.' },
      { zh: '心理学研究还发现，微笑不仅极具感染力，能够温暖他人，更能反向调节自己的情绪状态，帮助大脑缓解焦虑与紧张。把微笑养成一种生活习惯，你会发现世界也在对你温柔以待。', pinyin: 'Xīnlǐxué yánjiū hái fāxiàn, wēixiào bùjǐn jùjì gǎnrǎnlì, gèng néng fǎnxiàng tiáojié zìjǐ de qíngxù zhuàngtài.', vi: 'Nghiên cứu tâm lý còn phát hiện nụ cười không chỉ có sức lan tỏa làm ấm lòng người khác mà còn điều chỉnh ngược lại cảm xúc bản thân, giúp não bộ giảm lo âu căng thẳng.' },
    ],
    grammarNotes: [
      { title: '1. Cụm động từ 打破僵局 (dǎpò jiāngjú)', rule: 'Phá vỡ thế bế tắc, khai thông tình thế căng thẳng.', example: '双方各退一步，终于打破了持续数月的谈判僵局。' },
      { title: '2. Cấu trúc 不仅...，更能... (không chỉ... mà còn có thể...)', rule: 'Biểu thị quan hệ tăng tiến, nhấn mạnh tác dụng sâu hơn ở vế sau.', example: '阅读不仅能增长见识，更能让人在浮躁中保持清醒。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l12-fb1', wordBank: ['感染力', '僵局', '缓解', '友善', '无形'], sentence: '这场演讲声情并茂、极具_____，赢得了全场经久不息的掌声。', answer: '感染力', explanation: 'Giàu sức truyền cảm → 极具感染力.' },
        { id: 'l12-fb2', wordBank: ['感染力', '僵局', '缓解', '友善', '无形'], sentence: '睡前听一段舒缓的轻音乐，有助于_____一天工作积累的疲劳。', answer: '缓解', explanation: 'Giảm bớt mệt mỏi → 缓解疲劳.' },
      ],
      multipleChoice: [
        { id: 'l12-mc1', type: 'Chọn từ đúng (词语选择)', question: '在会议气氛陷入_____时，项目经理主动提出了折中方案。', options: ['僵局', '细节', '底线', '榜样'], answer: 0, explanation: 'Rơi vào thế bế tắc → 陷入僵局.' },
        { id: 'l12-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '根据心理学研究，微笑对自己有什么好处？', options: ['可以立刻解决所有经济问题', '能够反向调节情绪，缓解焦虑与紧张', '能让人完全不需要睡眠', '可以替代专业医疗手段'], answer: 1, explanation: 'Đoạn 2: nụ cười giúp điều chỉnh ngược lại cảm xúc, giảm lo âu và căng thẳng.' },
      ],
      ordering: [
        { id: 'l12-ord1', chunks: ['一个友善的微笑', '能瞬间传递善意', '并打破', '陌生人之间的僵局'], answer: '一个友善的微笑能瞬间传递善意并打破陌生人之间的僵局', translation: 'Một nụ cười thân thiện có thể tức thì truyền thiện chí và phá vỡ sự ngại ngùng giữa người lạ.' },
      ],
    },
    summaryGuide: {
      points: ['Nụ cười không tốn chi phí nhưng mang sức mạnh vô hình (无形力量), vượt qua rào cản ngôn ngữ để phá vỡ bế tắc (打破僵局).', 'Tác dụng tâm lý: vừa lan tỏa ấm áp cho người khác (感染力), vừa giúp chính mình giảm lo âu (缓解焦虑).'],
      model: '微笑虽无需成本，却蕴含着巨大的无形力量。它不仅能跨越语言障碍传递善意、打破人际僵局，还极具感染力。心理学研究表明，微笑也能反向调节自身情绪，缓解焦虑与紧张，让生活变得更加温暖顺畅。',
    },
  },

  {
    id: 'lesson-13',
    number: 13,
    unit: 'Đơn nguyên 4: Khoa học & Tự nhiên',
    titleZh: '动物的智慧',
    titlePinyin: 'Dòngwù de zhìhuì',
    titleVi: 'Trí tuệ của loài vật',
    summaryVi: 'Khám phá khả năng sử dụng công cụ, hợp tác tập thể và thích nghi tuyệt vời của các loài động vật trong tự nhiên.',
    vocab: [
      { id: 'l13-v1', hanzi: '本能', pinyin: 'běn néng', hanViet: 'Bản năng', pos: 'Danh từ', meaning: 'Bản năng tự nhiên', collocations: ['生存本能', '出于本能', '动物本能'], example: { zh: '许多动物的迁徙行为并非临时起意，而是刻在基因里的生存本能。', vi: 'Hành vi di cư của nhiều loài vật không phải ngẫu hứng mà là bản năng sinh tồn khắc sâu trong gen.' } },
      { id: 'l13-v2', hanzi: '协作', pinyin: 'xié zuò', hanViet: 'Hiệp tác', pos: 'Động từ', meaning: 'Phối hợp, cộng tác ăn ý', collocations: ['分工协作', '团队协作', '密切协作'], example: { zh: '狼群通过高度默契的分工协作，能够捕获比自己体型大得多的猎物。', vi: 'Bầy sói nhờ phân công phối hợp ăn ý cao độ có thể săn được con mồi lớn hơn mình nhiều.' } },
      { id: 'l13-v3', hanzi: '进化', pinyin: 'jìn huà', hanViet: 'Tiến hóa', pos: 'Động từ', meaning: 'Tiến hóa', collocations: ['生物进化', '不断进化', '进化过程'], example: { zh: '经过数百万年的自然进化，深海生物发展出了独特的发光机制。', vi: 'Trải qua hàng triệu năm tiến hóa tự nhiên, sinh vật biển sâu phát triển cơ chế phát sáng độc đáo.' } },
      { id: 'l13-v4', hanzi: '惊叹', pinyin: 'jīng tàn', hanViet: 'Kinh thán', pos: 'Động từ', meaning: 'Kinh ngạc tán thưởng', collocations: ['令人惊叹', '赞叹不已、惊叹'], example: { zh: '乌鸦利用石子抬高水位喝水的实验，令在场科学家深感惊叹。', vi: 'Thí nghiệm quạ dùng sỏi nâng mực nước để uống khiến các nhà khoa học kinh ngạc thán phục.' } },
      { id: 'l13-v5', hanzi: '栖息', pinyin: 'qī xī', hanViet: 'Thê tức', pos: 'Động từ', meaning: 'Cư trú, đậu nghỉ, sinh sống (động vật)', collocations: ['栖息地', '繁衍栖息'], example: { zh: '保护湿地就是守护无数候鸟赖以生存的栖息地。', vi: 'Bảo vệ vùng đất ngập nước chính là bảo vệ môi trường sinh sống của vô số loài chim di cư.' } },
    ],
    textParagraphs: [
      { zh: '长期以来，人类常以为只有自己懂得思考与制造工具。然而现代动物行为学研究不断刷新我们的认知：黑猩猩会挑选粗细合适的树枝钓白蚁，海獭会把石块垫在胸口砸开贝壳，乌鸦甚至能通过观察车流来压碎坚果。', pinyin: 'Chángqī yǐlái, rénlèi cháng yǐwéi zhǐyǒu zìjǐ dǒngde sīkǎo yǔ zhìzào gōngjù.', vi: 'Từ lâu con người thường nghĩ chỉ mình mới biết tư duy và chế tạo công cụ. Nhưng nghiên cứu tập tính học động vật hiện đại liên tục làm mới nhận thức: tinh tinh chọn cành cây câu mối, rái cá đặt đá lên ngực đập vỏ sò, quạ thậm chí tận dụng xe cộ để ép vỡ hạt cứng.' },
      { zh: '除了个体智慧，蚂蚁、蜜蜂和海豚所展现出的高效分工协作更令人惊叹。这些在漫长进化中锤炼出的生存本能与智慧，提醒人类应当怀着敬畏之心，保护野生动物及其栖息地。', pinyin: 'Chúle gètǐ zhìhuì, mǎyǐ, mìfēng hé hǎitún suǒ zhǎnxiàn chū de gāoxiào fēngōng xiézuò gèng lìngrén jīngtàn.', vi: 'Ngoài trí tuệ cá thể, khả năng phân công hợp tác hiệu quả cao của kiến, ong và cá heo càng khiến ta kinh ngạc. Trí tuệ sinh tồn rèn giũa qua quá trình tiến hóa lâu dài nhắc nhở con người cần trân trọng và bảo vệ động vật hoang dã cùng môi trường sống của chúng.' },
    ],
    grammarNotes: [
      { title: '1. Cụm từ 赖以生存 (làiyǐ shēngcún)', rule: 'Dựa vào (thứ gì đó) để tồn tại/sinh sống. Thường làm định ngữ đứng trước danh từ như 环境, 栖息地, 资源.', example: '森林是许多珍稀野生动物赖以生存的家园。' },
      { title: '2. Động từ 刷新 (shuāxīn — làm mới, phá vỡ kỷ lục/nhận thức)', rule: 'Dùng cho kỷ lục (刷新纪录) hoặc nhận thức (刷新认知).', example: '这项考古新发现彻底刷新了学界对古代航运史的认知。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l13-fb1', wordBank: ['本能', '协作', '进化', '惊叹', '栖息'], sentence: '这个大型工程的顺利完工，离不开各部门之间的高效沟通与密切_____。', answer: '协作', explanation: 'Phối hợp chặt chẽ giữa các phòng ban → 密切协作.' },
        { id: 'l13-fb2', wordBank: ['本能', '协作', '进化', '惊叹', '栖息'], sentence: '随着城市不断扩张，许多野生鸟类的天然_____地正在逐渐缩小。', answer: '栖息', explanation: 'Môi trường cư trú tự nhiên → 天然栖息地.' },
      ],
      multipleChoice: [
        { id: 'l13-mc1', type: 'Chọn từ đúng (词语选择)', question: '敦煌莫高窟壁画的精美程度，让每一位亲临现场的游客都_____不已。', options: ['惊叹', '争辩', '沉沦', '苛求'], answer: 0, explanation: 'Kinh ngạc tán thưởng không ngớt → 惊叹不已.' },
        { id: 'l13-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '文章列举黑猩猩、海獭和乌鸦的例子是为了说明什么？', options: ['动物的智力已经完全超过人类', '许多动物具备使用工具和解决问题的智慧', '这些动物都生活在海洋里', '动物只靠本能活动，没有任何学习能力'], answer: 1, explanation: 'Đoạn 1 nêu các ví dụ này để chứng minh nhiều loài vật biết dùng công cụ và giải quyết vấn đề thông minh.' },
      ],
      ordering: [
        { id: 'l13-ord1', chunks: ['保护湿地', '就是守护', '无数候鸟赖以生存的', '栖息地'], answer: '保护湿地就是守护无数候鸟赖以生存的栖息地', translation: 'Bảo vệ đất ngập nước chính là bảo vệ môi trường sinh sống của vô số chim di cư.' },
      ],
    },
    summaryGuide: {
      points: ['Phá vỡ định kiến chỉ con người biết dùng công cụ: ví dụ tinh tinh, rái cá, quạ.', 'Trí tuệ tập thể: phân công hợp tác (分工协作) của kiến, ong, cá heo.', 'Thông điệp: kính trọng thiên nhiên và bảo vệ môi trường sống (栖息地) của động vật hoang dã.'],
      model: '现代动物行为学研究刷新了人类对动物的认知：黑猩猩、海獭和乌鸦都懂得巧用工具觅食，而蚂蚁、蜜蜂与海豚的高效分工协作更是令人惊叹。这些在进化中形成的生存智慧提醒我们，应怀着敬畏之心保护野生动物及其栖息地。',
    },
  },
];
