import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  PenTool,
  Volume2,
  Square,
} from 'lucide-react';
import { READING_PASSAGES, WRITING_TASKS } from '../data/readingWriting';
import { countChineseChars } from '../utils/storage';
import { speakChinese, stopSpeaking } from '../utils/tts';

export default function ReadingWritingModule({ onAddXp, onRecordMistake, onUpdateStat }) {
  const [subTab, setSubTab] = useState('reading'); // 'reading' | 'writing'

  // Reading state
  const [passageIdx, setPassageIdx] = useState(0);
  const [showPinyin, setShowPinyin] = useState(false);
  const [showVi, setShowVi] = useState(false);
  const [readAnswers, setReadAnswers] = useState({});
  const [isReadingAudio, setIsReadingAudio] = useState(false);

  // Writing (缩写) state
  const [taskIdx, setTaskIdx] = useState(0);
  const [phase, setPhase] = useState('read'); // 'read' | 'write'
  const [timerSec, setTimerSec] = useState(600); // 10 min read timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [draft, setDraft] = useState('');
  const [checkedPoints, setCheckedPoints] = useState({});
  const [showModel, setShowModel] = useState(false);
  const [writingSubmitted, setWritingSubmitted] = useState(false);

  const passage = READING_PASSAGES[passageIdx];
  const writingTask = WRITING_TASKS[taskIdx];
  const charCount = countChineseChars(draft);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSec((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          setPhase('write');
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleToggleReadAudio = () => {
    if (isReadingAudio) {
      stopSpeaking();
      setIsReadingAudio(false);
      return;
    }
    const fullText = passage.paragraphs.map((p) => p.zh).join(' ');
    speakChinese(fullText, {
      rate: 0.92,
      onStart: () => setIsReadingAudio(true),
      onEnd: () => setIsReadingAudio(false),
      onError: () => setIsReadingAudio(false),
    });
  };

  const handleReadAnswer = (qIndex, optIndex) => {
    const key = `${passage.id}-${qIndex}`;
    if (readAnswers[key] !== undefined) return;
    setReadAnswers((prev) => ({ ...prev, [key]: optIndex }));
    const q = passage.questions[qIndex];
    const isCorrect = optIndex === q.answer;
    onUpdateStat('reading', isCorrect);
    if (isCorrect) {
      onAddXp(15);
    } else {
      onRecordMistake({
        id: `rd-${key}`,
        category: `Đọc hiểu (${passage.topic})`,
        question: q.q,
        correctAnswer: q.options[q.answer],
        explanation: q.explanation,
      });
    }
  };

  const handleCompleteWriting = () => {
    if (writingSubmitted) return;
    setWritingSubmitted(true);
    setShowModel(true);
    onAddXp(40);
    onUpdateStat('writing', true);
  };

  const switchWritingTask = (idx) => {
    setTaskIdx(idx);
    setPhase('read');
    setTimerSec(600);
    setTimerRunning(false);
    setDraft('');
    setCheckedPoints({});
    setShowModel(false);
    setWritingSubmitted(false);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Đọc hiểu & Viết tóm tắt HSK 6 (缩写)</h1>
          <p className="page-desc">
            Luyện đọc chuyên sâu kèm từ vựng Hán-Việt và thực hành bài thi Viết đặc trưng của HSK 6 (đọc 10 phút → tóm tắt ~400 chữ).
          </p>
        </div>

        <div className="tabs">
          <button className={`tab-btn ${subTab === 'reading' ? 'active' : ''}`} onClick={() => setSubTab('reading')}>
            Đọc hiểu (阅读)
          </button>
          <button className={`tab-btn ${subTab === 'writing' ? 'active' : ''}`} onClick={() => setSubTab('writing')}>
            Viết tóm tắt (缩写)
          </button>
        </div>
      </div>

      {/* TAB 1: READING */}
      {subTab === 'reading' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {READING_PASSAGES.map((p, i) => (
              <button
                key={p.id}
                onClick={() => {
                  stopSpeaking();
                  setIsReadingAudio(false);
                  setPassageIdx(i);
                }}
                className="btn btn-sm"
                style={{
                  background: i === passageIdx ? 'var(--primary)' : 'var(--surface)',
                  color: i === passageIdx ? '#fff' : 'var(--text-muted)',
                  borderColor: i === passageIdx ? 'var(--primary)' : 'var(--border)',
                }}
              >
                <BookOpen size={14} /> Bài đọc {i + 1}: {p.topic}
              </button>
            ))}
          </div>

          <div className="card">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div>
                <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                  <span className="tag tag-primary">{passage.topic}</span>
                  <span className="tag">{passage.readTime}</span>
                </div>
                <h2 className="zh-serif" style={{ fontSize: 22, fontWeight: 700 }}>
                  {passage.title}
                </h2>
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button className="btn btn-secondary btn-sm" onClick={handleToggleReadAudio}>
                  {isReadingAudio ? <Square size={14} /> : <Volume2 size={14} />}
                  {isReadingAudio ? 'Dừng đọc' : 'Nghe cả bài'}
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowPinyin((v) => !v)}>
                  {showPinyin ? <EyeOff size={14} /> : <Eye size={14} />} Pinyin
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setShowVi((v) => !v)}>
                  {showVi ? <EyeOff size={14} /> : <Eye size={14} />} Dịch Việt
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {passage.paragraphs.map((p, idx) => (
                <div key={idx} style={{ paddingBottom: 12, borderBottom: idx < passage.paragraphs.length - 1 ? '1px dashed var(--border)' : 'none' }}>
                  <p className="zh" style={{ fontSize: 17.5, lineHeight: 1.9, textIndent: '2em' }}>
                    {p.zh}
                  </p>
                  {showPinyin && (
                    <p style={{ fontSize: 13, color: 'var(--primary)', marginTop: 6, lineHeight: 1.6 }}>{p.pinyin}</p>
                  )}
                  {showVi && (
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 6, background: 'var(--bg-subtle)', padding: '10px 12px', borderRadius: 8 }}>
                      {p.vi}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Highlighted HSK 6 Glossary */}
            <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border)' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>
                Từ vựng đắt giá trong bài (bấm để nghe phát âm):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {passage.glossary.map((g) => (
                  <button
                    key={g.word}
                    onClick={() => speakChinese(g.word)}
                    style={{
                      textAlign: 'left',
                      background: 'var(--bg-subtle)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: '8px 12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <strong className="zh" style={{ fontSize: 15, color: 'var(--primary)' }}>
                        {g.word}
                      </strong>
                      <span style={{ fontSize: 12, color: 'var(--text-soft)' }}>{g.pinyin}</span>
                      <span className="tag tag-gold" style={{ fontSize: 11, padding: '1px 7px' }}>
                        {g.hanViet}
                      </span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{g.meaning}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reading Comprehension Questions */}
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 14 }}>Câu hỏi đọc hiểu</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {passage.questions.map((q, qIndex) => {
                const key = `${passage.id}-${qIndex}`;
                const chosen = readAnswers[key];
                return (
                  <div key={key}>
                    <div className="zh" style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>
                      {qIndex + 1}. {q.q}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {q.options.map((opt, optIdx) => {
                        let cls = 'option-btn';
                        if (chosen !== undefined) {
                          if (optIdx === q.answer) cls += ' correct';
                          else if (optIdx === chosen) cls += ' wrong';
                        }
                        return (
                          <button
                            key={optIdx}
                            className={cls}
                            disabled={chosen !== undefined}
                            onClick={() => handleReadAnswer(qIndex, optIdx)}
                          >
                            <span className="option-letter">{['A', 'B', 'C', 'D'][optIdx]}</span>
                            <span className="zh">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <div className={`explain-box ${chosen === q.answer ? '' : 'warn'}`}>
                        <strong>{chosen === q.answer ? 'Chính xác! +15 XP' : 'Chưa đúng!'}</strong> — {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WRITING SUMMARY (缩写) */}
      {subTab === 'writing' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {WRITING_TASKS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => switchWritingTask(i)}
                  className="btn btn-sm"
                  style={{
                    background: i === taskIdx ? 'var(--primary)' : 'var(--surface)',
                    color: i === taskIdx ? '#fff' : 'var(--text-muted)',
                    borderColor: i === taskIdx ? 'var(--primary)' : 'var(--border)',
                  }}
                >
                  <FileText size={14} /> Đề {i + 1}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span className="stat-pill">
                <Clock size={14} color="var(--primary)" /> {formatTime(timerSec)}
              </span>
              {phase === 'read' ? (
                <>
                  <button className="btn btn-secondary btn-sm" onClick={() => setTimerRunning((r) => !r)}>
                    {timerRunning ? 'Tạm dừng' : 'Bắt đầu đếm 10p'}
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setTimerRunning(false);
                      setPhase('write');
                    }}
                  >
                    <PenTool size={14} /> Chuyển sang viết tóm tắt
                  </button>
                </>
              ) : (
                <button className="btn btn-secondary btn-sm" onClick={() => setPhase('read')}>
                  Xem lại bài gốc
                </button>
              )}
            </div>
          </div>

          {phase === 'read' ? (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div>
                  <span className="tag tag-gold" style={{ marginBottom: 6 }}>
                    Bước 1/2: Đọc kỹ và ghi nhớ mạch truyện (10 phút chuẩn thi thật)
                  </span>
                  <h2 className="zh-serif" style={{ fontSize: 21, fontWeight: 700, marginTop: 4 }}>
                    {writingTask.title}
                  </h2>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => speakChinese(writingTask.sourceText, { rate: 0.95 })}
                >
                  <Volume2 size={14} /> Nghe bài
                </button>
              </div>
              <div
                className="zh"
                style={{
                  fontSize: 16.5,
                  lineHeight: 1.95,
                  whiteSpace: 'pre-line',
                  background: 'var(--bg-subtle)',
                  padding: '20px 22px',
                  borderRadius: 12,
                }}
              >
                {writingTask.sourceText}
              </div>
              <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setTimerRunning(false);
                    setPhase('write');
                  }}
                >
                  Đã nhớ ý chính — Bắt đầu viết tóm tắt 400 chữ
                </button>
              </div>
            </div>
          ) : (
            <div className="grid-2" style={{ alignItems: 'start' }}>
              {/* Writing Editor */}
              <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 800 }}>Bài tóm tắt của bạn</h3>
                  <span
                    className={`tag ${
                      charCount >= 300 && charCount <= 450
                        ? 'tag-jade'
                        : charCount > 450
                        ? 'tag-primary'
                        : 'tag-gold'
                    }`}
                  >
                    {charCount} / 400 chữ Hán
                  </span>
                </div>

                <div className="progress-track" style={{ marginBottom: 12 }}>
                  <div
                    className={`progress-fill ${charCount >= 300 && charCount <= 450 ? 'jade' : ''}`}
                    style={{ width: `${Math.min(100, Math.round((charCount / 400) * 100))}%` }}
                  />
                </div>

                <textarea
                  className="textarea zh"
                  placeholder="Nhập bài tóm tắt tiếng Trung của bạn tại đây (mục tiêu khoảng 350 – 420 chữ Hán, giữ đủ nhân vật, diễn biến và bài học)..."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, flexWrap: 'wrap', gap: 10 }}>
                  <span style={{ fontSize: 12.5, color: 'var(--text-soft)' }}>
                    Khung điểm tối ưu HSK 6: 320–430 chữ Hán, không nêu ý kiến cá nhân.
                  </span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => setShowModel((m) => !m)}>
                      {showModel ? 'Ẩn bài mẫu' : 'Xem bài mẫu'}
                    </button>
                    <button className="btn btn-jade btn-sm" onClick={handleCompleteWriting} disabled={charCount < 50}>
                      <CheckCircle2 size={15} /> {writingSubmitted ? 'Đã hoàn thành (+40 XP)' : 'Hoàn thành & Chấm đối chiếu'}
                    </button>
                  </div>
                </div>
              </div>

              {/* 5W1H Checklist & Model Answer */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="card">
                  <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>
                    Checklist 5 ý chính bắt buộc (tự tick khi đã viết đủ)
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {writingTask.checklist.map((pt, i) => (
                      <label
                        key={i}
                        style={{
                          display: 'flex',
                          gap: 10,
                          alignItems: 'flex-start',
                          fontSize: 13.5,
                          padding: '9px 10px',
                          borderRadius: 10,
                          background: checkedPoints[i] ? 'var(--jade-soft)' : 'var(--bg-subtle)',
                          cursor: 'pointer',
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={!!checkedPoints[i]}
                          onChange={() => setCheckedPoints((prev) => ({ ...prev, [i]: !prev[i] }))}
                          style={{ marginTop: 4 }}
                        />
                        <span>{pt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {showModel && (
                  <div className="card" style={{ borderColor: 'var(--jade)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                      <strong style={{ color: 'var(--jade)', fontSize: 15 }}>
                        Bài tóm tắt mẫu chuẩn ({countChineseChars(writingTask.modelSummary)} chữ Hán)
                      </strong>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => speakChinese(writingTask.modelSummary, { rate: 0.95 })}
                      >
                        <Volume2 size={14} /> Nghe mẫu
                      </button>
                    </div>
                    <div className="zh" style={{ fontSize: 15.5, lineHeight: 1.85, whiteSpace: 'pre-line' }}>
                      {writingTask.modelSummary}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
