import React from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  Headphones,
  PenTool,
  Scale,
  Sparkles,
  Target,
  TrendingUp,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { VOCAB_DATA } from '../data/vocab';
import { TEXTBOOK_LESSONS } from '../data/textbookLessons';

const TOTAL_VOCAB = [
  ...TEXTBOOK_LESSONS.flatMap((l) => l.vocab),
  ...VOCAB_DATA,
];

export default function Dashboard({ progress, onNavigate }) {
  const now = Date.now();
  const masteredCount = TOTAL_VOCAB.filter((w) => (progress.srs[w.id]?.level || 0) >= 2).length;
  const dueCount = TOTAL_VOCAB.filter((w) => {
    const item = progress.srs[w.id];
    return !item || item.nextReview <= now;
  }).length;

  const dailyPct = Math.min(100, Math.round((progress.dailyXp / progress.dailyGoal) * 100));
  const masteryPct = Math.round((masteredCount / TOTAL_VOCAB.length) * 100);

  const quickActions = [
    {
      id: 'textbook',
      title: 'Giáo trình chuẩn HSK 6 Thượng & Hạ (40 bài)',
      desc: `Bám sát 2 sách PDF chính thức: Quyển 6上 (Bài 1–20) & Quyển 6下 (Bài 21–40), đủ 生词, 课文, 注释, 词语辨析 & 练习`,
      badge: 'Học chính',
      icon: BookOpen,
      color: 'var(--primary)',
      bg: 'var(--primary-soft)',
    },
    {
      id: 'vocab',
      title: 'Ôn Flashcard SRS & Thành ngữ',
      desc: `${dueCount} từ vựng theo bài & thành ngữ đang chờ ôn tập lặp lại ngắt quãng`,
      badge: 'Nhớ siêu nhanh',
      icon: Brain,
      color: 'var(--indigo)',
      bg: 'var(--indigo-soft)',
    },
    {
      id: 'grammar',
      title: 'Săn lỗi câu sai (语病) & Cận nghĩa',
      desc: 'Luyện 6 dạng lỗi ngữ pháp kinh điển phần Đọc 1 & phân biệt từ dễ nhầm',
      badge: 'Tăng điểm nhanh',
      icon: Scale,
      color: 'var(--jade)',
      bg: 'var(--jade-soft)',
    },
    {
      id: 'listening',
      title: 'Luyện Nghe & Shadowing HSK 6',
      desc: 'Nghe bản tin chuẩn giọng Bắc Kinh tùy chỉnh tốc độ 0.75x – 1.15x',
      badge: 'Phản xạ nghe',
      icon: Headphones,
      color: 'var(--gold)',
      bg: 'var(--gold-soft)',
    },
  ];

  return (
    <div>
      {/* Hero Welcome Banner */}
      <div
        className="card"
        style={{
          background:
            'linear-gradient(135deg, var(--primary) 0%, #982714 100%)',
          color: '#fff',
          border: 'none',
          marginBottom: 22,
          padding: '28px 28px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 20, alignItems: 'center' }}>
          <div style={{ maxWidth: 620 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                background: 'rgba(255,255,255,0.18)',
                padding: '4px 12px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              <Sparkles size={14} /> Lộ trình tăng tốc HSK 6 — 循序渐进，厚积薄发
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.25, marginBottom: 8 }}>
              Chào mừng trở lại! Hôm nay bứt phá trình độ HSK 6 nhé.
            </h1>
            <p style={{ fontSize: 14, opacity: 0.92, lineHeight: 1.6 }}>
              Kết hợp ghi nhớ qua <strong>âm Hán-Việt + SRS</strong>, săn lỗi <strong>语病</strong> và luyện tóm tắt <strong>缩写 400 chữ</strong> mỗi ngày giúp bạn lên trình nhanh gấp 2 lần.
            </p>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.14)',
              backdropFilter: 'blur(6px)',
              borderRadius: 14,
              padding: '16px 20px',
              minWidth: 230,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
              <span>Mục tiêu hôm nay</span>
              <span>
                {progress.dailyXp} / {progress.dailyGoal} XP
              </span>
            </div>
            <div style={{ height: 9, background: 'rgba(255,255,255,0.25)', borderRadius: 999, overflow: 'hidden', marginBottom: 10 }}>
              <div
                style={{
                  width: `${dailyPct}%`,
                  height: '100%',
                  background: '#ffd166',
                  borderRadius: 999,
                  transition: 'width 0.35s ease',
                }}
              />
            </div>
            <button
              className="btn"
              onClick={() => onNavigate('textbook')}
              style={{
                width: '100%',
                background: '#fff',
                color: '#a72f19',
                fontWeight: 700,
                padding: '9px 14px',
              }}
            >
              Vào Giáo trình HSK 6 ngay <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Từ đã nắm vững</span>
            <CheckCircle2 size={18} color="var(--jade)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {masteredCount}
            <span style={{ fontSize: 14, color: 'var(--text-soft)', fontWeight: 500 }}> / {TOTAL_VOCAB.length}</span>
          </div>
          <div className="progress-track" style={{ marginTop: 10 }}>
            <div className="progress-fill jade" style={{ width: `${masteryPct}%` }} />
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Chuỗi ngày học</span>
            <Flame size={18} color="var(--primary)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            {progress.streak} <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-soft)' }}>ngày</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 6 }}>Duy trì đều đặn mỗi ngày 20 phút</div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Tổng điểm XP</span>
            <TrendingUp size={18} color="var(--gold)" />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{progress.xp}</div>
          <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 6 }}>
            Hạng hiện tại: <strong>{progress.xp >= 500 ? 'Cao thủ HSK 6' : progress.xp >= 200 ? 'Tăng tốc' : 'Khởi động'}</strong>
          </div>
        </div>

        <div className="card" style={{ cursor: 'pointer' }} onClick={() => onNavigate('mock')}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Sổ tay lỗi sai</span>
            <AlertCircle size={18} color={progress.mistakes.length > 0 ? 'var(--danger)' : 'var(--jade)'} />
          </div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>{progress.mistakes.length}</div>
          <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 6 }}>
            {progress.mistakes.length > 0 ? 'Bấm để ôn lại lỗi sai ngay →' : 'Tuyệt vời! Chưa có lỗi tồn đọng'}
          </div>
        </div>
      </div>

      {/* Study Modules Grid */}
      <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Target size={19} color="var(--primary)" /> Lộ trình luyện tập 4 kỹ năng HSK 6
      </h2>
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {quickActions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="card card-hover"
              style={{
                textAlign: 'left',
                display: 'flex',
                gap: 16,
                alignItems: 'flex-start',
                border: '1px solid var(--border)',
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: item.bg,
                  color: item.color,
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={24} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{item.title}</span>
                  <span className="tag" style={{ background: item.bg, color: item.color }}>
                    {item.badge}
                  </span>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* HSK 6 Exam Blueprint & Fast-Track Tips */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <BookOpen size={18} color="var(--jade)" />
          <h3 style={{ fontSize: 16, fontWeight: 800 }}>Bí quyết lên trình HSK 6 nhanh cho người Việt</h3>
        </div>
        <div className="grid-3">
          <div style={{ background: 'var(--bg-subtle)', padding: 15, borderRadius: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: 'var(--primary)' }}>
              1. Tận dụng triệt để âm Hán-Việt
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              80% từ vựng HSK 6 là từ ghép văn viết (VD: <strong>贯彻</strong> = Quán triệt, <strong>垄断</strong> = Lũng đoạn). Ghi nhớ theo cụm từ cố định (collocations) thay vì học từ rời.
            </p>
          </div>
          <div style={{ background: 'var(--bg-subtle)', padding: 15, borderRadius: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: 'var(--indigo)' }}>
              2. Đánh thẳng vào 语病 & 近义词
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Phần Đọc 1 (Tìm câu sai) và Đọc 2 (Điền từ) chiếm 40% thời gian làm bài. Nắm chắc 6 khuôn mẫu lỗi sai giúp bạn giải 1 câu trong 30 giây.
            </p>
          </div>
          <div style={{ background: 'var(--bg-subtle)', padding: 15, borderRadius: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: 'var(--jade)' }}>
              3. Viết tóm tắt 缩写 theo khung 5W1H
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Đừng cố học thuộc bài gốc 1000 chữ! Chỉ cần nhớ <strong>Nhân vật – Sự cố – Cao trào – Kết quả – Thông điệp</strong> rồi viết lại mạch lạc trong khoảng 350–420 chữ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
