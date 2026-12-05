import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Headphones, Play, Square, Volume2 } from 'lucide-react';
import { LISTENING_ITEMS } from '../data/listening';
import { speakChinese, stopSpeaking } from '../utils/tts';

const SPEEDS = [0.75, 0.9, 1.0, 1.15];

export default function ListeningModule({ onAddXp, onRecordMistake, onUpdateStat }) {
  const [idx, setIdx] = useState(0);
  const [rate, setRate] = useState(0.9);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [answers, setAnswers] = useState({});

  const item = LISTENING_ITEMS[idx];
  const chosen = answers[item.id];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handlePlayToggle = () => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      return;
    }
    speakChinese(item.transcript, {
      rate,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  };

  const handleSelect = (optIdx) => {
    if (chosen !== undefined) return;
    setAnswers((prev) => ({ ...prev, [item.id]: optIdx }));
    const isCorrect = optIdx === item.answer;
    onUpdateStat('listening', isCorrect);
    if (isCorrect) {
      onAddXp(15);
    } else {
      onRecordMistake({
        id: `ls-${item.id}`,
        category: 'Luyện nghe HSK 6',
        question: `${item.title}: ${item.question}`,
        correctAnswer: item.options[item.answer],
        explanation: item.explanation,
      });
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Luyện Nghe & Shadowing HSK 6</h1>
          <p className="page-desc">
            Nghe bản tin & đoạn văn học thuật HSK 6 không nhìn chữ trước, sau đó mở transcript để tập nhại giọng (Shadowing).
          </p>
        </div>
      </div>

      {/* Item Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {LISTENING_ITEMS.map((ls, i) => (
          <button
            key={ls.id}
            onClick={() => {
              stopSpeaking();
              setIsPlaying(false);
              setShowTranscript(false);
              setIdx(i);
            }}
            className="btn btn-sm"
            style={{
              background: i === idx ? 'var(--primary)' : 'var(--surface)',
              color: i === idx ? '#fff' : 'var(--text-muted)',
              borderColor: i === idx ? 'var(--primary)' : 'var(--border)',
            }}
          >
            <Headphones size={14} /> Bài nghe {i + 1}
          </button>
        ))}
      </div>

      <div className="card" style={{ maxWidth: 820 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div>
            <span className="tag tag-gold">{item.category}</span>
            <h2 style={{ fontSize: 19, fontWeight: 800, marginTop: 6 }}>{item.title}</h2>
          </div>
          <span className="tag">{item.duration}</span>
        </div>

        {/* Audio Player Bar */}
        <div
          style={{
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border)',
            borderRadius: 14,
            padding: '16px 18px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 14,
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn btn-primary" onClick={handlePlayToggle} style={{ minWidth: 145 }}>
              {isPlaying ? <Square size={16} /> : <Play size={16} />}
              {isPlaying ? 'Đang phát...' : 'Nghe bài đọc'}
            </button>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {isPlaying ? (
                <span style={{ color: 'var(--primary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Volume2 size={15} /> Giọng đọc tiếng Trung (zh-CN) • {rate}x
                </span>
              ) : (
                'Mẹo: Nghe 2 lần không mở chữ, lần 3 mở transcript đọc đuổi theo.'
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>Tốc độ:</span>
            {SPEEDS.map((sp) => (
              <button
                key={sp}
                onClick={() => setRate(sp)}
                className="btn btn-sm"
                style={{
                  padding: '4px 9px',
                  background: rate === sp ? 'var(--primary)' : 'var(--surface)',
                  color: rate === sp ? '#fff' : 'var(--text-muted)',
                  borderColor: rate === sp ? 'var(--primary)' : 'var(--border)',
                }}
              >
                {sp}x
              </button>
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="zh" style={{ fontSize: 17, fontWeight: 700, marginBottom: 12 }}>
          Câu hỏi: {item.question}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {item.options.map((opt, optIdx) => {
            let cls = 'option-btn';
            if (chosen !== undefined) {
              if (optIdx === item.answer) cls += ' correct';
              else if (optIdx === chosen) cls += ' wrong';
            }
            return (
              <button key={optIdx} className={cls} disabled={chosen !== undefined} onClick={() => handleSelect(optIdx)}>
                <span className="option-letter">{['A', 'B', 'C', 'D'][optIdx]}</span>
                <span className="zh">{opt}</span>
              </button>
            );
          })}
        </div>

        {chosen !== undefined && (
          <div className={`explain-box ${chosen === item.answer ? '' : 'warn'}`}>
            <strong>{chosen === item.answer ? 'Chuẩn xác! +15 XP' : 'Chưa đúng rồi!'}</strong> — {item.explanation}
          </div>
        )}

        {/* Toggle Transcript */}
        <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
          <button className="btn btn-secondary btn-sm" onClick={() => setShowTranscript((s) => !s)}>
            {showTranscript ? <EyeOff size={15} /> : <Eye size={15} />}
            {showTranscript ? 'Ẩn văn bản gốc (Transcript)' : 'Mở văn bản gốc & Bản dịch để Shadowing'}
          </button>

          {showTranscript && (
            <div style={{ marginTop: 14, background: 'var(--bg-subtle)', padding: 16, borderRadius: 12 }}>
              <p className="zh" style={{ fontSize: 16.5, lineHeight: 1.9, marginBottom: 10 }}>
                {item.transcript}
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--text-muted)', borderTop: '1px dashed var(--border)', paddingTop: 10 }}>
                <strong>Dịch nghĩa:</strong> {item.viTranscript}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
