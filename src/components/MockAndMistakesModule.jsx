import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, Trash2, AlertTriangle } from 'lucide-react';
import { YUBING_QUESTIONS } from '../data/grammarYubing';
import { SYNONYMS_DATA } from '../data/synonyms';
import { VOCAB_DATA } from '../data/vocab';

function buildMockQuestions() {
  const list = [];
  // 4 Yubing questions
  YUBING_QUESTIONS.slice(0, 4).forEach((yb) => {
    list.push({
      id: `m-${yb.id}`,
      category: 'Đọc Phần 1 — Tìm câu sai (语病)',
      prompt: 'Chọn 1 câu CÓ LỖI NGỮ PHÁP:',
      options: yb.options,
      answer: yb.answer,
      explanation: yb.explanation,
    });
  });
  // 3 Synonym fill-in questions
  SYNONYMS_DATA.slice(0, 3).forEach((syn) => {
    list.push({
      id: `m-${syn.id}`,
      category: 'Đọc Phần 2 — Phân biệt từ cận nghĩa',
      prompt: syn.quiz.sentence,
      options: syn.quiz.options,
      answer: syn.quiz.answer,
      explanation: syn.quiz.explanation,
    });
  });
  // 3 Chengyu / Vocab meaning questions
  const chengyus = VOCAB_DATA.filter((w) => w.topic === 'Thành ngữ (成语)').slice(0, 3);
  chengyus.forEach((cy, idx) => {
    const others = VOCAB_DATA.filter((w) => w.topic === 'Thành ngữ (成语)' && w.id !== cy.id);
    const distractors = [others[idx % others.length], others[(idx + 2) % others.length], others[(idx + 4) % others.length]];
    const opts = [cy, ...distractors];
    const pos = (idx + 1) % 4;
    [opts[0], opts[pos]] = [opts[pos], opts[0]];
    list.push({
      id: `m-${cy.id}`,
      category: 'Thành ngữ HSK 6 (成语)',
      prompt: `Thành ngữ "${cy.hanzi}" (${cy.pinyin}) mang nghĩa nào sau đây?`,
      options: opts.map((o) => o.meaning),
      answer: pos,
      explanation: `${cy.hanzi} (${cy.hanViet}): ${cy.meaning}. VD: ${cy.example.zh}`,
    });
  });
  return list;
}

export default function MockAndMistakesModule({
  progress,
  onAddXp,
  onRecordMistake,
  onResolveMistake,
}) {
  const [subTab, setSubTab] = useState('mock'); // 'mock' | 'mistakes'
  const questions = useMemo(() => buildMockQuestions(), []);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(480); // 8 mins for 10 questions

  useEffect(() => {
    if (!started || finished) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [started, finished]);

  const startTest = () => {
    setStarted(true);
    setFinished(false);
    setQIdx(0);
    setAnswers({});
    setSecondsLeft(480);
  };

  const submitTest = () => {
    setFinished(true);
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) {
        correct += 1;
      } else {
        onRecordMistake({
          id: q.id,
          category: q.category,
          question: q.prompt,
          correctAnswer: q.options[q.answer],
          explanation: q.explanation,
        });
      }
    });
    onAddXp(correct * 10 + 20);
  };

  const score = questions.filter((q) => answers[q.id] === q.answer).length;
  const currentQ = questions[qIdx];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Thi thử nhanh & Sổ tay lỗi sai</h1>
          <p className="page-desc">
            Kiểm tra tổng hợp 10 câu chuẩn cấu trúc HSK 6 có bấm giờ và tự động gom lỗi sai để ôn trúng điểm yếu.
          </p>
        </div>

        <div className="tabs">
          <button className={`tab-btn ${subTab === 'mock' ? 'active' : ''}`} onClick={() => setSubTab('mock')}>
            Đề thi thử nhanh (10 câu)
          </button>
          <button className={`tab-btn ${subTab === 'mistakes' ? 'active' : ''}`} onClick={() => setSubTab('mistakes')}>
            Sổ tay lỗi sai ({progress.mistakes.length})
          </button>
        </div>
      </div>

      {/* TAB 1: MOCK TEST */}
      {subTab === 'mock' && (
        <div style={{ maxWidth: 820 }}>
          {!started ? (
            <div className="card" style={{ textAlign: 'center', padding: '44px 28px' }}>
              <Award size={44} color="var(--primary)" style={{ marginBottom: 12 }} />
              <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Bài kiểm tra nhanh năng lực HSK 6</h2>
              <p style={{ color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 22px', fontSize: 14.5 }}>
                Gồm <strong>10 câu hỏi tổng hợp</strong> (4 câu 语病 + 3 câu Từ cận nghĩa + 3 câu Thành ngữ) trong <strong>8 phút</strong>. Mọi câu làm sai sẽ tự động lưu vào Sổ tay lỗi sai.
              </p>
              <button className="btn btn-primary" onClick={startTest} style={{ padding: '12px 28px', fontSize: 15 }}>
                Bắt đầu làm bài ngay
              </button>
            </div>
          ) : !finished ? (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span className="tag tag-indigo">
                  Câu {qIdx + 1} / {questions.length} • {currentQ.category}
                </span>
                <span className="stat-pill fire">
                  <Clock size={14} /> {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
                </span>
              </div>

              <div className="zh" style={{ fontSize: 17.5, fontWeight: 700, marginBottom: 14 }}>
                {currentQ.prompt}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {currentQ.options.map((opt, idx) => {
                  const active = answers[currentQ.id] === idx;
                  return (
                    <button
                      key={idx}
                      className="option-btn"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                      style={{
                        borderColor: active ? 'var(--primary)' : undefined,
                        background: active ? 'var(--primary-soft)' : undefined,
                      }}
                    >
                      <span
                        className="option-letter"
                        style={active ? { background: 'var(--primary)', color: '#fff' } : undefined}
                      >
                        {['A', 'B', 'C', 'D'][idx]}
                      </span>
                      <span className="zh">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 20 }}>
                <button
                  className="btn btn-secondary"
                  disabled={qIdx === 0}
                  onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                >
                  Câu trước
                </button>
                {qIdx < questions.length - 1 ? (
                  <button className="btn btn-primary" onClick={() => setQIdx((i) => i + 1)}>
                    Câu tiếp theo
                  </button>
                ) : (
                  <button className="btn btn-jade" onClick={submitTest}>
                    Nộp bài & Chấm điểm
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card" style={{ textAlign: 'center', padding: 30 }}>
                <div style={{ fontSize: 42, fontWeight: 800, color: score >= 7 ? 'var(--jade)' : 'var(--primary)' }}>
                  {score} / {questions.length}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, marginTop: 4 }}>
                  {score >= 8
                    ? 'Xuất sắc! Bạn đã sẵn sàng chinh phục HSK 6!'
                    : score >= 6
                    ? 'Khá tốt! Hãy xem kỹ giải thích các câu sai để bứt phá.'
                    : 'Cần củng cố thêm 语病 và từ cận nghĩa — hãy ôn Sổ tay lỗi sai nhé!'}
                </div>
                <div style={{ marginTop: 14 }}>
                  <button className="btn btn-primary btn-sm" onClick={startTest}>
                    <RotateCcw size={15} /> Làm lại đề thi
                  </button>
                </div>
              </div>

              {questions.map((q, i) => {
                const userAns = answers[q.id];
                const ok = userAns === q.answer;
                return (
                  <div key={q.id} className="card" style={{ borderLeft: `4px solid ${ok ? 'var(--jade)' : 'var(--danger)'}` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span className="tag">{q.category}</span>
                      <span style={{ fontWeight: 700, fontSize: 13, color: ok ? 'var(--jade)' : 'var(--danger)' }}>
                        {ok ? 'Đúng ✓' : 'Sai ✗'}
                      </span>
                    </div>
                    <div className="zh" style={{ fontWeight: 700, marginBottom: 6 }}>
                      Câu {i + 1}: {q.prompt}
                    </div>
                    <div className="zh" style={{ fontSize: 14, color: 'var(--jade)', marginBottom: 4 }}>
                      Đáp án đúng: {['A', 'B', 'C', 'D'][q.answer]}. {q.options[q.answer]}
                    </div>
                    <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{q.explanation}</div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: MISTAKE NOTEBOOK */}
      {subTab === 'mistakes' && (
        <div>
          {progress.mistakes.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <CheckCircle2 size={40} color="var(--jade)" style={{ marginBottom: 10 }} />
              <h3 style={{ fontSize: 18, fontWeight: 800 }}>Sổ tay lỗi sai đang trống!</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14, marginTop: 6 }}>
                Khi bạn làm sai bất kỳ câu nào ở Từ vựng, Ngữ pháp 语病, Cận nghĩa, Đọc/Nghe hay Thi thử, hệ thống sẽ tự động lưu vào đây để ôn lại.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {progress.mistakes.map((m) => (
                <div key={m.id} className="card" style={{ borderLeft: '4px solid var(--primary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                    <span className="tag tag-primary">
                      <AlertTriangle size={12} /> {m.category}
                    </span>
                    <button className="btn btn-secondary btn-sm" onClick={() => onResolveMistake(m.id)}>
                      <Trash2 size={14} /> Đã hiểu, xóa khỏi sổ
                    </button>
                  </div>
                  <div className="zh" style={{ fontWeight: 700, fontSize: 15.5, marginBottom: 6 }}>
                    {m.question}
                  </div>
                  <div className="zh" style={{ fontSize: 14, color: 'var(--jade)', fontWeight: 600, marginBottom: 4 }}>
                    Đáp án chuẩn: {m.correctAnswer}
                  </div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{m.explanation}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
