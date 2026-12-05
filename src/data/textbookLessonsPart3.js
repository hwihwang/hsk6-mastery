// Giáo trình chuẩn HSK 6 Thượng — Bài 14 đến Bài 20 (Đơn nguyên 4 & 5)

export const TEXTBOOK_LESSONS_PART3 = [
  {
    id: 'lesson-14',
    number: 14,
    unit: 'Đơn nguyên 4: Khoa học & Tự nhiên',
    titleZh: '植物也会“说话”',
    titlePinyin: 'Zhíwù yě huì "shuōhuà"',
    titleVi: 'Thực vật cũng biết "nói chuyện"',
    summaryVi: 'Khám phá cách cây cối giao tiếp với nhau thông qua tín hiệu hóa học trong không khí và mạng lưới nấm dưới lòng đất.',
    vocab: [
      { id: 'l14-v1', hanzi: '释放', pinyin: 'shì fàng', hanViet: 'Thích phóng', pos: 'Động từ', meaning: 'Giải phóng, phát ra (khí, tín hiệu, năng lượng, áp lực)', collocations: ['释放信号', '释放压力', '释放能量'], example: { zh: '当叶片遭到害虫啃食时，某些植物会向空气中释放特殊的化学信号。', vi: 'Khi lá bị sâu cắn, một số loài cây sẽ giải phóng tín hiệu hóa học đặc biệt vào không khí.' } },
      { id: 'l14-v2', hanzi: '预警', pinyin: 'yù jǐng', hanViet: 'Dự cảnh', pos: 'Động từ / Danh từ', meaning: 'Cảnh báo sớm', collocations: ['发出预警', '气象预警', '预警机制'], example: { zh: '邻近的树木接收到预警信息后，会立刻分泌苦涩物质防御害虫。', vi: 'Các cây lân cận sau khi nhận tin cảnh báo sớm sẽ lập tức tiết chất đắng để phòng vệ sâu bệnh.' } },
      { id: 'l14-v3', hanzi: '奥秘', pinyin: 'ào mì', hanViet: 'Áo bí', pos: 'Danh từ', meaning: 'Điều bí ẩn, huyền bí (của tự nhiên, vũ trụ)', collocations: ['探索奥秘', '揭开奥秘', '自然奥秘'], example: { zh: '随着科研手段不断进步，人类正在逐步揭开植物交流的奥秘。', vi: 'Cùng với sự tiến bộ của phương tiện nghiên cứu, con người đang dần giải mã bí ẩn giao tiếp của thực vật.' } },
      { id: 'l14-v4', hanzi: '微妙', pinyin: 'wēi miào', hanViet: 'Vi diệu', pos: 'Tính từ', meaning: 'Tinh tế, vi diệu, nhạy cảm khó nắm bắt', collocations: ['微妙的变化', '关系微妙', '微妙平衡'], example: { zh: '森林生态系统内部存在着极其复杂而微妙的共生关系。', vi: 'Bên trong hệ sinh thái rừng tồn tại mối quan hệ cộng sinh cực kỳ phức tạp và vi diệu.' } },
      { id: 'l14-v5', hanzi: '抵御', pinyin: 'dǐ yù', hanViet: 'Để ngự', pos: 'Động từ', meaning: 'Chống chọi, phòng chống (kẻ địch, bệnh tật, thiên tai)', collocations: ['抵御寒风', '抵御侵害', '抵御风险'], example: { zh: '根系相连的树木还能互相输送养分，共同抵御干旱的威胁。', vi: 'Những cây có bộ rễ liên kết còn có thể truyền chất dinh dưỡng cho nhau để cùng chống chọi hạn hán.' } },
    ],
    textParagraphs: [
      { zh: '在人们印象中，植物总是静默无声、被动生长的生命。然而科学家发现，植物其实拥有一套独特而精妙的“语言系统”。当一棵树遭到害虫袭击时，它会迅速向空气中释放挥发性化学物质，向周围同伴发出预警。', pinyin: 'Kēxuéjiā fāxiàn, zhíwù qíshí yōngyǒu yī tào dútè ér jīngmiào de "yǔyán xìtǒng".', vi: 'Trong ấn tượng của mọi người, thực vật luôn im lặng và phát triển thụ động. Nhưng các nhà khoa học phát hiện thực vật sở hữu hệ thống "ngôn ngữ" độc đáo: khi một cây bị sâu tấn công, nó lập tức giải phóng chất hóa học bay hơi để phát tín hiệu cảnh báo cho đồng loại.' },
      { zh: '更令人称奇的是，森林地表之下还隐藏着由真菌丝编织而成的“地下互联网”。老树可以通过这张微妙的网络向幼苗输送碳水化合物，帮助整个森林共同抵御病虫害与极端气候。大自然的奥秘，远比我们想象的更加深邃。', pinyin: 'Sēnlín dìbiǎo zhīxià hái yǐncáng zhe yóu zhēnjūnsī biānzhī érchéng de "dìxià hùliánwǎng".', vi: 'Kỳ diệu hơn, dưới mặt đất rừng còn ẩn chứa "mạng internet ngầm" dệt từ sợi nấm. Cây cổ thụ có thể truyền dưỡng chất cho cây non qua mạng lưới vi diệu này giúp cả khu rừng cùng chống chọi sâu bệnh và khí hậu khắc nghiệt.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 由...编织而成 / 由...组成 (được tạo nên bởi...)', rule: 'Dùng trong văn khoa học phổ thông HSK 6 để giải thích cấu tạo sự vật.', example: '这座生态公园由湿地、林地和观鸟区三部分组成。' },
      { title: '2. Phân biệt 抵御 (dǐyù) vs 抵抗 (dǐkàng)', rule: '抵御: thiên về phòng thủ, che chắn chống lại thiên tai, dịch bệnh, rủi ro (抵御风险/严寒). 抵抗: chống trả lại lực lượng tấn công hoặc sự xâm lược.', example: '多穿衣服以抵御严寒。/ 增强免疫力有助于抵抗病毒。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l14-fb1', wordBank: ['释放', '预警', '奥秘', '微妙', '抵御'], sentence: '气象台已提前发布了暴雨红色_____，提醒市民尽量减少外出。', answer: '预警', explanation: 'Phát cảnh báo đỏ mưa bão → 发布预警.' },
        { id: 'l14-fb2', wordBank: ['释放', '预警', '奥秘', '微妙', '抵御'], sentence: '适量运动不仅能强身健体，也是现代人_____工作压力的好方法。', answer: '释放', explanation: 'Giải tỏa áp lực công việc → 释放压力.' },
      ],
      multipleChoice: [
        { id: 'l14-mc1', type: 'Chọn từ đúng (词语选择)', question: '天文学家借助新一代射电望远镜，不断探索遥远星系的_____。', options: ['奥秘', '僵局', '偏见', '分寸'], answer: 0, explanation: 'Khám phá bí ẩn của các thiên hà → 探索奥秘.' },
        { id: 'l14-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '树木在地下主要依靠什么向幼苗输送养分？', options: ['依靠人类铺设的灌溉管道', '依靠真菌丝编织而成的地下网络', '依靠空气中的雨水直接传播', '依靠小动物搬运树叶'], answer: 1, explanation: 'Đoạn 2: cây cổ thụ truyền dưỡng chất qua "mạng internet ngầm" tạo từ sợi nấm.' },
      ],
      ordering: [
        { id: 'l14-ord1', chunks: ['科学家正在', '逐步揭开', '植物之间', '互相交流的奥秘'], answer: '科学家正在逐步揭开植物之间互相交流的奥秘', translation: 'Các nhà khoa học đang từng bước giải mã bí ẩn giao tiếp giữa thực vật.' },
      ],
    },
    summaryGuide: {
      points: ['Thực vật không hề im lặng: khi bị sâu hại tấn công, cây giải phóng tín hiệu hóa học cảnh báo đồng loại (预警).', 'Mạng lưới sợi nấm dưới lòng đất giúp cây cổ thụ truyền dưỡng chất nuôi cây non và cùng chống chọi nghịch cảnh (抵御).'],
      model: '植物并非静默无声，它们拥有精妙的交流方式。当遭遇害虫袭击时，树木会向空气中释放化学信号向同伴预警；同时，森林地下的真菌网络还能让老树向幼苗输送养分，帮助整个森林共同抵御恶劣环境，展现了大自然深邃的奥秘。',
    },
  },

  {
    id: 'lesson-15',
    number: 15,
    unit: 'Đơn nguyên 4: Khoa học & Tự nhiên',
    titleZh: '气候与人类文明',
    titlePinyin: 'Qìhòu yǔ rénlèi wénmíng',
    titleVi: 'Khí hậu và nền văn minh nhân loại',
    summaryVi: 'Mối quan hệ chặt chẽ giữa biến đổi khí hậu với sự hưng suy của các nền văn minh cổ đại và trách nhiệm bảo vệ Trái Đất hôm nay.',
    vocab: [
      { id: 'l15-v1', hanzi: '演变', pinyin: 'yǎn biàn', hanViet: 'Diễn biến', pos: 'Động từ', meaning: 'Diễn biến, biến đổi qua thời gian dài', collocations: ['历史演变', '气候演变', '逐渐演变'], example: { zh: '气候的长期演变深刻影响了古代农业文明的分布格局。', vi: 'Sự biến đổi khí hậu lâu dài ảnh hưởng sâu sắc đến phân bố các nền văn minh nông nghiệp cổ đại.' } },
      { id: 'l15-v2', hanzi: '极端', pinyin: 'jí duān', hanViet: 'Cực đoan', pos: 'Tính từ / Danh từ', meaning: 'Cực đoan, khắc nghiệt tột độ', collocations: ['极端天气', '走向极端', '极端高温'], example: { zh: '近年来，全球范围内频发的极端高温天气引发了各国高度警惕。', vi: 'Những năm gần đây, thời tiết nắng nóng cực đoan xảy ra liên tiếp trên toàn cầu khiến các nước cảnh giác cao độ.' } },
      { id: 'l15-v3', hanzi: '遏制', pinyin: 'è zhì', hanViet: 'Át chế', pos: 'Động từ', meaning: 'Kiềm chế, ngăn chặn (xu hướng xấu)', collocations: ['有效遏制', '遏制变暖', '遏制蔓延'], example: { zh: '减少碳排放、推广清洁能源，是遏制全球变暖的必由之路。', vi: 'Giảm phát thải carbon và phổ biến năng lượng sạch là con đường tất yếu để ngăn chặn ấm lên toàn cầu.' } },
      { id: 'l15-v4', hanzi: '休戚相关', pinyin: 'xiū qī xiāng guān', hanViet: 'Hưu thích tương quan', pos: 'Thành ngữ', meaning: 'Gắn bó mật thiết, cùng chung vận mệnh vui buồn họa phúc', collocations: ['命运休戚相关'], example: { zh: '生态环境的兴衰与每一个人的切身利益都休戚相关。', vi: 'Sự hưng suy của môi trường sinh thái gắn bó mật thiết với lợi ích thiết thân của mỗi người.' } },
      { id: 'l15-v5', hanzi: '可持续', pinyin: 'kě chí xù', hanViet: 'Khả trì tục', pos: 'Tính từ', meaning: 'Bền vững, có thể duy trì lâu dài', collocations: ['可持续发展', '可持续利用'], example: { zh: '唯有坚持绿色可持续发展，人类文明才能薪火相传。', vi: 'Chỉ khi kiên trì phát triển xanh bền vững, văn minh nhân loại mới có thể truyền nối lâu dài.' } },
    ],
    textParagraphs: [
      { zh: '回望数千年人类史，气候的每一次重大演变都与文明的兴衰紧密相连。温暖湿润的气候曾孕育出灿烂的农业社会，而持续的干旱与严寒则多次引发饥荒与迁徙，甚至导致某些古城湮没在黄沙之中。', pinyin: 'Huíwàng shùqiān nián rénlèishǐ, qìhòu de měi yī cì zhòngdà yǎnbiàn dōu yǔ wénmíng de xīngshuāi jǐnmì xiānglián.', vi: 'Nhìn lại hàng nghìn năm lịch sử nhân loại, mỗi lần biến đổi khí hậu lớn đều gắn liền với sự hưng suy của văn minh. Khí hậu ấm ẩm từng nuôi dưỡng xã hội nông nghiệp rực rỡ, còn hạn hán và giá rét kéo dài nhiều lần gây nạn đói và di cư.' },
      { zh: '如今，面对频发的极端天气，世界各国比任何时候都更清楚：人类与自然休戚相关。加速能源转型、践行低碳生活，有效遏制全球变暖趋势，走可持续发展之路，是我们对子孙后代义不容辞的责任。', pinyin: 'Rújīn, miànduì pínfā de jíduān tiānqì, shìjiè gèguó dōu qīngchu: rénlèi yǔ zìrán xiūqī xiāngguān.', vi: 'Ngày nay, trước thời tiết cực đoan liên tiếp, các nước đều rõ con người và thiên nhiên chung một vận mệnh. Đẩy nhanh chuyển đổi năng lượng, sống ít carbon để ngăn chặn ấm lên toàn cầu là trách nhiệm không thể chối từ với thế hệ tương lai.' },
    ],
    grammarNotes: [
      { title: '1. Thành ngữ 休戚相关 (xiūqī xiāngguān)', rule: '休 là niềm vui/điều lành, 戚 là nỗi buồn/tai họa → dùng khi hai đối tượng có mối liên hệ sống còn, lợi hại gắn chặt với nhau.', example: '海洋生态的健康与沿海居民的生活休戚相关。' },
      { title: '2. Thành ngữ 义不容辞 (yì bù róng cí)', rule: 'Về đạo nghĩa không thể từ chối; trách nhiệm đương nhiên phải gánh vác.', example: '保护珍贵的文化遗产，是我们每个公民义不容辞的责任。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l15-fb1', wordBank: ['演变', '极端', '遏制', '休戚相关', '可持续'], sentence: '面对全球气候挑战，各国命运_____，单靠一国之力难以独自应对。', answer: '休戚相关', explanation: 'Vận mệnh các nước gắn bó mật thiết → 命运休戚相关.' },
        { id: 'l15-fb2', wordBank: ['演变', '极端', '遏制', '休戚相关', '可持续'], sentence: '必须采取更加有力的措施，才能有效_____土地沙漠化的蔓延势头。', answer: '遏制', explanation: 'Ngăn chặn đà lan rộng sa mạc hóa → 遏制蔓延.' },
      ],
      multipleChoice: [
        { id: 'l15-mc1', type: 'Chọn từ đúng (词语选择)', question: '这本书系统梳理了汉字从甲骨文到现代楷书的漫长_____过程。', options: ['演变', '释放', '克制', '兑现'], answer: 0, explanation: 'Quá trình diễn biến lịch sử lâu dài của chữ Hán → 演变过程.' },
        { id: 'l15-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '文章认为当今人类应对极端天气最根本的出路是什么？', options: ['等待气候自然恢复正常', '加速能源转型、践行低碳生活，坚持可持续发展', '完全停止一切工业生产', '向寒冷地区大规模迁移'], answer: 1, explanation: 'Đoạn 2 nêu rõ: chuyển đổi năng lượng, sống ít carbon, phát triển bền vững.' },
      ],
      ordering: [
        { id: 'l15-ord1', chunks: ['走可持续发展之路', '是我们对子孙后代', '义不容辞的', '共同责任'], answer: '走可持续发展之路是我们对子孙后代义不容辞的共同责任', translation: 'Đi theo con đường phát triển bền vững là trách nhiệm chung không thể chối từ với thế hệ sau.' },
      ],
    },
    summaryGuide: {
      points: ['Lịch sử: biến đổi khí hậu (气候演变) gắn liền với hưng suy của văn minh nhân loại.', 'Hiện tại: thời tiết cực đoan (极端天气) nhắc nhở con người và tự nhiên chung vận mệnh (休戚相关).', 'Giải pháp: chuyển đổi năng lượng, ngăn chặn ấm lên toàn cầu (遏制变暖) và phát triển bền vững (可持续发展).'],
      model: '纵观人类历史，气候演变与文明兴衰紧密相连。如今极端天气频发，提醒着我们人类与自然休戚相关。加速能源转型、践行低碳生活，有效遏制全球变暖并坚持可持续发展，是我们对子孙后代义不容辞的责任。',
    },
  },

  {
    id: 'lesson-16',
    number: 16,
    unit: 'Đơn nguyên 4: Khoa học & Tự nhiên',
    titleZh: '人工智能与未来生活',
    titlePinyin: 'Réngōng zhìnéng yǔ wèilái shēnghuó',
    titleVi: 'Trí tuệ nhân tạo và cuộc sống tương lai',
    summaryVi: 'Cơ hội đột phá và thách thức đạo đức khi AI đi sâu vào y tế, giáo dục và sản xuất — con người cần giữ vai trò làm chủ công nghệ.',
    vocab: [
      { id: 'l16-v1', hanzi: '颠覆', pinyin: 'diān fù', hanViet: 'Điên phúc', pos: 'Động từ', meaning: 'Đảo lộn, thay đổi mang tính cách mạng', collocations: ['颠覆传统', '颠覆性技术'], example: { zh: '人工智能正在以前所未有的速度颠覆传统的工作方式。', vi: 'AI đang đảo lộn phương thức làm việc truyền thống với tốc độ chưa từng có.' } },
      { id: 'l16-v2', hanzi: '赋能', pinyin: 'fù néng', hanViet: 'Phú năng', pos: 'Động từ', meaning: 'Trao quyền năng, tiếp thêm sức mạnh công nghệ', collocations: ['科技赋能', '赋能实体经济'], example: { zh: '大数据与算法正不断为精准医疗和个性化教育赋能。', vi: 'Dữ liệu lớn và thuật toán đang không ngừng tiếp sức cho y tế chính xác và giáo dục cá nhân hóa.' } },
      { id: 'l16-v3', hanzi: '隐私', pinyin: 'yǐn sī', hanViet: 'Ẩn tư', pos: 'Danh từ', meaning: 'Quyền riêng tư, thông tin cá nhân', collocations: ['保护隐私', '泄露隐私', '个人隐私'], example: { zh: '享受智能设备便利的同时，必须筑牢个人隐私保护防线。', vi: 'Song song với tận hưởng tiện ích thiết bị thông minh, phải xây vững hàng rào bảo vệ quyền riêng tư.' } },
      { id: 'l16-v4', hanzi: '驾驭', pinyin: 'jià yù', hanViet: 'Giá ngự', pos: 'Động từ', meaning: 'Làm chủ, điều khiển thành thạo', collocations: ['驾驭技术', '驾驭全局'], example: { zh: '未来职场最具竞争力的，是那些善于驾驭AI工具的复合型人才。', vi: 'Những người có sức cạnh tranh cao nhất tương lai là nhân tài đa năng giỏi làm chủ công cụ AI.' } },
      { id: 'l16-v5', hanzi: '取代', pinyin: 'qǔ dài', hanViet: 'Thủ đại', pos: 'Động từ', meaning: 'Thay thế', collocations: ['被机器取代', '难以取代'], example: { zh: '机器可以高效处理海量数据，却难以取代人类独有的共情与创造力。', vi: 'Máy móc có thể xử lý dữ liệu khổng lồ hiệu quả, nhưng khó thay thế sự thấu cảm và sáng tạo độc nhất của con người.' } },
    ],
    textParagraphs: [
      { zh: '从智能语音助手到辅助疾病诊断，人工智能正以惊人的速度融入日常生活的方方面面，为医疗、交通和教育等行业持续赋能，甚至颠覆了许多延续百年的传统工作模式。', pinyin: 'Réngōng zhìnéng zhèng yǐ jīngrén de sùdù róngrù rìcháng shēnghuó de fāngfāng miànmiàn.', vi: 'Từ trợ lý giọng nói đến hỗ trợ chẩn đoán bệnh, AI đang hòa nhập với tốc độ kinh ngạc vào mọi mặt đời sống, tiếp sức cho y tế, giao thông, giáo dục và đảo lộn nhiều mô hình làm việc trăm năm.' },
      { zh: '与此同时，数据隐私泄露与部分岗位被取代的担忧也随之而来。然而技术本身并无善恶，关键在于人类能否建立完善的伦理规范，始终以学习者的姿态驾驭技术，让科技真正服务于人的全面发展。', pinyin: 'Jìshù běnshēn bìngwú shàn\'è, guānjiàn zàiyú rénlèi néngfǒu jiànlì wánshàn de lúnlǐ guīfàn, shǐzhōng jiàyù jìshù.', vi: 'Đồng thời, nỗi lo rò rỉ quyền riêng tư và việc làm bị thay thế cũng xuất hiện. Tuy nhiên bản thân công nghệ không thiện không ác, cốt lõi là con người cần xây dựng quy chuẩn đạo đức hoàn thiện và luôn ở thế làm chủ công nghệ.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 随之而来 (suízhī érlái — kéo theo sau đó)', rule: 'Thường dùng khi nêu mặt trái hoặc hệ quả đi kèm với một sự phát triển mới.', example: '网购极大方便了生活，但过度包装造成的环保问题也随之而来。' },
      { title: '2. Động từ 驾驭 (jiàyù)', rule: 'Nghĩa gốc là điều khiển xe ngựa; nghĩa bóng HSK 6 là làm chủ tình huống phức tạp, công nghệ hoặc vai diễn khó.', example: '这位年轻导演成功驾驭了如此宏大的历史题材。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l16-fb1', wordBank: ['颠覆', '赋能', '隐私', '驾驭', '取代'], sentence: '新颁布的法规明确禁止手机应用在未经授权的情况下收集用户_____。', answer: '隐私', explanation: 'Thu thập thông tin riêng tư người dùng → 收集用户隐私.' },
        { id: 'l16-fb2', wordBank: ['颠覆', '赋能', '隐私', '驾驭', '取代'], sentence: '虽然线上会议很便捷，但面对面交流带来的信任感依然难以被完全_____。', answer: '取代', explanation: 'Khó bị thay thế hoàn toàn → 难以被取代.' },
      ],
      multipleChoice: [
        { id: 'l16-mc1', type: 'Chọn từ đúng (词语选择)', question: '面对日新月异的数字工具，只有持续学习才能主动_____技术，而不是被技术牵着走。', options: ['驾驭', '沉沦', '违背', '侥幸'], answer: 0, explanation: 'Chủ động làm chủ công nghệ → 驾驭技术.' },
        { id: 'l16-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '作者对人工智能未来发展的核心态度是什么？', options: ['主张全面禁止人工智能研发', '认为机器很快会彻底取代人类的一切能力', '肯定其赋能价值，同时强调完善伦理规范、由人类驾驭技术', '认为隐私问题完全无需担心'], answer: 2, explanation: 'Đoạn 2 khẳng định công nghệ không thiện ác, cần quy chuẩn đạo đức và con người làm chủ công nghệ.' },
      ],
      ordering: [
        { id: 'l16-ord1', chunks: ['机器虽然高效', '却难以取代', '人类独有的', '共情与创造力'], answer: '机器虽然高效却难以取代人类独有的共情与创造力', translation: 'Máy móc tuy hiệu quả nhưng khó thay thế sự thấu cảm và sáng tạo độc nhất của con người.' },
      ],
    },
    summaryGuide: {
      points: ['Tác động tích cực: AI tiếp sức (赋能) cho y tế, giáo dục và đổi mới mô hình làm việc (颠覆).', 'Thách thức đi kèm: rò rỉ quyền riêng tư (隐私) và lo ngại thay thế việc làm (取代).', 'Giải pháp: hoàn thiện quy chuẩn đạo đức và chủ động học hỏi để làm chủ công nghệ (驾驭技术).'],
      model: '人工智能正深度融入生活，为各行业持续赋能并颠覆传统模式，但隐私安全与岗位被取代的担忧也随之而来。技术本身并无善恶，只要人类完善伦理规范并持续学习以驾驭技术，就能让科技真正服务于人类发展。',
    },
  },

  {
    id: 'lesson-17',
    number: 17,
    unit: 'Đơn nguyên 5: Văn hóa & Xã hội',
    titleZh: '中国茶文化',
    titlePinyin: 'Zhōngguó chá wénhuà',
    titleVi: 'Văn hóa trà Trung Quốc',
    summaryVi: 'Từ thức uống giải khát đến nghệ thuật tu tâm dưỡng tính — hành trình hàng nghìn năm của trà đạo Trung Hoa và tinh thần "Hòa - Kính - Thanh - Tịch".',
    vocab: [
      { id: 'l17-v1', hanzi: '源远流长', pinyin: 'yuán yuǎn liú cháng', hanViet: 'Nguyên viễn lưu trường', pos: 'Thành ngữ', meaning: 'Nguồn xa dòng dài — lịch sử lâu đời, truyền thống bền vững', collocations: ['历史源远流长', '文化源远流长'], example: { zh: '中国茶文化源远流长，至今已有数千年的历史。', vi: 'Văn hóa trà Trung Quốc có lịch sử lâu đời, đến nay đã hàng nghìn năm.' } },
      { id: 'l17-v2', hanzi: '雅致', pinyin: 'yǎ zhì', hanViet: 'Nhã trí', pos: 'Tính từ', meaning: 'Thanh nhã, trang nhã, tinh tế', collocations: ['环境雅致', '布置雅致', '茶具雅致'], example: { zh: '这间隐匿在老巷深处的茶馆布置得古朴而雅致。', vi: 'Quán trà ẩn sâu trong con hẻm cổ này bài trí vừa cổ kính vừa thanh nhã.' } },
      { id: 'l17-v3', hanzi: '陶冶', pinyin: 'táo yě', hanViet: 'Đào dã', pos: 'Động từ', meaning: 'Hun đúc, bồi dưỡng (tâm hồn, tình cảm cao đẹp)', collocations: ['陶冶情操', '陶冶性情'], example: { zh: '品茶、书法与古典音乐都能帮助现代人沉淀浮躁、陶冶情操。', vi: 'Thưởng trà, thư pháp và nhạc cổ điển đều giúp người hiện đại lắng dịu sự xô bồ và bồi dưỡng tâm hồn.' } },
      { id: 'l17-v4', hanzi: '底蕴', pinyin: 'dǐ yùn', hanViet: 'Đế uẩn', pos: 'Danh từ', meaning: 'Bề dày nội hàm, chiều sâu văn hóa', collocations: ['深厚底蕴', '文化底蕴'], example: { zh: '小小的一片茶叶背后，承载着深厚的东方哲学底蕴。', vi: 'Đằng sau một lá trà nhỏ bé chứa đựng bề dày triết học phương Đông sâu sắc.' } },
      { id: 'l17-v5', hanzi: '待客', pinyin: 'dài kè', hanViet: 'Đãi khách', pos: 'Động từ', meaning: 'Tiếp đãi khách', collocations: ['以茶待客', '待客之道'], example: { zh: '“以茶待客”至今仍是许多中国家庭表达热情与尊重的传统礼仪。', vi: '"Dùng trà đãi khách" đến nay vẫn là lễ nghi truyền thống thể hiện sự hiếu khách của nhiều gia đình Trung Quốc.' } },
    ],
    textParagraphs: [
      { zh: '中国是茶的故乡，茶文化源远流长。从古代文人墨客在雅致的庭院中烹茶吟诗，到寻常百姓家“以茶待客”的朴素礼节，茶早已超越了普通饮品的范畴，融入了中华民族的精神血脉。', pinyin: 'Zhōngguó shì chá de gùxiāng, chá wénhuà yuányuǎn liúcháng.', vi: 'Trung Quốc là quê hương của trà với văn hóa trà lâu đời. Từ văn nhân cổ đại pha trà ngâm thơ trong sân vườn thanh nhã đến lễ nghi "dùng trà đãi khách" nhà thường dân, trà từ lâu đã vượt xa thức uống thông thường.' },
      { zh: '喝茶讲究的不仅是水温与茶具，更是一份淡泊宁静的心境。在快节奏的都市生活中，偶尔停下脚步泡一壶清茶，既能感受深厚的传统文化底蕴，也能在氤氲茶香中陶冶情操、找回内心的平和。', pinyin: 'Hēchá jiǎngjiu de bùjǐn shì shuǐwēn yǔ chájù, gèng shì yī fèn dànbó níngjìng de xīnjìng.', vi: 'Uống trà không chỉ cầu kỳ ở nhiệt độ nước và ấm chén mà còn ở tâm cảnh thanh tịnh. Giữa nhịp sống đô thị hối hả, thỉnh thoảng dừng lại pha một ấm trà thanh giúp cảm nhận chiều sâu văn hóa và bồi dưỡng tâm hồn bình an.' },
    ],
    grammarNotes: [
      { title: '1. Cụm từ cố định 陶冶情操 (táoyě qíngcāo)', rule: 'Bồi dưỡng tâm hồn, rèn giũa tình cảm cao đẹp (thường đi với nghệ thuật, âm nhạc, đọc sách, thưởng trà).', example: '多接触优秀艺术作品能够开阔眼界、陶冶情操。' },
      { title: '2. Thành ngữ 源远流长 (yuányuǎn liúcháng)', rule: 'Dùng miêu tả lịch sử, văn hóa, truyền thống lâu đời không đứt đoạn.', example: '中越两国在文化交流方面有着源远流长的历史渊源。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l17-fb1', wordBank: ['源远流长', '雅致', '陶冶', '底蕴', '待客'], sentence: '这座历史名城拥有极其深厚的文化_____，每一条老街都有动人的故事。', answer: '底蕴', explanation: 'Bề dày văn hóa sâu sắc → 深厚的文化底蕴.' },
        { id: 'l17-fb2', wordBank: ['源远流长', '雅致', '陶冶', '底蕴', '待客'], sentence: '闲暇时练习书法不仅能写一手好字，更能让人静心_____情操。', answer: '陶冶', explanation: 'Cụm cố định: 陶冶情操.' },
      ],
      multipleChoice: [
        { id: 'l17-mc1', type: 'Chọn từ đúng (词语选择)', question: '中医文化_____，在数千年的实践中积累了丰富的养生智慧。', options: ['源远流长', '斩钉截铁', '忍无可忍', '十全十美'], answer: 0, explanation: 'Lịch sử lâu đời, truyền thống bền vững → 源远流长.' },
        { id: 'l17-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '作者认为在现代都市生活中喝茶最重要的意义是什么？', options: ['必须购买最昂贵的茶具收藏', '在茶香中陶冶情操、找回内心的淡泊宁静', '喝茶能替代每天的体育锻炼', '只有老年人才适合喝茶'], answer: 1, explanation: 'Đoạn 2 nhấn mạnh giá trị tinh thần: bồi dưỡng tâm hồn, tìm lại sự bình yên nội tâm.' },
      ],
      ordering: [
        { id: 'l17-ord1', chunks: ['喝茶讲究的', '不仅是水温与茶具', '更是一份', '淡泊宁静的心境'], answer: '喝茶讲究的不仅是水温与茶具更是一份淡泊宁静的心境', translation: 'Uống trà cầu kỳ không chỉ ở nhiệt độ nước và trà cụ, mà còn ở tâm cảnh thanh tịnh.' },
      ],
    },
    summaryGuide: {
      points: ['Trung Quốc là quê hương trà với văn hóa lâu đời (源远流长), từ giới văn nhân đến lễ nghi đãi khách (以茶待客).', 'Thưởng trà coi trọng tâm cảnh thanh tịnh, giúp người hiện đại cảm nhận chiều sâu văn hóa (文化底蕴) và bồi dưỡng tâm hồn (陶冶情操).'],
      model: '中国茶文化源远流长，从古代文人雅集到百姓“以茶待客”，茶早已融入民族生活。品茶不仅讲究茶具与水温，更注重淡泊宁静的心境。在快节奏的现代社会里，品一壶清茶既能体会深厚的文化底蕴，又能陶冶情操、找回内心平和。',
    },
  },

  {
    id: 'lesson-18',
    number: 18,
    unit: 'Đơn nguyên 5: Văn hóa & Xã hội',
    titleZh: '非物质文化遗产的传承',
    titlePinyin: 'Fēi wùzhì wénhuà yíchǎn de chuánchéng',
    titleVi: 'Kế thừa di sản văn hóa phi vật thể',
    summaryVi: 'Làm thế nào để các nghề thủ công truyền thống như thêu, gốm, rối bóng không bị mai một mà tỏa sáng trong đời sống đương đại.',
    vocab: [
      { id: 'l18-v1', hanzi: '传承', pinyin: 'chuán chéng', hanViet: 'Truyền thừa', pos: 'Động từ', meaning: 'Kế thừa và truyền nối qua các thế hệ', collocations: ['文化传承', '非遗传承人', '薪火传承'], example: { zh: '如何让传统手工艺在年轻一代中得到传承，是当下亟待解决的课题。', vi: 'Làm sao để nghề thủ công truyền thống được kế thừa ở thế hệ trẻ là đề tài cấp thiết hiện nay.' } },
      { id: 'l18-v2', hanzi: '精湛', pinyin: 'jīng zhàn', hanViet: 'Tinh trạm', pos: 'Tính từ', meaning: 'Tinh xảo, điêu luyện bậc thầy', collocations: ['技艺精湛', '工艺精湛'], example: { zh: '苏绣大师凭借精湛的针法，把花鸟绣得宛如真品一般。', vi: 'Nghệ nhân thêu Tô Châu nhờ kỹ thuật mũi kim tinh xảo đã thêu hoa chim sống động như thật.' } },
      { id: 'l18-v3', hanzi: '濒临', pinyin: 'bīn lín', hanViet: 'Tân lâm', pos: 'Động từ', meaning: 'Đứng bên bờ vực, sắp rơi vào (tuyệt chủng, thất truyền)', collocations: ['濒临失传', '濒临灭绝', '濒临破产'], example: { zh: '由于学艺周期长、收入有限，一些古老剧种正濒临失传。', vi: 'Do thời gian học nghề dài và thu nhập hạn chế, một số loại hình kịch cổ đang đứng trước nguy cơ thất truyền.' } },
      { id: 'l18-v4', hanzi: '匠心', pinyin: 'jiàng xīn', hanViet: 'Tượng tâm', pos: 'Danh từ', meaning: 'Tâm huyết tinh xảo của người nghệ nhân', collocations: ['独具匠心', '匠心精神'], example: { zh: '每一件手工瓷器的诞生，都凝结着工匠数十年如一日的匠心。', vi: 'Sự ra đời của mỗi món đồ sứ thủ công đều kết tinh tâm huyết hàng chục năm của người nghệ nhân.' } },
      { id: 'l18-v5', hanzi: '焕发', pinyin: 'huàn fā', hanViet: 'Hoán phát', pos: 'Động từ', meaning: 'Tỏa sáng, bừng lên sức sống mới', collocations: ['焕发新生', '焕发活力', '容光焕发'], example: { zh: '将非遗元素融入现代文创设计，让古老技艺重新焕发了生机。', vi: 'Đưa yếu tố di sản vào thiết kế sáng tạo hiện đại giúp kỹ nghệ cổ xưa bừng lên sức sống mới.' } },
    ],
    textParagraphs: [
      { zh: '剪纸、刺绣、皮影戏、传统木雕……这些凝聚着先人智慧与精湛技艺的非物质文化遗产，是民族记忆的活化石。然而在工业化大生产的冲击下，不少耗时费力的老手艺因后继乏人而濒临失传。', pinyin: 'Zhèxiē níngjù zhe xiānrén zhìhuì yǔ jīngzhàn jìyì de fēiwùzhì wénhuà yíchǎn, shì mínzú jìyì de huó huàshí.', vi: 'Cắt giấy, thêu thùa, múa rối bóng, điêu khắc gỗ... những di sản phi vật thể kết tinh trí tuệ và tay nghề tinh xảo của tiền nhân là hóa thạch sống của ký ức dân tộc. Nhưng trước làn sóng công nghiệp hóa, nhiều nghề cổ đang có nguy cơ thất truyền vì thiếu người kế tục.' },
      { zh: '值得欣喜的是，近年来许多“90后”“00后”年轻传承人开始用短视频直播、跨界联名和现代审美，为传统匠心注入时尚表达。事实证明，只有走进当代人的日常生活，古老的非遗才能真正实现活态传承、焕发新生。', pinyin: 'Zhǐyǒu zǒujìn dāngdàirén de rìcháng shēnghuó, gǔlǎo de fēiyí cái néng zhēnzhèng shíxiàn huótài chuánchéng, huànfā xīnshēng.', vi: 'Đáng mừng là gần đây nhiều nghệ nhân trẻ 9x, 00x dùng video ngắn, hợp tác thương hiệu và thẩm mỹ hiện đại để thổi hơi thở mới vào tinh hoa thủ công. Chỉ khi bước vào đời sống đương đại, di sản cổ mới thực sự hồi sinh.' },
    ],
    grammarNotes: [
      { title: '1. Động từ 濒临 (bīnlín — bên bờ vực...)', rule: 'Luôn đi với tình trạng nguy hiểm/tiêu cực: 濒临失传 (sắp thất truyền), 濒临灭绝 (sắp tuyệt chủng), 濒临崩溃 (sắp sụp đổ).', example: '多方抢救措施让这种濒临灭绝的珍稀鸟类种群逐渐恢复。' },
      { title: '2. Thành ngữ 后继乏人 (hòujì fárén)', rule: 'Thiếu người kế tục, không có thế hệ sau nối nghiệp.', example: '为了改变传统戏曲后继乏人的现状，院校设立了专项奖学金。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l18-fb1', wordBank: ['传承', '精湛', '濒临', '匠心', '焕发'], sentence: '这位非遗老艺人的竹编手艺极其_____，作品曾多次在国际展览中获奖。', answer: '精湛', explanation: 'Tay nghề thủ công tinh xảo bậc thầy → 手艺精湛.' },
        { id: 'l18-fb2', wordBank: ['传承', '精湛', '濒临', '匠心', '焕发'], sentence: '通过引入数字互动体验，这座百年博物馆重新_____出迷人的时代光彩。', answer: '焕发', explanation: 'Bừng sáng sức sống mới → 焕发光彩 / 焕发新生.' },
      ],
      multipleChoice: [
        { id: 'l18-mc1', type: 'Chọn từ đúng (词语选择)', question: '这座桥梁的设计_____，既完美契合周边山水，又兼具极高的抗震性能。', options: ['独具匠心', '一诺千金', '依依不舍', '休戚相关'], answer: 0, explanation: 'Thiết kế tinh xảo giàu tâm huyết độc đáo → 独具匠心.' },
        { id: 'l18-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '文章认为古老非遗实现“活态传承”的关键是什么？', options: ['把所有作品锁进博物馆禁止触碰', '融入现代审美与当代日常生活，吸引年轻人参与', '禁止使用任何现代科技手段宣传', '只面向专业学者开放学习'], answer: 1, explanation: 'Đoạn 2: đưa vào đời sống đương đại, kết hợp thẩm mỹ mới và thế hệ trẻ để di sản hồi sinh.' },
      ],
      ordering: [
        { id: 'l18-ord1', chunks: ['只有走进', '当代人的日常生活', '古老的非遗才能', '真正焕发新生'], answer: '只有走进当代人的日常生活古老的非遗才能真正焕发新生', translation: 'Chỉ khi bước vào đời sống hàng ngày của người hiện đại, di sản cổ mới thực sự hồi sinh.' },
      ],
    },
    summaryGuide: {
      points: ['Thực trạng: nhiều di sản phi vật thể tinh xảo (精湛技艺) đang đứng trước nguy cơ thất truyền (濒临失传) vì thiếu người nối nghiệp.', 'Hướng đi mới: thế hệ trẻ dùng video ngắn, thiết kế hiện đại đưa tinh thần nghệ nhân (匠心) vào đời sống thường nhật giúp di sản hồi sinh (焕发新生).'],
      model: '剪纸、刺绣等非物质文化遗产凝结着精湛技艺，但在工业化冲击下不少老手艺濒临失传。近年来，年轻传承人借助短视频与现代设计，将传统匠心融入当代生活，使古老非遗实现活态传承、重新焕发新生。',
    },
  },

  {
    id: 'lesson-19',
    number: 19,
    unit: 'Đơn nguyên 5: Văn hóa & Xã hội',
    titleZh: '城市与慢节奏',
    titlePinyin: 'Chéngshì yǔ màn jiézòu',
    titleVi: 'Đô thị và nhịp sống chậm',
    summaryVi: 'Cách các thành phố hiện đại quy hoạch công viên, đường đi bộ và không gian công cộng để cân bằng giữa hiệu suất kinh tế và hạnh phúc cư dân.',
    vocab: [
      { id: 'l19-v1', hanzi: '喧嚣', pinyin: 'xuān xiāo', hanViet: 'Huyên hiêu', pos: 'Tính từ / Danh từ', meaning: 'Ồn ào, náo nhiệt, xô bồ', collocations: ['远离喧嚣', '都市喧嚣', '喧嚣的街道'], example: { zh: '周末走进城市森林公园，能让人暂时远离都市的喧嚣。', vi: 'Cuối tuần bước vào công viên rừng đô thị giúp ta tạm rời xa sự ồn ào xô bồ của phố thị.' } },
      { id: 'l19-v2', hanzi: '规划', pinyin: 'guī huà', hanViet: 'Quy hoạch', pos: 'Động từ / Danh từ', meaning: 'Quy hoạch, lập kế hoạch dài hạn', collocations: ['城市规划', '统筹规划', '职业规划'], example: { zh: '科学的城市规划应当优先考虑居民步行出行的便利与安全。', vi: 'Quy hoạch đô thị khoa học nên ưu tiên sự tiện lợi và an toàn cho người đi bộ.' } },
      { id: 'l19-v3', hanzi: '惬意', pinyin: 'qiè yì', hanViet: 'Khiếp ý', pos: 'Tính từ', meaning: 'Thư thái, dễ chịu, khoan khoái', collocations: ['十分惬意', '惬意时光'], example: { zh: '傍晚沿着河畔绿道慢跑吹风，实在是一件无比惬意的事。', vi: 'Chiều tối chạy bộ dọc tuyến đường xanh ven sông hóng gió quả thực vô cùng thư thái.' } },
      { id: 'l19-v4', hanzi: '宜居', pinyin: 'yí jū', hanViet: 'Nghi cư', pos: 'Tính từ', meaning: 'Đáng sống, thích hợp để cư trú', collocations: ['宜居城市', '生态环境宜居'], example: { zh: '衡量一座城市是否宜居，不仅看高楼大厦，更看公共绿地与生活温度。', vi: 'Đánh giá một thành phố có đáng sống không không chỉ nhìn nhà cao tầng mà còn ở mảng xanh và chất lượng sống.' } },
      { id: 'l19-v5', hanzi: '统筹', pinyin: 'tǒng chóu', hanViet: 'Thống trù', pos: 'Động từ', meaning: 'Hoạch định tổng thể, điều phối hài hòa', collocations: ['统筹兼顾', '统筹安排'], example: { zh: '现代都市治理需要统筹兼顾经济效率与市民的幸福感。', vi: 'Quản trị đô thị hiện đại cần điều phối hài hòa giữa hiệu suất kinh tế và cảm giác hạnh phúc của cư dân.' } },
    ],
    textParagraphs: [
      { zh: '高楼林立、车水马龙曾是人们对现代化大都市的标准想象。然而当人们整日奔波于喧嚣的街道与写字楼之间，越来越多的城市规划者开始反思：一座真正优秀的城市，是否也应该为市民保留“慢下来”的权利？', pinyin: 'Gāolóu línlì, chēshuǐ mǎlóng céng shì rénmen duì xiàndàihuà dàdūshì de biāozhǔn xiǎngxiàng.', vi: 'Nhà cao tầng san sát, xe cộ nườm nượp từng là hình dung chuẩn về siêu đô thị hiện đại. Nhưng khi con người tất bật suốt ngày giữa phố xá ồn ào, các nhà quy hoạch bắt đầu tự hỏi: một thành phố xuất sắc có nên giữ lại quyền "sống chậm" cho cư dân?' },
      { zh: '如今，“口袋公园”、滨水骑行道和社区共享书房正悄然出现在大街小巷。人们推开家门走上几分钟，就能在树荫下享受片刻惬意时光。统筹兼顾发展速度与生活温度，正让现代城市变得愈发宜居。', pinyin: 'Tǒngchóu jiāngù fāzhǎn sùdù yǔ shēnghuó wēndù, zhèng ràng xiàndài chéngshì biànde yùfā yíjū.', vi: 'Ngày nay, công viên bỏ túi, đường đạp xe ven sông và phòng đọc cộng đồng xuất hiện khắp ngõ phố. Chỉ đi bộ vài phút ra khỏi nhà đã có thể tận hưởng khoảnh khắc thư thái dưới tán cây — điều phối hài hòa tốc độ phát triển và chất lượng sống đang khiến đô thị ngày càng đáng sống.' },
    ],
    grammarNotes: [
      { title: '1. Thành ngữ 统筹兼顾 (tǒngchóu jiāngù)', rule: 'Hoạch định tổng thể và quan tâm đầy đủ đến mọi phương diện liên quan.', example: '制定年度预算时，必须统筹兼顾短期运转与长期研发投入。' },
      { title: '2. Phó từ 愈发 (yùfā — càng thêm, ngày càng)', rule: 'Tương đương 越发 / 越来越 nhưng mang sắc thái văn viết HSK 6 rất đẹp.', example: '经过多年生态修复，这片湖泊的水质变得愈发清澈。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l19-fb1', wordBank: ['喧嚣', '规划', '惬意', '宜居', '统筹'], sentence: '清晨在安静的露台上喝一杯热茶听鸟鸣，感觉格外_____。', answer: '惬意', explanation: 'Cảm giác thư thái khoan khoái → 格外惬意.' },
        { id: 'l19-fb2', wordBank: ['喧嚣', '规划', '惬意', '宜居', '统筹'], sentence: '得益于完善的公共交通和丰富的绿地，这座海滨城市连续多年获评全球最_____城市。', answer: '宜居', explanation: 'Thành phố đáng sống nhất → 最宜居城市.' },
      ],
      multipleChoice: [
        { id: 'l19-mc1', type: 'Chọn từ đúng (词语选择)', question: '在_____的城市中心，这座安静的小图书馆成了许多读者的精神避风港。', options: ['喧嚣', '雅致', '微妙', '极端'], answer: 0, explanation: 'Trung tâm thành phố ồn ào náo nhiệt → 喧嚣的城市中心.' },
        { id: 'l19-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '文章提到的“口袋公园”和滨水骑行道体现了城市规划的什么新趋势？', options: ['只追求修建更高的摩天大楼', '统筹兼顾发展速度与生活温度，打造更宜居的环境', '鼓励所有居民搬离城市去农村', '减少城市内部的公共休闲空间'], answer: 1, explanation: 'Đoạn 2: điều phối hài hòa tốc độ phát triển và chất lượng sống để đô thị đáng sống hơn.' },
      ],
      ordering: [
        { id: 'l19-ord1', chunks: ['统筹兼顾', '发展速度与生活温度', '正让现代城市', '变得愈发宜居'], answer: '统筹兼顾发展速度与生活温度正让现代城市变得愈发宜居', translation: 'Điều phối hài hòa tốc độ phát triển và chất lượng sống đang làm đô thị hiện đại ngày càng đáng sống.' },
      ],
    },
    summaryGuide: {
      points: ['Phản tư quy hoạch đô thị: không chỉ cần nhà cao tầng và tốc độ mà cần không gian sống chậm giữa phố xá ồn ào (喧嚣).', 'Giải pháp: công viên bỏ túi, đường đạp xe ven sông mang lại giây phút thư thái (惬意).', 'Mục tiêu: điều phối hài hòa (统筹兼顾) để thành phố ngày càng đáng sống (宜居).'],
      model: '现代化都市过去常以高楼和速度为标志，如今规划者开始反思如何为市民保留慢节奏空间。随着口袋公园、滨水绿道和社区书房的普及，居民在家门口就能享受惬意时光。统筹兼顾发展效率与生活温度，正让城市变得愈发宜居。',
    },
  },

  {
    id: 'lesson-20',
    number: 20,
    unit: 'Đơn nguyên 5: Văn hóa & Xã hội',
    titleZh: '终身学习的时代',
    titlePinyin: 'Zhōngshēn xuéxí de shídài',
    titleVi: 'Thời đại học tập suốt đời',
    summaryVi: 'Bài tổng kết Quyển 6 Thượng: trong kỷ nguyên tri thức đổi mới từng ngày, học tập không kết thúc sau khi tốt nghiệp mà là hành trình tự làm mới suốt đời.',
    vocab: [
      { id: 'l20-v1', hanzi: '迭代', pinyin: 'dié dài', hanViet: 'Điệt đại', pos: 'Động từ', meaning: 'Cập nhật thay thế liên tục, đổi mới vòng đời (công nghệ, tri thức)', collocations: ['快速迭代', '技术迭代', '知识迭代'], example: { zh: '在知识快速迭代的今天，停滞不前就意味着被时代淘汰。', vi: 'Trong thời đại tri thức đổi mới nhanh chóng hôm nay, dậm chân tại chỗ đồng nghĩa với bị đào thải.' } },
      { id: 'l20-v2', hanzi: '视野', pinyin: 'shì yě', hanViet: 'Thị dã', pos: 'Danh từ', meaning: 'Tầm nhìn, nhãn quan', collocations: ['拓宽视野', '国际视野', '开阔视野'], example: { zh: '跨领域阅读不仅能丰富知识储备，更能极大拓宽我们的思维视野。', vi: 'Đọc sách liên ngành không chỉ làm giàu vốn kiến thức mà còn mở rộng mạnh mẽ tầm nhìn tư duy.' } },
      { id: 'l20-v3', hanzi: '持之以恒', pinyin: 'chí zhī yǐ héng', hanViet: 'Trì chi dĩ hằng', pos: 'Thành ngữ', meaning: 'Kiên trì bền bỉ không ngừng nghỉ', collocations: ['持之以恒地学习', '贵在持之以恒'], example: { zh: '攻克HSK六级乃至掌握一门语言，最关键的品质莫过于持之以恒。', vi: 'Chinh phục HSK 6 cũng như làm chủ một ngôn ngữ, phẩm chất quan trọng nhất không gì hơn sự kiên trì bền bỉ.' } },
      { id: 'l20-v4', hanzi: '厚积薄发', pinyin: 'hòu jī bó fā', hanViet: 'Hậu tích bạc phát', pos: 'Thành ngữ', meaning: 'Tích lũy sâu dày rồi mới phát tiết tinh hoa (chuẩn bị kỹ lưỡng để bứt phá)', collocations: ['讲究厚积薄发'], example: { zh: '语言学习没有捷径，唯有日复一日地厚积薄发，才能实现质的飞跃。', vi: 'Học ngoại ngữ không có đường tắt, chỉ có tích lũy sâu dày ngày qua ngày mới đạt bước nhảy vọt về chất.' } },
      { id: 'l20-v5', hanzi: '充实', pinyin: 'chōng shí', hanViet: 'Sung thực', pos: 'Tính từ / Động từ', meaning: 'Phong phú, viên mãn; làm giàu thêm (kiến thức, nội tâm)', collocations: ['充实自己', '生活充实', '内容充实'], example: { zh: '保持对世界的好奇心，不断充实自己，人生的每一个阶段都会精彩纷呈。', vi: 'Giữ gìn trí tò mò với thế giới và không ngừng bồi đắp bản thân, mỗi giai đoạn cuộc đời đều sẽ rực rỡ.' } },
    ],
    textParagraphs: [
      { zh: '过去人们常说“十年寒窗”，以为拿到大学文凭便完成了学习使命。但在科技飞速发展、知识不断迭代的当代社会，毕业仅仅是人生课堂的新起点，终身学习已成为每个人的必然选择。', pinyin: 'Zài kējì fēisù fāzhǎn, zhīshi bùduàn diédài de dāngdài shèhuì, bìyè jǐnjǐn shì rénshēng kètáng de xīn qǐdiǎn.', vi: 'Trước đây người ta thường nghĩ lấy xong bằng đại học là hoàn thành việc học. Nhưng trong xã hội hiện đại tri thức liên tục đổi mới, tốt nghiệp chỉ là điểm khởi đầu mới, học tập suốt đời đã trở thành lựa chọn tất yếu.' },
      { zh: '真正的终身学习，并非为了应付考试，而是出于对世界永不熄灭的好奇心。无论是每天坚持阅读半小时，还是系统学习一门外语，只要秉持循序渐进、持之以恒的态度，日积月累、厚积薄发，就能不断拓宽视野、充实内心，从容拥抱充满未知的未来。', pinyin: 'Zhǐyào bǐngchí xúnxù jiànjìn, chízhī yǐhéng de tàidù, hòujī bófā, jiù néng bùduàn tuòkuān shìyě, chōngshí nèixīn.', vi: 'Học tập suốt đời thực sự không phải để đối phó thi cử mà xuất phát từ trí tò mò không tắt với thế giới. Dù là đọc sách 30 phút mỗi ngày hay học một ngoại ngữ, chỉ cần kiên trì bền bỉ, tích lũy sâu dày, ta sẽ không ngừng mở rộng tầm nhìn và tự tin đón chào tương lai.' },
    ],
    grammarNotes: [
      { title: '1. Cấu trúc 莫过于 (mò guò yú — không gì hơn là...)', rule: 'Dùng trong văn viết để nhấn mạnh điều đứng ở mức độ cao nhất/quan trọng nhất.', example: '人生最大的快乐，莫过于把热爱的事情做到极致。' },
      { title: '2. Thành ngữ 厚积薄发 (hòujī bófā)', rule: 'Nhấn mạnh quá trình tích lũy lâu dài, vững chắc trước khi đạt thành tựu lớn.', example: '他潜心研究十年才出版这部专著，堪称厚积薄发的典范。' },
    ],
    exercises: {
      fillBlank: [
        { id: 'l20-fb1', wordBank: ['迭代', '视野', '持之以恒', '厚积薄发', '充实'], sentence: '面对软件行业的高速_____，程序员必须保持敏锐的学习嗅觉。', answer: '迭代', explanation: 'Sự cập nhật đổi mới tốc độ cao của ngành phần mềm → 高速迭代.' },
        { id: 'l20-fb2', wordBank: ['迭代', '视野', '持之以恒', '厚积薄发', '充实'], sentence: '任何看似轻松的成功背后，其实都离不开长年累月的_____。', answer: '厚积薄发', explanation: 'Tích lũy lâu dài để bứt phá thành công → 厚积薄发.' },
      ],
      multipleChoice: [
        { id: 'l20-mc1', type: 'Chọn từ đúng (词语选择)', question: '培养一项好习惯并不难，难的是在无人督促的情况下_____地坚持下去。', options: ['持之以恒', '忍无可忍', '濒临失传', '敷衍了事'], answer: 0, explanation: 'Kiên trì bền bỉ lâu dài → 持之以恒.' },
        { id: 'l20-mc2', type: 'Đọc hiểu bài khóa (根据课文)', question: '根据文章，真正的终身学习应当源于什么？', options: ['为了频繁参加各种考证', '出于对世界永不熄灭的好奇心与自我充实的愿望', '因为学校强制要求毕业生返校', '为了炫耀自己的知识储备'], answer: 1, explanation: 'Đoạn 2: xuất phát từ trí tò mò với thế giới và mong muốn mở rộng tầm nhìn, bồi đắp nội tâm.' },
      ],
      ordering: [
        { id: 'l20-ord1', chunks: ['只要持之以恒', '不断充实自己', '就能从容拥抱', '充满未知的未来'], answer: '只要持之以恒不断充实自己就能从容拥抱充满未知的未来', translation: 'Chỉ cần kiên trì bền bỉ không ngừng bồi đắp bản thân, ta có thể điềm tĩnh đón chào tương lai.' },
      ],
    },
    summaryGuide: {
      points: ['Bối cảnh: tri thức đổi mới liên tục (快速迭代), tốt nghiệp chỉ là khởi đầu của học tập suốt đời.', 'Động lực: không phải thi cử mà là trí tò mò với thế giới.', 'Phương pháp: kiên trì bền bỉ (持之以恒), tích lũy sâu dày (厚积薄发) để mở rộng tầm nhìn (拓宽视野) và tự tin đón tương lai.'],
      model: '在知识快速迭代的当代社会，毕业只是人生的新起点，终身学习已成为必然选择。真正的终身学习源于对世界的好奇心。只要我们持之以恒、厚积薄发，就能不断拓宽视野、充实内心，从容迎接未来的挑战。',
    },
  },
];
