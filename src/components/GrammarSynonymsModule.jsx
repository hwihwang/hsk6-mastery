import React, { useState } from 'react';
import { BookMarked, CheckCircle2, ChevronDown, ChevronUp, Scale, Volume2, XCircle } from 'lucide-react';
import { YUBING_QUESTIONS, YUBING_RULES } from '../data/grammarYubing';
import { SYNONYMS_DATA } from '../data/synonyms';
import { speakChinese } from '../utils/tts';

export default function GrammarSynonymsModule({ onAddXp, onRecordMistake, onUpdateStat }) {
  const [subTab, setSubTab] = useState('yubing'); // 'yubing' | 'synonyms'
  const [showRules, setShowRules] = useState(true);

  // Yubing drill state
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);

  // Synonym quiz state { [synId]: optionIndex }
  const [synAnswers, setSynAnswers] = useState({});

  const currentQ = YUBING_QUESTIONS[qIdx];

  const handleYubingSelect = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    const isCorrect = idx === currentQ.answer;
    onUpdateStat('yubing', isCorrect);
    if (isCorrect) {
      onAddXp(15);
    } else {
      onRecordMistake({
        id: `yb-${currentQ.id}`,
        category: `Ngữ pháp 语病 (${currentQ.errorType})`,
        question: `Tìm câu sai: "${currentQ.options[currentQ.answer]}"`,
        correctAnswer: `Đáp án ${['A', 'B', 'C', 'D'][currentQ.answer]}`,
        explanation: currentQ.explanation,
      });
    }
  };

  const handleSynQuiz = (syn, optIdx) => {
    if (synAnswers[syn.id] !== undefined) return;
    setSynAnswers((prev) => ({ ...prev, [syn.id]: optIdx }));
    const isCorrect = optIdx === syn.quiz.answer;
    onUpdateStat('synonym', isCorrect);
    if (isCorrect) {
      onAddXp(12);
    } else {
      onRecordMistake({
        id: `syn-${syn.id}`,
        category: `Từ cận nghĩa (${syn.pair.join(' vs ')})`,
        question: syn.quiz.sentence,
        correctAnswer: syn.quiz.options[syn.quiz.answer],
        explanation: syn.quiz.explanation,
      });
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Ngữ pháp 语病 & Phân biệt Từ cận nghĩa</h1>
          <p className="page-desc">
            Chinh phục 2 phần "khó nhằn" nhất trong đề Đọc HSK 6: Tìm câu sai ngữ pháp (Phần 1) và Chọn từ chính xác (Phần 2).
          </p>
        </div>

        <div className="tabs">
          <button className={`tab-btn ${subTab === 'yubing' ? 'active' : ''}`} onClick={() => setSubTab('yubing')}>
            Bắt lỗi câu sai (语病)
          </button>
          <button className={`tab-btn ${subTab === 'synonyms' ? 'active' : ''}`} onClick={() => setSubTab('synonyms')}>
            Từ cận nghĩa ({SYNONYMS_DATA.length} cặp)
          </button>
        </div>
      </div>

      {/* TAB 1: YUBING */}
      {subTab === 'yubing' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Collapsible 6 Golden Rules */}
          <div className="card">
            <button
              onClick={() => setShowRules((s) => !s)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'none',
                border: 'none',
                padding: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16 }}>
                <BookMarked size={18} color="var(--primary)" /> Cẩm nang 6 dạng lỗi 语病 kinh điển trong HSK 6
              </div>
              {showRules ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>

            {showRules && (
              <div className="grid-2" style={{ marginTop: 16 }}>
                {YUBING_RULES.map((rule) => (
                  <div key={rule.id} style={{ background: 'var(--bg-subtle)', padding: 14, borderRadius: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                      <strong style={{ fontSize: 14 }}>{rule.name}</strong>
                      <span className="tag tag-primary">{rule.badge}</span>
                    </div>
                    <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 8 }}>{rule.tip}</p>
                    <div style={{ fontSize: 13 }} className="zh">
                      <div style={{ color: 'var(--danger)' }}>✗ {rule.wrong}</div>
                      <div style={{ color: 'var(--jade)', marginTop: 3 }}>✓ {rule.right}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Interactive HSK 6 Part 1 Drill */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="tag tag-indigo">
                Câu {qIdx + 1} / {YUBING_QUESTIONS.length} • Chọn 1 câu CÓ LỖI NGỮ PHÁP (选出有语病的一项)
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                {YUBING_QUESTIONS.map((q, i) => (
                  <button
                    key={q.id}
                    onClick={() => {
                      setQIdx(i);
                      setSelected(null);
                    }}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      border: '1px solid var(--border)',
                      background: i === qIdx ? 'var(--primary)' : 'var(--bg-subtle)',
                      color: i === qIdx ? '#fff' : 'var(--text-muted)',
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {currentQ.options.map((opt, idx) => {
                let cls = 'option-btn';
                if (selected !== null) {
                  if (idx === currentQ.answer) cls += ' correct';
                  else if (idx === selected) cls += ' wrong';
                }
                return (
                  <button key={idx} className={cls} disabled={selected !== null} onClick={() => handleYubingSelect(idx)}>
                    <span className="option-letter">{['A', 'B', 'C', 'D'][idx]}</span>
                    <span className="zh" style={{ fontSize: 16 }}>
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className={`explain-box ${selected === currentQ.answer ? '' : 'warn'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
                  {selected === currentQ.answer ? (
                    <>
                      <CheckCircle2 size={18} color="var(--jade)" /> Chính xác! (+15 XP) — Dạng lỗi: {currentQ.errorType}
                    </>
                  ) : (
                    <>
                      <XCircle size={18} color="var(--danger)" /> Chưa đúng! Đáp án là {['A', 'B', 'C', 'D'][currentQ.answer]} ({currentQ.errorType})
                    </>
                  )}
                </div>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{currentQ.explanation}</p>
                <div style={{ marginTop: 12 }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setSelected(null);
                      setQIdx((i) => (i + 1) % YUBING_QUESTIONS.length);
                    }}
                  >
                    Câu tiếp theo
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SYNONYMS */}
      {subTab === 'synonyms' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {SYNONYMS_DATA.map((syn) => {
            const chosen = synAnswers[syn.id];
            return (
              <div key={syn.id} className="card">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Scale size={18} color="var(--primary)" />
                    <span className="zh-serif" style={{ fontSize: 22, fontWeight: 700 }}>
                      {syn.pair[0]} <span style={{ color: 'var(--text-soft)', fontSize: 15 }}>vs</span> {syn.pair[1]}
                    </span>
                    <span className="tag tag-gold">
                      {syn.hanViets[0]} / {syn.hanViets[1]}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm" onClick={() => speakChinese(syn.pair[0])}>
                      <Volume2 size={14} /> {syn.pair[0]}
                    </button>
                    <button className="btn btn-secondary btn-sm" onClick={() => speakChinese(syn.pair[1])}>
                      <Volume2 size={14} /> {syn.pair[1]}
                    </button>
                  </div>
                </div>

                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 14 }}>{syn.summary}</p>

                <div className="grid-2" style={{ marginBottom: 16 }}>
                  {syn.comparison.map((item, idx) => (
                    <div key={item.word} style={{ background: 'var(--bg-subtle)', padding: 14, borderRadius: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
                        <strong className="zh" style={{ fontSize: 19, color: idx === 0 ? 'var(--primary)' : 'var(--jade)' }}>
                          {item.word}
                        </strong>
                        <span style={{ fontSize: 13, color: 'var(--text-soft)' }}>{syn.pinyins[idx]}</span>
                      </div>
                      <p style={{ fontSize: 13.5, marginBottom: 8 }}>{item.focus}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 8 }}>
                        {item.collocations.map((c) => (
                          <span key={c} className="tag zh" style={{ background: 'var(--surface)' }}>
                            {c}
                          </span>
                        ))}
                      </div>
                      <div className="zh" style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                        VD: {item.example}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Mini Quiz */}
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--indigo)', marginBottom: 6 }}>
                    Kiểm tra nhanh:
                  </div>
                  <div className="zh" style={{ fontSize: 16, marginBottom: 10 }}>
                    {syn.quiz.sentence}
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {syn.quiz.options.map((opt, idx) => {
                      const isRight = idx === syn.quiz.answer;
                      const isChosen = chosen === idx;
                      let bg = 'var(--surface)';
                      let border = 'var(--border)';
                      let color = 'var(--text)';
                      if (chosen !== undefined) {
                        if (isRight) {
                          bg = 'var(--jade-soft)';
                          border = 'var(--jade)';
                          color = 'var(--jade)';
                        } else if (isChosen) {
                          bg = 'var(--danger-soft)';
                          border = 'var(--danger)';
                          color = 'var(--danger)';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          disabled={chosen !== undefined}
                          onClick={() => handleSynQuiz(syn, idx)}
                          className="btn zh"
                          style={{ background: bg, borderColor: border, color, minWidth: 110, fontSize: 16 }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chosen !== undefined && (
                    <div className={`explain-box ${chosen === syn.quiz.answer ? '' : 'warn'}`} style={{ marginTop: 12 }}>
                      <strong>{chosen === syn.quiz.answer ? 'Chuẩn xác! +12 XP' : 'Nhầm rồi!'}</strong> — {syn.quiz.explanation}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
