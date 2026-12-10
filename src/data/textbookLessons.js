// Tổng hợp trọn bộ 2 quyển Giáo trình chuẩn HSK 6 (HSK标准教程 6上 & 6下 — NXB Nhân Trí Việt)
// 40 bài học • 10 Chủ đề (Đơn nguyên) • Khớp 100% Mục lục, 综合注释, 词语辨析, 病句 & 篇章修辞

import { HSK6_SHANG_UNIT1 } from './hsk6ShangUnit1';
import { HSK6_SHANG_REST } from './hsk6ShangRest';
import { HSK6_XIA_PART1 } from './hsk6XiaPart1';
import { HSK6_XIA_PART2 } from './hsk6XiaPart2';

export const HSK6_BOOKS = [
  {
    id: 'shang',
    label: 'Quyển 6 Thượng (HSK 6上)',
    range: 'Bài 1 – 20',
    units: [
      'Tất cả 20 bài (6上)',
      'Chủ đề 1: Những việc nhỏ nhặt trong cuộc sống (生活点滴)',
      'Chủ đề 2: Không cam chịu tầm thường (不甘平庸)',
      'Chủ đề 3: Xã hội nhiều màu sắc (多彩社会)',
      'Chủ đề 4: Đi khắp thế giới (走遍天下)',
      'Chủ đề 5: Quê hương xinh đẹp (美丽家园)',
    ],
  },
  {
    id: 'xia',
    label: 'Quyển 6 Hạ (HSK 6下)',
    range: 'Bài 21 – 40',
    units: [
      'Tất cả 20 bài (6下)',
      'Chủ đề 6: Thế giới thú vị (趣味世界)',
      'Chủ đề 7: Đọc các tác phẩm kinh điển (经典阅读)',
      'Chủ đề 8: Khám phá bí mật cơ thể người (人体探秘)',
      'Chủ đề 9: Tinh thông kim cổ (古今博览)',
      'Chủ đề 10: Theo dấu các chủ đề nóng hổi (热点追踪)',
    ],
  },
];

export const TEXTBOOK_LESSONS = [
  ...HSK6_SHANG_UNIT1,
  ...HSK6_SHANG_REST,
  ...HSK6_XIA_PART1,
  ...HSK6_XIA_PART2,
];

export const TEXTBOOK_UNITS = [
  ...HSK6_BOOKS[0].units.slice(1),
  ...HSK6_BOOKS[1].units.slice(1),
];
