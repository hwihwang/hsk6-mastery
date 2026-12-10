import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import { VOCAB_DATA, VOCAB_TOPICS } from '../data/vocab';
import { TEXTBOOK_LESSONS } from '../data/textbookLessons';
import { speakChinese } from '../utils/tts';
import MatchGame from './MatchGame';

const LESSON_VOCAB = TEXTBOOK_LESSONS.flatMap((lesson) =>
  lesson.vocab.map((w) => ({
    ...w,
    topic: `Bài ${lesson.number}: ${lesson.titleZh}`,
    example: {
      zh: w.example.zh,
      pinyin: '',
      vi: w.example.vi,
    },
    note: `Từ mới trọng tâm Bài ${lesson.number} (${lesson.titleVi}) — Giáo trình chuẩn HSK 6 Thượng.`,
  }))
);

const ALL_VOCAB = [...LESSON_VOCAB, ...VOCAB_DATA];
const ALL_TOPICS = [
  'Tất cả',
  ...TEXTBOOK_LESSONS.map((l) => `Bài ${l.number}: ${l.titleZh}`),
  ...VOCAB_TOPICS.filter((t) => t !== 'Tất cả'),
];

export default function VocabModule({
  progress,
  onRateSrs,
  onToggleBookmark,
  onAddXp,
  onRecordMistake,
}) {
  const [subTab, setSubTab] = useState('flashcard'); // 'flashcard' | 'list' | 'quiz'
  const [selectedTopic, setSelectedTopic] = useState('Tất cả');
  const [search, setSearch] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);

  // Speed Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState(null);
  const [quizScore, setQuizScore] = useState(0);

  const filteredVocab = useMemo(() => {
    return ALL_VOCAB.filter((w) => {
      if (selectedTopic !== 'Tất cả' && w.topic !== selectedTopic) return false;
      if (onlyBookmarked && !progress.bookmarks.includes(w.id)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          w.hanzi.includes(q) ||
          w.pinyin.toLowerCase().includes(q) ||
          w.hanViet.toLowerCase().includes(q) ||
          w.meaning.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedTopic, search, onlyBookmarked, progress.bookmarks]);

  // Prioritize due words in flashcard deck
  const deck = useMemo(() => {
    const now = Date.now();
    const list = [...filteredVocab];
    list.sort((a, b) => {
      const sa = progress.srs[a.id];
      const sb = progress.srs[b.id];
      const dueA = !sa || sa.nextReview <= now ? 0 : 1;
      const dueB = !sb || sb.nextReview <= now ? 0 : 1;
      if (dueA !== dueB) return dueA - dueB;
      return (sa?.level || 0) - (sb?.level || 0);
    });
    return list;
  }, [filteredVocab, progress.srs]);

  const currentCard = deck[cardIdx % Math.max(1, deck.length)];

  useEffect(() => {
    setCardIdx(0);
    setFlipped(false);
  }, [selectedTopic, onlyBookmarked]);

  // Keyboard shortcuts for fast flashcard review
  useEffect(() => {
    if (subTab !== 'flashcard' || !currentCard) return;
    const handleKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'r') {
        speakChinese(currentCard.hanzi);
      } else if (flipped) {
        if (e.key === '1') handleRate('again');
        if (e.key === '2') handleRate('hard');
        if (e.key === '3') handleRate('good');
        if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [subTab, currentCard, flipped]);

  const handleRate = (quality) => {
    if (!currentCard) return;
    onRateSrs(currentCard.id, quality);
    setSessionDone((c) => c + 1);
    setFlipped(false);
    setCardIdx((i) => (i + 1) % Math.max(1, deck.length));
  };

  // Build speed quiz items deterministically from filteredVocab (fallback all ALL_VOCAB)
  const quizPool = filteredVocab.length >= 4 ? filteredVocab : ALL_VOCAB;
  const quizItem = quizPool[quizIdx % quizPool.length];
  const quizOptions = useMemo(() => {
    if (!quizItem) return [];
    const others = ALL_VOCAB.filter((w) => w.id !== quizItem.id);
    // Pick 3 deterministic distractors based on index
    const seed = quizIdx * 7 + 3;
    const picks = [
      others[seed % others.length],
      others[(seed + 5) % others.length],
      others[(seed + 11) % others.length],
    ];
    const all = [quizItem, ...picks];
    // Deterministic shuffle
    const pos = quizIdx % 4;
    const result = [...all];
    [result[0], result[pos]] = [result[pos], result[0]];
    return result;
  }, [quizItem, quizIdx]);

  const handleQuizSelect = (opt) => {
    if (quizChoice) return;
    setQuizChoice(opt.id);
    if (opt.id === quizItem.id) {
      setQuizScore((s) => s + 1);
      onAddXp(10);
    } else {
      onRecordMistake({
        id: `vocab-${quizItem.id}`,
        category: 'Từ vựng HSK 6',
        question: `Nghĩa của từ "${quizItem.hanzi}" (${quizItem.pinyin}) là gì?`,
        correctAnswer: `${quizItem.meaning} (Hán-Việt: ${quizItem.hanViet})`,
        explanation: `${quizItem.example.zh} — ${quizItem.example.vi}`,
      });
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Từ vựng & Thành ngữ HSK 6</h1>
          <p className="page-desc">
            Ghi nhớ siêu tốc bằng âm Hán-Việt, cụm từ đi kèm (collocations) và thuật toán lặp lại ngắt quãng SRS.
          </p>
        </div>

        <div className="tabs">
          <button className={`tab-btn ${subTab === 'flashcard' ? 'active' : ''}`} onClick={() => setSubTab('flashcard')}>
            Flashcard SRS
          </button>
          <button className={`tab-btn ${subTab === 'list' ? 'active' : ''}`} onClick={() => setSubTab('list')}>
            Từ điển ({ALL_VOCAB.length})
          </button>
          <button className={`tab-btn ${subTab === 'quiz' ? 'active' : ''}`} onClick={() => setSubTab('quiz')}>
            Luyện phản xạ
          </button>
          <button className={`tab-btn ${subTab === 'match' ? 'active' : ''}`} onClick={() => setSubTab('match')}>
            Ghép thẻ Quizlet
          </button>
        </div>
      </div>

      {/* Topic & Lesson Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20, alignItems: 'center' }}>
        {ALL_TOPICS.map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className="btn btn-sm"
            style={{
              background: selectedTopic === topic ? 'var(--primary)' : 'var(--surface)',
              color: selectedTopic === topic ? '#fff' : 'var(--text-muted)',
              borderColor: selectedTopic === topic ? 'var(--primary)' : 'var(--border)',
              borderRadius: 999,
            }}
          >
            {topic}
          </button>
        ))}
        <button
          onClick={() => setOnlyBookmarked((b) => !b)}
          className="btn btn-sm"
          style={{
            marginLeft: 'auto',
            background: onlyBookmarked ? 'var(--gold-soft)' : 'var(--surface)',
            color: onlyBookmarked ? 'var(--gold)' : 'var(--text-muted)',
            borderColor: onlyBookmarked ? 'var(--gold)' : 'var(--border)',
            borderRadius: 999,
          }}
        >
          <Bookmark size={14} fill={onlyBookmarked ? 'currentColor' : 'none'} /> Đã lưu ({progress.bookmarks.length})
        </button>
      </div>

      {/* TAB 1: FLASHCARD SRS */}
      {subTab === 'flashcard' && (
        <div className="flashcard-wrap">
          {!currentCard ? (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <p style={{ color: 'var(--text-muted)' }}>Không có từ nào phù hợp bộ lọc hiện tại.</p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, fontSize: 13, color: 'var(--text-muted)' }}>
                <span>
                  Thẻ <strong>{(cardIdx % deck.length) + 1}</strong> / {deck.length} • Đã ôn phiên này: <strong>{sessionDone}</strong>
                </span>
                <span>Phím tắt: Space (lật), R (nghe), 1–4 (đánh giá)</span>
              </div>

              <div className="flashcard" onClick={() => setFlipped((f) => !f)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="tag tag-primary">{currentCard.topic}</span>
                    <span className="tag">{currentCard.pos}</span>
                    <span className="tag tag-jade">Cấp SRS: {progress.srs[currentCard.id]?.level || 0}/5</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }} onClick={(e) => e.stopPropagation()}>
                    <button
                      className="icon-btn"
                      title="Phát âm (R)"
                      onClick={() => speakChinese(currentCard.hanzi)}
                    >
                      <Volume2 size={18} />
                    </button>
                    <button
                      className="icon-btn"
                      title="Lưu từ quan trọng"
                      onClick={() => onToggleBookmark(currentCard.id)}
                      style={{ color: progress.bookmarks.includes(currentCard.id) ? 'var(--gold)' : undefined }}
                    >
                      <Bookmark size={18} fill={progress.bookmarks.includes(currentCard.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>

                {/* Front / Center */}
                <div style={{ margin: '24px 0', textAlign: 'center' }}>
                  <div className="hanzi-hero zh-serif">{currentCard.hanzi}</div>
                  {flipped ? (
                    <>
                      <div className="pinyin-hero">{currentCard.pinyin}</div>
                      <div style={{ marginTop: 10 }}>
                        <span className="hanviet-pill">Hán-Việt: {currentCard.hanViet}</span>
                      </div>
                      <div style={{ fontSize: 20, fontWeight: 700, marginTop: 14, color: 'var(--text)' }}>
                        {currentCard.meaning}
                      </div>
                    </>
                  ) : (
                    <div style={{ marginTop: 28, color: 'var(--text-soft)', fontSize: 14 }}>
                      Nhấn vào thẻ hoặc phím <strong>Space</strong> để xem Pinyin, Hán-Việt & ví dụ
                    </div>
                  )}
                </div>

                {/* Back details */}
                {flipped ? (
                  <div
                    style={{
                      borderTop: '1px solid var(--border)',
                      paddingTop: 18,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>Cụm hay đi kèm:</span>
                      {currentCard.collocations.map((col) => (
                        <button
                          key={col}
                          className="tag zh"
                          style={{ border: 'none', cursor: 'pointer' }}
                          onClick={() => speakChinese(col)}
                          title="Bấm để nghe cụm từ"
                        >
                          {col}
                        </button>
                      ))}
                    </div>

                    <div style={{ background: 'var(--bg-subtle)', padding: '12px 14px', borderRadius: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                        <div className="zh" style={{ fontSize: 16, fontWeight: 500 }}>
                          {currentCard.example.zh}
                        </div>
                        <button
                          className="icon-btn"
                          style={{ width: 30, height: 30, flexShrink: 0 }}
                          onClick={() => speakChinese(currentCard.example.zh, { rate: 0.9 })}
                          title="Nghe câu ví dụ"
                        >
                          <Volume2 size={15} />
                        </button>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--primary)', marginTop: 4 }}>{currentCard.example.pinyin}</div>
                      <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>{currentCard.example.vi}</div>
                    </div>

                    <div style={{ fontSize: 13, color: 'var(--jade)', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                      <Sparkles size={15} style={{ marginTop: 3, flexShrink: 0 }} />
                      <span>
                        <strong>Mẹo HSK 6:</strong> {currentCard.note}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-soft)' }}>
                    Thử tự nhẩm âm Hán-Việt và đặt 1 câu trong đầu trước khi lật thẻ
                  </div>
                )}
              </div>

              {flipped ? (
                <div className="srs-actions">
                  <button className="srs-btn again" onClick={() => handleRate('again')}>
                    1. Quên
                    <span>Ôn lại ngay</span>
                  </button>
                  <button className="srs-btn hard" onClick={() => handleRate('hard')}>
                    2. Khó
                    <span>12 giờ sau</span>
                  </button>
                  <button className="srs-btn good" onClick={() => handleRate('good')}>
                    3. Tốt
                    <span>+1 cấp SRS</span>
                  </button>
                  <button className="srs-btn easy" onClick={() => handleRate('easy')}>
                    4. Rất dễ
                    <span>+2 cấp SRS</span>
                  </button>
                </div>
              ) : (
                <div style={{ marginTop: 16, textAlign: 'center' }}>
                  <button className="btn btn-primary" style={{ minWidth: 200 }} onClick={() => setFlipped(true)}>
                    Lật thẻ xem đáp án (Space)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* TAB 2: VOCAB DICTIONARY LIST */}
      {subTab === 'list' && (
        <div>
          <div style={{ position: 'relative', marginBottom: 18, maxWidth: 460 }}>
            <Search
              size={16}
              style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-soft)' }}
            />
            <input
              className="input"
              style={{ paddingLeft: 38 }}
              placeholder="Tìm chữ Hán, Pinyin, Hán-Việt hoặc nghĩa tiếng Việt..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="grid-2">
            {filteredVocab.map((w) => {
              const srsLevel = progress.srs[w.id]?.level || 0;
              const isSaved = progress.bookmarks.includes(w.id);
              return (
                <div key={w.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
                        <span className="zh-serif" style={{ fontSize: 26, fontWeight: 700 }}>
                          {w.hanzi}
                        </span>
                        <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14 }}>{w.pinyin}</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                        <span className="tag tag-gold">Hán-Việt: {w.hanViet}</span>
                        <span className="tag">{w.pos}</span>
                        {srsLevel >= 2 && (
                          <span className="tag tag-jade">
                            <CheckCircle2 size={12} /> Đã thuộc
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="icon-btn" onClick={() => speakChinese(w.hanzi)} title="Nghe phát âm">
                        <Volume2 size={16} />
                      </button>
                      <button
                        className="icon-btn"
                        onClick={() => onToggleBookmark(w.id)}
                        style={{ color: isSaved ? 'var(--gold)' : undefined }}
                        title="Lưu từ"
                      >
                        <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  <p style={{ marginTop: 12, fontWeight: 600, fontSize: 15 }}>{w.meaning}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                    {w.collocations.map((col) => (
                      <span key={col} className="tag zh" style={{ fontSize: 12 }}>
                        {col}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 13 }}>
                    <div className="zh" style={{ color: 'var(--text)' }}>
                      {w.example.zh}
                    </div>
                    <div style={{ color: 'var(--text-muted)', marginTop: 3 }}>{w.example.vi}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: SPEED RECALL QUIZ */}
      {subTab === 'quiz' && quizItem && (
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span className="tag tag-primary">
                <Zap size={13} /> Luyện phản xạ từ vựng HSK 6
              </span>
              <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--jade)' }}>Điểm đúng: {quizScore}</span>
            </div>

            <div style={{ textAlign: 'center', padding: '14px 0 22px' }}>
              <div className="hanzi-hero zh-serif">{quizItem.hanzi}</div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 10 }}>
                <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{quizItem.pinyin}</span>
                <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => speakChinese(quizItem.hanzi)}>
                  <Volume2 size={15} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {quizOptions.map((opt, idx) => {
                const isSelected = quizChoice === opt.id;
                const isRight = opt.id === quizItem.id;
                let cls = 'option-btn';
                if (quizChoice) {
                  if (isRight) cls += ' correct';
                  else if (isSelected) cls += ' wrong';
                }
                return (
                  <button key={opt.id} className={cls} disabled={!!quizChoice} onClick={() => handleQuizSelect(opt)}>
                    <span className="option-letter">{['A', 'B', 'C', 'D'][idx]}</span>
                    <div>
                      <div style={{ fontWeight: 600 }}>{opt.meaning}</div>
                      {quizChoice && (
                        <div style={{ fontSize: 12, color: 'var(--text-soft)', marginTop: 2 }}>
                          {opt.hanzi} ({opt.pinyin}) — Hán-Việt: {opt.hanViet}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {quizChoice && (
              <div className={`explain-box ${quizChoice === quizItem.id ? '' : 'warn'}`}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  {quizChoice === quizItem.id ? 'Chính xác! +10 XP' : `Chưa đúng! Đáp án là: ${quizItem.meaning}`}
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                  <strong>Hán-Việt:</strong> {quizItem.hanViet} • <strong>Ví dụ:</strong> <span className="zh">{quizItem.example.zh}</span>
                </div>
                <div style={{ marginTop: 12 }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      setQuizChoice(null);
                      setQuizIdx((i) => i + 1);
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
      {/* TAB 4: QUIZLET MATCH GAME */}
      {subTab === 'match' && (
        <MatchGame
          words={filteredVocab}
          deckKey={`vocab-${selectedTopic}-${onlyBookmarked ? 'bm' : 'all'}`}
          deckTitle={onlyBookmarked ? `Từ đã lưu (${selectedTopic})` : `Bộ từ: ${selectedTopic}`}
          onAddXp={onAddXp}
        />
      )}
    </div>
  );
}
