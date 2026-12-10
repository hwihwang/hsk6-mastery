import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Layers,
  PenTool,
  Play,
  RotateCcw,
  Scale,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { HSK6_BOOKS, TEXTBOOK_LESSONS } from '../data/textbookLessons';
import { countChineseChars } from '../utils/storage';
import { speakChinese, stopSpeaking } from '../utils/tts';
import MatchGame from './MatchGame';

const LESSON_TABS = [
  { id: 'vocab', label: '1. Từ mới & Khởi động (生词)', icon: Layers },
  { id: 'text', label: '2. Bài khóa (课文)', icon: BookOpen },
  { id: 'grammar', label: '3. Chú thích & Cận nghĩa (注释)', icon: FileText },
  { id: 'exercises', label: '4. Bài tập sách (练习)', icon: ClipboardCheck },
  { id: 'summary', label: '5. Vận dụng & Tóm tắt (缩写)', icon: PenTool },
];

function scrambleChunks(chunks) {
  const indexed = chunks.map((text, idx) => ({ text, idx }));
  if (indexed.length <= 1) return indexed;
  const result = [];
  const order = [2, 0, 3, 1, 4, 5].filter((i) => i < indexed.length);
  order.forEach((i) => result.push(indexed[i]));
  indexed.forEach((item) => {
    if (!result.includes(item)) result.push(item);
  });
  return result;
}

export default function TextbookModule({
  progress,
  onRateSrs,
  onToggleBookmark,
  onAddXp,
  onRecordMistake,
  onMarkLessonExercise,
}) {
  const [selectedBook, setSelectedBook] = useState('shang'); // 'shang' | 'xia'
  const [selectedUnit, setSelectedUnit] = useState(HSK6_BOOKS[0].units[0]);
  const [lessonId, setLessonId] = useState(TEXTBOOK_LESSONS[0].id);
  const [section, setSection] = useState('vocab');

  const [vocabView, setVocabView] = useState('list'); // 'list' | 'cards'
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [showPinyin, setShowPinyin] = useState(false);
  const [showVi, setShowVi] = useState(false);
  const [audioRate, setAudioRate] = useState(0.9);
  const [isSpeakingText, setIsSpeakingText] = useState(false);

  const [fbAnswers, setFbAnswers] = useState({});
  const [mcAnswers, setMcAnswers] = useState({});
  const [ordPicked, setOrdPicked] = useState({});
  const [ordChecked, setOrdChecked] = useState({});

  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictResult, setDictResult] = useState(null);
  const [dictShowHint, setDictShowHint] = useState(false);

  const [draft, setDraft] = useState('');
  const [showModel, setShowModel] = useState(false);

  const bookConfig = HSK6_BOOKS.find((b) => b.id === selectedBook) || HSK6_BOOKS[0];

  const visibleLessons = useMemo(() => {
    const inBook = TEXTBOOK_LESSONS.filter((l) => l.book === selectedBook);
    if (selectedUnit.startsWith('Tất cả')) return inBook;
    return inBook.filter((l) => l.unit === selectedUnit);
  }, [selectedBook, selectedUnit]);

  const lesson = TEXTBOOK_LESSONS.find((l) => l.id === lessonId) || visibleLessons[0] || TEXTBOOK_LESSONS[0];
  const currentCard = lesson.vocab[cardIdx % lesson.vocab.length];
  const orderingList = lesson.exercises.ordering || [];

  const dictationItems = useMemo(() => {
    const words = lesson.vocab.slice(0, 4).map((w) => ({
      id: `dict-w-${w.id}`,
      kind: 'Từ mới trong bài',
      target: w.hanzi,
      hint: `${w.pinyin} — ${w.meaning} (Hán-Việt: ${w.hanViet})`,
    }));
    const sentence = lesson.vocab[0]
      ? [
          {
            id: `dict-s-${lesson.id}`,
            kind: 'Câu ví dụ trong bài',
            target: lesson.vocab[0].example.zh,
            hint: lesson.vocab[0].example.vi,
          },
        ]
      : [];
    return [...words, ...sentence];
  }, [lesson]);

  const currentDict = dictationItems[dictIdx % Math.max(1, dictationItems.length)];

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const switchLesson = (id) => {
    stopSpeaking();
    setIsSpeakingText(false);
    setLessonId(id);
    setCardIdx(0);
    setFlipped(false);
    setDraft('');
    setShowModel(false);
    setDictIdx(0);
    setDictInput('');
    setDictResult(null);
    setDictShowHint(false);
  };

  const handleBookChange = (bookId) => {
    const cfg = HSK6_BOOKS.find((b) => b.id === bookId);
    setSelectedBook(bookId);
    setSelectedUnit(cfg.units[0]);
    const first = TEXTBOOK_LESSONS.find((l) => l.book === bookId);
    if (first) switchLesson(first.id);
  };

  const handleUnitChange = (unit) => {
    setSelectedUnit(unit);
    if (!unit.startsWith('Tất cả')) {
      const firstInUnit = TEXTBOOK_LESSONS.find((l) => l.book === selectedBook && l.unit === unit);
      if (firstInUnit && lesson.unit !== unit) {
        switchLesson(firstInUnit.id);
      }
    }
  };

  const handleSpeakLessonText = () => {
    if (isSpeakingText) {
      stopSpeaking();
      setIsSpeakingText(false);
      return;
    }
    const full = lesson.textParagraphs.map((p) => p.zh).join(' ');
    speakChinese(full, {
      rate: audioRate,
      onStart: () => setIsSpeakingText(true),
      onEnd: () => setIsSpeakingText(false),
      onError: () => setIsSpeakingText(false),
    });
  };

  const handleFillBlankPick = (ex, word) => {
    if (fbAnswers[ex.id] !== undefined) return;
    setFbAnswers((prev) => ({ ...prev, [ex.id]: word }));
    const isCorrect = word === ex.answer;
    onMarkLessonExercise?.(lesson.id, ex.id, isCorrect);
    if (isCorrect) {
      onAddXp(12);
    } else {
      onRecordMistake({
        id: `tb-${ex.id}`,
        category: `Giáo trình Bài ${lesson.number} — Điền từ`,
        question: ex.sentence,
        correctAnswer: ex.answer,
        explanation: ex.explanation,
      });
    }
  };

  const handleMcPick = (ex, optIdx) => {
    if (mcAnswers[ex.id] !== undefined) return;
    setMcAnswers((prev) => ({ ...prev, [ex.id]: optIdx }));
    const isCorrect = optIdx === ex.answer;
    onMarkLessonExercise?.(lesson.id, ex.id, isCorrect);
    if (isCorrect) {
      onAddXp(15);
    } else {
      onRecordMistake({
        id: `tb-${ex.id}`,
        category: `Giáo trình Bài ${lesson.number} — ${ex.type}`,
        question: ex.question,
        correctAnswer: ex.options[ex.answer],
        explanation: ex.explanation,
      });
    }
  };

  const handleToggleOrdChunk = (ord, chunkIdx) => {
    if (ordChecked[ord.id] !== undefined) return;
    setOrdPicked((prev) => {
      const arr = prev[ord.id] || [];
      if (arr.includes(chunkIdx)) {
        return { ...prev, [ord.id]: arr.filter((i) => i !== chunkIdx) };
      }
      return { ...prev, [ord.id]: [...arr, chunkIdx] };
    });
  };

  const handleCheckOrdering = (ord) => {
    const picked = ordPicked[ord.id] || [];
    const built = picked.map((i) => ord.chunks[i]).join('');
    const ok = built === ord.answer;
    setOrdChecked((prev) => ({ ...prev, [ord.id]: ok }));
    if (ok) {
      onAddXp(15);
    } else {
      onRecordMistake({
        id: `ord-${ord.id}`,
        category: `Giáo trình Bài ${lesson.number} — Sắp xếp câu`,
        question: `Sắp xếp câu: ${ord.chunks.join(' / ')}`,
        correctAnswer: ord.answer,
        explanation: ord.translation,
      });
    }
  };

  const handleCheckDictation = () => {
    if (!currentDict || !dictInput.trim()) return;
    const clean = (s) => s.replace(/[\s，。、“”？！：；,.!?"']/g, '');
    const ok = clean(dictInput) === clean(currentDict.target);
    setDictResult(ok ? 'correct' : 'wrong');
    if (ok) {
      onAddXp(12);
    } else {
      onRecordMistake({
        id: currentDict.id,
        category: `Giáo trình Bài ${lesson.number} — Nghe chép chính tả`,
        question: `Nghe chép (${currentDict.kind}): ${currentDict.hint}`,
        correctAnswer: currentDict.target,
        explanation: `Đáp án đúng: ${currentDict.target}`,
      });
    }
  };

  const resetLessonExercises = () => {
    const nextFb = { ...fbAnswers };
    lesson.exercises.fillBlank.forEach((e) => delete nextFb[e.id]);
    setFbAnswers(nextFb);

    const nextMc = { ...mcAnswers };
    lesson.exercises.multipleChoice.forEach((e) => delete nextMc[e.id]);
    setMcAnswers(nextMc);

    const nextOrdP = { ...ordPicked };
    const nextOrdC = { ...ordChecked };
    orderingList.forEach((o) => {
      delete nextOrdP[o.id];
      delete nextOrdC[o.id];
    });
    setOrdPicked(nextOrdP);
    setOrdChecked(nextOrdC);
  };

  const totalExercises =
    lesson.exercises.fillBlank.length + lesson.exercises.multipleChoice.length + orderingList.length;
  const doneExercises =
    lesson.exercises.fillBlank.filter((e) => fbAnswers[e.id] !== undefined).length +
    lesson.exercises.multipleChoice.filter((e) => mcAnswers[e.id] !== undefined).length +
    orderingList.filter((o) => ordChecked[o.id] !== undefined).length;
  const correctExercises =
    lesson.exercises.fillBlank.filter((e) => fbAnswers[e.id] === e.answer).length +
    lesson.exercises.multipleChoice.filter((e) => mcAnswers[e.id] === e.answer).length +
    orderingList.filter((o) => ordChecked[o.id] === true).length;

  const masteredInLesson = lesson.vocab.filter((w) => (progress.srs[w.id]?.level || 0) >= 2).length;
  const charCount = countChineseChars(draft);

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="tag tag-primary" style={{ marginBottom: 6 }}>
            HSK标准教程 6上 & 6下 • Trọn bộ 2 quyển (40 bài / 10 Chủ đề)
          </span>
          <h1 className="page-title">Giáo trình chuẩn HSK 6 Thượng & Hạ</h1>
          <p className="page-desc">
            Biên soạn bám sát 2 quyển sách chính thức (NXB Nhân Trí Việt): đủ 40 bài học, 综合注释, 词语辨析, 病句 / 篇章修辞 và bài tập luyện tập từng bài.
          </p>
        </div>

        {/* Book Switcher: Quyển 6 Thượng vs Quyển 6 Hạ */}
        <div className="tabs">
          {HSK6_BOOKS.map((b) => (
            <button
              key={b.id}
              className={`tab-btn ${selectedBook === b.id ? 'active' : ''}`}
              onClick={() => handleBookChange(b.id)}
            >
              {b.label} ({b.range})
            </button>
          ))}
        </div>
      </div>

      {/* Unit Filter Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
        {bookConfig.units.map((u) => (
          <button
            key={u}
            onClick={() => handleUnitChange(u)}
            className="btn btn-sm"
            style={{
              borderRadius: 999,
              background: selectedUnit === u ? 'var(--primary)' : 'var(--surface)',
              color: selectedUnit === u ? '#fff' : 'var(--text-muted)',
              borderColor: selectedUnit === u ? 'var(--primary)' : 'var(--border)',
            }}
          >
            {u}
          </button>
        ))}
      </div>

      {/* Lesson Selector Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
          gap: 10,
          marginBottom: 22,
        }}
      >
        {visibleLessons.map((item) => {
          const active = item.id === lesson.id;
          const mCount = item.vocab.filter((w) => (progress.srs[w.id]?.level || 0) >= 2).length;
          return (
            <button
              key={item.id}
              onClick={() => switchLesson(item.id)}
              className="card"
              style={{
                padding: '12px 13px',
                textAlign: 'left',
                borderColor: active ? 'var(--primary)' : 'var(--border)',
                background: active ? 'var(--primary-soft)' : 'var(--surface)',
                boxShadow: active ? '0 0 0 1px var(--primary)' : undefined,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: active ? 'var(--primary)' : 'var(--text-soft)' }}>
                  Bài {item.number} {item.page ? `• tr.${item.page}` : ''}
                </span>
                <span style={{ fontSize: 11, color: 'var(--jade)', fontWeight: 700 }}>
                  {mCount}/{item.vocab.length}
                </span>
              </div>
              <div className="zh-serif" style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>
                {item.titleZh}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--text-muted)',
                  marginTop: 2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.titleVi}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Lesson Header */}
      <div className="card" style={{ marginBottom: 18, padding: '18px 22px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--primary)' }}>
              {lesson.book === 'shang' ? 'HSK 6 Thượng (6上)' : 'HSK 6 Hạ (6下)'} • {lesson.unit} • 第{lesson.number}课
              {lesson.page ? ` (Trang ${lesson.page})` : ''}
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginTop: 2 }}>
              <span className="zh-serif">{lesson.titleZh}</span>{' '}
              <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-muted)' }}>
                ({lesson.titlePinyin}) — {lesson.titleVi}
              </span>
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 4 }}>{lesson.summaryVi}</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {lesson.charCountNote && <span className="tag tag-gold">Bài khóa {lesson.charCountNote}</span>}
            <span className="tag tag-jade">
              Từ mới: {masteredInLesson}/{lesson.vocab.length} đã thuộc
            </span>
            <span className="tag tag-indigo">
              Bài tập: {doneExercises}/{totalExercises} câu
            </span>
          </div>
        </div>

        {/* 5 Textbook Part Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
          {LESSON_TABS.map((t) => {
            const Icon = t.icon;
            const active = section === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setSection(t.id)}
                className="btn btn-sm"
                style={{
                  background: active ? 'var(--primary)' : 'var(--bg-subtle)',
                  color: active ? '#fff' : 'var(--text-muted)',
                  borderColor: active ? 'var(--primary)' : 'var(--border)',
                }}
              >
                <Icon size={15} /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SECTION 1: VOCABULARY & WARMUP */}
      {section === 'vocab' && (
        <div>
          {/* Warmup (热身) block if present in textbook */}
          {lesson.warmup && (
            <div className="card" style={{ marginBottom: 16, background: 'var(--bg-subtle)' }}>
              <div style={{ fontWeight: 800, fontSize: 14.5, color: 'var(--primary)', marginBottom: 8 }}>
                Phần Khởi động trong sách (热身)
              </div>
              <ul style={{ paddingLeft: 18, fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 10 }}>
                {lesson.warmup.questions.map((q, i) => (
                  <li key={i} className="zh" style={{ marginBottom: 4 }}>
                    {q}
                  </li>
                ))}
              </ul>
              {lesson.warmup.morphemes?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {lesson.warmup.morphemes.map((m) => (
                    <div key={m.char} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 10, padding: '6px 10px', fontSize: 13 }}>
                      <strong className="zh" style={{ color: 'var(--primary)', marginRight: 6 }}>
                        [{m.char}]
                      </strong>
                      <span className="zh" style={{ color: 'var(--text-muted)' }}>
                        {m.words.join('、')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              Từ mới <strong>Bài {lesson.number}</strong> ({lesson.vocab.length} từ — dấu <strong>*</strong> là từ mở rộng ngoài khung như trong sách).
            </div>
            <div className="tabs">
              <button className={`tab-btn ${vocabView === 'list' ? 'active' : ''}`} onClick={() => setVocabView('list')}>
                Bảng từ mới
              </button>
              <button className={`tab-btn ${vocabView === 'cards' ? 'active' : ''}`} onClick={() => setVocabView('cards')}>
                Flashcard bài này
              </button>
              <button className={`tab-btn ${vocabView === 'match' ? 'active' : ''}`} onClick={() => setVocabView('match')}>
                Ghép thẻ Quizlet
              </button>
            </div>
          </div>

          {vocabView === 'match' ? (
            <MatchGame
              words={lesson.vocab}
              deckKey={`textbook-${lesson.id}`}
              deckTitle={`Bài ${lesson.number}: ${lesson.titleZh} (${lesson.titleVi})`}
              onAddXp={onAddXp}
            />
          ) : vocabView === 'list' ? (
            <div className="grid-2">
              {lesson.vocab.map((w, i) => {
                const level = progress.srs[w.id]?.level || 0;
                const saved = progress.bookmarks.includes(w.id);
                return (
                  <div key={w.id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-soft)' }}>
                            {w.extra ? '*' : ''}
                            {i + 1}.
                          </span>
                          <span className="zh-serif" style={{ fontSize: 24, fontWeight: 700 }}>
                            {w.hanzi}
                          </span>
                          <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: 14 }}>{w.pinyin}</span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
                          <span className="tag tag-gold">Hán-Việt: {w.hanViet}</span>
                          <span className="tag">{w.pos}</span>
                          {level >= 2 && (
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
                          style={{ color: saved ? 'var(--gold)' : undefined }}
                          title="Lưu từ quan trọng"
                        >
                          <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    <p style={{ marginTop: 10, fontWeight: 600, fontSize: 15 }}>{w.meaning}</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                      {w.collocations.map((col) => (
                        <button
                          key={col}
                          className="tag zh"
                          style={{ border: 'none', cursor: 'pointer' }}
                          onClick={() => speakChinese(col)}
                        >
                          {col}
                        </button>
                      ))}
                    </div>

                    <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)', fontSize: 13 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                        <span className="zh">{w.example.zh}</span>
                        <button
                          className="icon-btn"
                          style={{ width: 26, height: 26, flexShrink: 0 }}
                          onClick={() => speakChinese(w.example.zh, { rate: 0.9 })}
                        >
                          <Volume2 size={13} />
                        </button>
                      </div>
                      <div style={{ color: 'var(--text-muted)', marginTop: 3 }}>{w.example.vi}</div>
                    </div>

                    <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        className={`btn btn-sm ${level >= 2 ? 'btn-secondary' : 'btn-jade'}`}
                        onClick={() => onRateSrs(w.id, level >= 2 ? 'again' : 'easy')}
                      >
                        <CheckCircle2 size={14} /> {level >= 2 ? 'Ôn lại từ này' : 'Đánh dấu đã thuộc'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flashcard-wrap">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13, color: 'var(--text-muted)' }}>
                <span>
                  Từ mới Bài {lesson.number}: Thẻ <strong>{(cardIdx % lesson.vocab.length) + 1}</strong> / {lesson.vocab.length}
                </span>
                <span>Bấm vào thẻ để lật</span>
              </div>
              <div className="flashcard" onClick={() => setFlipped((f) => !f)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="tag tag-primary">
                    Bài {lesson.number} • {currentCard.pos}
                  </span>
                  <button
                    className="icon-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(currentCard.hanzi);
                    }}
                  >
                    <Volume2 size={18} />
                  </button>
                </div>

                <div style={{ textAlign: 'center', margin: '24px 0' }}>
                  <div className="hanzi-hero zh-serif">{currentCard.hanzi}</div>
                  {flipped ? (
                    <>
                      <div className="pinyin-hero">{currentCard.pinyin}</div>
                      <div style={{ marginTop: 10 }}>
                        <span className="hanviet-pill">Hán-Việt: {currentCard.hanViet}</span>
                      </div>
                      <div style={{ fontSize: 19, fontWeight: 700, marginTop: 12 }}>{currentCard.meaning}</div>
                    </>
                  ) : (
                    <div style={{ marginTop: 22, fontSize: 14, color: 'var(--text-soft)' }}>
                      Nhấn để xem Pinyin, Hán-Việt & ví dụ trong bài
                    </div>
                  )}
                </div>

                {flipped && (
                  <div
                    style={{ borderTop: '1px solid var(--border)', paddingTop: 14, fontSize: 14 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="zh" style={{ fontWeight: 500 }}>
                      {currentCard.example.zh}
                    </div>
                    <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>{currentCard.example.vi}</div>
                  </div>
                )}
              </div>

              {flipped ? (
                <div className="srs-actions">
                  {['again', 'hard', 'good', 'easy'].map((q, idx) => (
                    <button
                      key={q}
                      className={`srs-btn ${q}`}
                      onClick={() => {
                        onRateSrs(currentCard.id, q);
                        setFlipped(false);
                        setCardIdx((i) => (i + 1) % lesson.vocab.length);
                      }}
                    >
                      {['1. Quên', '2. Khó', '3. Tốt', '4. Thuộc rồi'][idx]}
                      <span>{['Ôn lại ngay', '12 giờ sau', '+1 cấp', '+2 cấp'][idx]}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div style={{ textAlign: 'center', marginTop: 14 }}>
                  <button className="btn btn-primary" onClick={() => setFlipped(true)}>
                    Lật thẻ
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: TEXT (课文) */}
      {section === 'text' && (
        <div className="card">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={handleSpeakLessonText}>
                {isSpeakingText ? <Square size={14} /> : <Play size={14} />}
                {isSpeakingText ? 'Dừng đọc' : 'Nghe bài khóa'}
              </button>
              {[0.75, 0.9, 1.0].map((r) => (
                <button
                  key={r}
                  className="btn btn-sm"
                  onClick={() => setAudioRate(r)}
                  style={{
                    padding: '4px 9px',
                    background: audioRate === r ? 'var(--primary-soft)' : 'var(--bg-subtle)',
                    color: audioRate === r ? 'var(--primary)' : 'var(--text-muted)',
                    borderColor: audioRate === r ? 'var(--primary)' : 'var(--border)',
                  }}
                >
                  {r}x
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowPinyin((v) => !v)}>
                {showPinyin ? <EyeOff size={14} /> : <Eye size={14} />} Pinyin
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowVi((v) => !v)}>
                {showVi ? <EyeOff size={14} /> : <Eye size={14} />} Dịch Việt
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {lesson.textParagraphs.map((p, idx) => (
              <div key={idx} style={{ paddingBottom: 14, borderBottom: idx < lesson.textParagraphs.length - 1 ? '1px dashed var(--border)' : 'none' }}>
                <p className="zh" style={{ fontSize: 18, lineHeight: 1.95, textIndent: '2em' }}>
                  {p.zh}
                </p>
                {showPinyin && (
                  <p style={{ fontSize: 13.5, color: 'var(--primary)', marginTop: 6, lineHeight: 1.65 }}>{p.pinyin}</p>
                )}
                {showVi && (
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 8, background: 'var(--bg-subtle)', padding: '10px 14px', borderRadius: 10 }}>
                    {p.vi}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Đọc xong bài khóa? Xem phần Chú thích ngữ pháp & Phân biệt từ cận nghĩa ngay!
            </span>
            <button className="btn btn-primary btn-sm" onClick={() => setSection('grammar')}>
              Xem Chú thích (注释) →
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: GRAMMAR, SYNONYMS & RHETORIC/EXTENSION (注释 & 扩展) */}
      {section === 'grammar' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* (一) 综合注释 */}
          <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--text-muted)' }}>
            （一）Chú thích tổng hợp (综合注释)
          </div>
          {lesson.grammarNotes.map((g, i) => (
            <div key={i} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <h3 style={{ fontSize: 16.5, fontWeight: 800, color: 'var(--primary)' }}>{g.title}</h3>
                <button className="btn btn-secondary btn-sm" onClick={() => speakChinese(g.example)}>
                  <Volume2 size={14} /> Nghe ví dụ
                </button>
              </div>
              <p style={{ fontSize: 14.5, color: 'var(--text)', lineHeight: 1.65, marginBottom: 10 }}>{g.rule}</p>
              <div style={{ background: 'var(--bg-subtle)', padding: '11px 14px', borderRadius: 10, borderLeft: '3px solid var(--jade)' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--jade)' }}>Ví dụ chuẩn: </span>
                <span className="zh" style={{ fontSize: 15.5 }}>
                  {g.example}
                </span>
              </div>
            </div>
          ))}

          {/* (二) 词语辨析 */}
          {lesson.synonymNote && (
            <div className="card" style={{ borderColor: 'var(--indigo)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Scale size={18} color="var(--indigo)" />
                <h3 style={{ fontSize: 17, fontWeight: 800, color: 'var(--indigo)' }}>
                  （二）Phân biệt từ cận nghĩa trong bài (词语辨析):{' '}
                  <span className="zh">{lesson.synonymNote.pair.join(' — ')}</span>
                </h3>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 12 }}>
                <strong>Điểm giống nhau (共同点):</strong> {lesson.synonymNote.common}
              </p>
              <div className="grid-2">
                <div style={{ background: 'var(--bg-subtle)', padding: 14, borderRadius: 12, borderLeft: '3px solid var(--primary)' }}>
                  <div style={{ fontSize: 14, lineHeight: 1.65 }}>{lesson.synonymNote.diffA}</div>
                </div>
                <div style={{ background: 'var(--bg-subtle)', padding: 14, borderRadius: 12, borderLeft: '3px solid var(--jade)' }}>
                  <div style={{ fontSize: 14, lineHeight: 1.65 }}>{lesson.synonymNote.diffB}</div>
                </div>
              </div>
            </div>
          )}

          {/* (三) 篇章修辞 (Quyển Hạ) or 扩展 (Quyển Thượng) */}
          {lesson.rhetoricNote && (
            <div className="card" style={{ borderColor: 'var(--gold)' }}>
              <span className="tag tag-gold" style={{ marginBottom: 8 }}>
                （三）Biện pháp tu từ & Liên kết văn bản (篇章修辞 — HSK 6下)
              </span>
              <h3 style={{ fontSize: 16.5, fontWeight: 800, marginBottom: 6 }}>{lesson.rhetoricNote.title}</h3>
              <p style={{ fontSize: 14.5, color: 'var(--text-muted)', lineHeight: 1.65 }}>{lesson.rhetoricNote.desc}</p>
            </div>
          )}

          {lesson.extensionNote && (
            <div className="card" style={{ borderColor: 'var(--jade)' }}>
              <span className="tag tag-jade" style={{ marginBottom: 8 }}>
                Phần mở rộng sách giáo khoa (扩展 — HSK 6上)
              </span>
              <h3 style={{ fontSize: 16.5, fontWeight: 800, marginBottom: 6 }}>{lesson.extensionNote.title}</h3>
              <p style={{ fontSize: 14.5, color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: 10 }}>
                {lesson.extensionNote.desc}
              </p>
              {lesson.extensionNote.extraWords?.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {lesson.extensionNote.extraWords.map((w) => (
                    <button
                      key={w}
                      className="tag zh"
                      style={{ border: 'none', cursor: 'pointer', fontSize: 13 }}
                      onClick={() => speakChinese(w.split(' ')[0])}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SECTION 4: WORKBOOK EXERCISES (课后练习 — 4 DẠNG) */}
      {section === 'exercises' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div>
              <strong style={{ fontSize: 15 }}>Tiến độ bài tập Bài {lesson.number}</strong>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>
                Đã làm <strong>{doneExercises}/{totalExercises}</strong> câu • Chính xác{' '}
                <strong style={{ color: 'var(--jade)' }}>{correctExercises}/{doneExercises || 0}</strong>
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={resetLessonExercises}>
              <RotateCcw size={14} /> Làm lại bài tập bài này
            </button>
          </div>

          {/* Part I: Fill in the blank */}
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>
              Phần I: Chọn từ thích hợp điền vào chỗ trống (选择合适的词语填空)
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>
              Chọn đúng từ mới của Bài {lesson.number} để hoàn thành câu/đoạn văn.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {lesson.exercises.fillBlank.map((ex, idx) => {
                const picked = fbAnswers[ex.id];
                const isRight = picked === ex.answer;
                return (
                  <div key={ex.id} style={{ paddingBottom: 16, borderBottom: idx < lesson.exercises.fillBlank.length - 1 ? '1px dashed var(--border)' : 'none' }}>
                    <div className="zh" style={{ fontSize: 16.5, fontWeight: 600, marginBottom: 10 }}>
                      {idx + 1}. {ex.sentence}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {ex.wordBank.map((word) => {
                        let bg = 'var(--surface)';
                        let border = 'var(--border)';
                        let color = 'var(--text)';
                        if (picked !== undefined) {
                          if (word === ex.answer) {
                            bg = 'var(--jade-soft)';
                            border = 'var(--jade)';
                            color = 'var(--jade)';
                          } else if (word === picked) {
                            bg = 'var(--danger-soft)';
                            border = 'var(--danger)';
                            color = 'var(--danger)';
                          }
                        }
                        return (
                          <button
                            key={word}
                            disabled={picked !== undefined}
                            onClick={() => handleFillBlankPick(ex, word)}
                            className="btn btn-sm zh"
                            style={{ background: bg, borderColor: border, color, fontSize: 15, padding: '7px 14px' }}
                          >
                            {word}
                          </button>
                        );
                      })}
                    </div>
                    {picked !== undefined && (
                      <div className={`explain-box ${isRight ? '' : 'warn'}`} style={{ marginTop: 10 }}>
                        <strong>{isRight ? 'Chính xác! +12 XP' : `Chưa đúng! Đáp án là: ${ex.answer}`}</strong> — {ex.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part II: Multiple Choice */}
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 14 }}>
              Phần II: Trắc nghiệm chuẩn sách (词语辨析做一做 • 病句 • 课文理解)
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {lesson.exercises.multipleChoice.map((ex, idx) => {
                const picked = mcAnswers[ex.id];
                const isRight = picked === ex.answer;
                return (
                  <div key={ex.id}>
                    <div style={{ marginBottom: 8 }}>
                      <span className="tag tag-indigo">{ex.type}</span>
                    </div>
                    <div className="zh" style={{ fontSize: 16.5, fontWeight: 700, marginBottom: 10 }}>
                      {idx + 1}. {ex.question}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {ex.options.map((opt, oIdx) => {
                        let cls = 'option-btn';
                        if (picked !== undefined) {
                          if (oIdx === ex.answer) cls += ' correct';
                          else if (oIdx === picked) cls += ' wrong';
                        }
                        return (
                          <button
                            key={oIdx}
                            className={cls}
                            disabled={picked !== undefined}
                            onClick={() => handleMcPick(ex, oIdx)}
                          >
                            <span className="option-letter">{['A', 'B', 'C', 'D'][oIdx]}</span>
                            <span className="zh">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {picked !== undefined && (
                      <div className={`explain-box ${isRight ? '' : 'warn'}`}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, marginBottom: 3 }}>
                          {isRight ? (
                            <>
                              <CheckCircle2 size={16} color="var(--jade)" /> Chính xác! +15 XP
                            </>
                          ) : (
                            <>
                              <XCircle size={16} color="var(--danger)" /> Chưa đúng! Đáp án là {['A', 'B', 'C', 'D'][ex.answer]}
                            </>
                          )}
                        </div>
                        <div style={{ color: 'var(--text-muted)' }}>{ex.explanation}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part III: Sentence Ordering */}
          {orderingList.length > 0 && (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <Shuffle size={18} color="var(--primary)" />
                <h3 style={{ fontSize: 16, fontWeight: 800 }}>
                  Phần III: Sắp xếp cụm từ thành câu hoàn chỉnh (连词成句)
                </h3>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
                Nhấn theo thứ tự các cụm từ bên dưới để ghép câu đúng ngữ pháp.
              </p>

              {orderingList.map((ord) => {
                const scrambled = scrambleChunks(ord.chunks);
                const picked = ordPicked[ord.id] || [];
                const checked = ordChecked[ord.id];
                return (
                  <div key={ord.id}>
                    <div
                      style={{
                        minHeight: 58,
                        padding: '10px 12px',
                        borderRadius: 12,
                        border: `1.5px dashed ${checked === true ? 'var(--jade)' : checked === false ? 'var(--danger)' : 'var(--border-strong)'}`,
                        background: 'var(--bg-subtle)',
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 8,
                        alignItems: 'center',
                        marginBottom: 12,
                      }}
                    >
                      {picked.length === 0 ? (
                        <span style={{ fontSize: 13.5, color: 'var(--text-soft)' }}>
                          Nhấn các cụm từ bên dưới để ghép câu tại đây...
                        </span>
                      ) : (
                        picked.map((chunkIdx) => (
                          <button
                            key={chunkIdx}
                            onClick={() => handleToggleOrdChunk(ord, chunkIdx)}
                            className="btn btn-sm zh"
                            style={{ background: 'var(--primary)', color: '#fff', fontSize: 15.5 }}
                          >
                            {ord.chunks[chunkIdx]}
                          </button>
                        ))
                      )}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                      {scrambled.map((item) => {
                        const used = picked.includes(item.idx);
                        return (
                          <button
                            key={item.idx}
                            disabled={used || checked !== undefined}
                            onClick={() => handleToggleOrdChunk(ord, item.idx)}
                            className="btn btn-sm btn-secondary zh"
                            style={{ opacity: used ? 0.35 : 1, fontSize: 15.5 }}
                          >
                            {item.text}
                          </button>
                        );
                      })}
                    </div>

                    {checked === undefined ? (
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          className="btn btn-primary btn-sm"
                          disabled={picked.length !== ord.chunks.length}
                          onClick={() => handleCheckOrdering(ord)}
                        >
                          Kiểm tra câu
                        </button>
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setOrdPicked((prev) => ({ ...prev, [ord.id]: [] }))}
                        >
                          Xóa ghép lại
                        </button>
                      </div>
                    ) : (
                      <div className={`explain-box ${checked ? '' : 'warn'}`}>
                        <div style={{ fontWeight: 700, marginBottom: 4 }}>
                          {checked ? 'Ghép câu chuẩn xác! +15 XP' : 'Thứ tự chưa chính xác!'}
                        </div>
                        <div className="zh" style={{ fontSize: 15.5, color: 'var(--jade)', fontWeight: 600 }}>
                          Câu đúng: {ord.answer}。
                        </div>
                        <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 3 }}>
                          Dịch: {ord.translation}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Part IV: Listening Dictation */}
          {currentDict && (
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Headphones size={18} color="var(--jade)" />
                  <h3 style={{ fontSize: 16, fontWeight: 800 }}>
                    Phần IV: Nghe chép chính tả từ & câu trong bài (听写练习)
                  </h3>
                </div>
                <span className="tag tag-jade">
                  Mục {(dictIdx % dictationItems.length) + 1} / {dictationItems.length} • {currentDict.kind}
                </span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
                <button className="btn btn-primary btn-sm" onClick={() => speakChinese(currentDict.target, { rate: 0.85 })}>
                  <Volume2 size={15} /> Nghe đọc chậm (0.85x)
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => speakChinese(currentDict.target, { rate: 1.0 })}>
                  <Volume2 size={15} /> Tốc độ chuẩn (1.0x)
                </button>
                <button className="btn btn-secondary btn-sm" onClick={() => setDictShowHint((h) => !h)}>
                  {dictShowHint ? <EyeOff size={14} /> : <Eye size={14} />} {dictShowHint ? 'Ẩn gợi ý' : 'Xem gợi ý Pinyin/Nghĩa'}
                </button>
              </div>

              {dictShowHint && (
                <div style={{ fontSize: 13.5, color: 'var(--gold)', background: 'var(--gold-soft)', padding: '8px 12px', borderRadius: 10, marginBottom: 12 }}>
                  Gợi ý: {currentDict.hint}
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  className="input zh"
                  style={{ flex: 1, minWidth: 240, fontSize: 17 }}
                  placeholder="Gõ lại chữ Hán bạn vừa nghe được..."
                  value={dictInput}
                  onChange={(e) => {
                    setDictInput(e.target.value);
                    setDictResult(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheckDictation();
                  }}
                />
                <button className="btn btn-jade" onClick={handleCheckDictation} disabled={!dictInput.trim()}>
                  Chấm chính tả
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setDictIdx((i) => (i + 1) % dictationItems.length);
                    setDictInput('');
                    setDictResult(null);
                    setDictShowHint(false);
                  }}
                >
                  Câu tiếp theo →
                </button>
              </div>

              {dictResult && (
                <div className={`explain-box ${dictResult === 'correct' ? '' : 'warn'}`} style={{ marginTop: 12 }}>
                  <strong>{dictResult === 'correct' ? 'Tuyệt vời! Nghe chép chính xác 100%! +12 XP' : 'Chưa khớp hoàn toàn!'}</strong>
                  <div className="zh" style={{ fontSize: 16, marginTop: 4, color: 'var(--jade)' }}>
                    Đáp án chuẩn: {currentDict.target}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>{currentDict.hint}</div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SECTION 5: LESSON SUMMARY WRITING (运用 缩写) */}
      {section === 'summary' && (
        <div className="grid-2" style={{ alignItems: 'start' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <h3 style={{ fontSize: 16, fontWeight: 800 }}>Vận dụng: Tóm tắt Bài {lesson.number} (缩写)</h3>
              <span className={`tag ${charCount >= 120 ? 'tag-jade' : 'tag-gold'}`}>{charCount} chữ Hán</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>
              Dựa vào dàn ý gợi ý (简述课文主要内容), tập tóm tắt bài khóa <strong>《{lesson.titleZh}》</strong> thành đoạn văn ngắn mạch lạc.
            </p>
            <textarea
              className="textarea zh"
              placeholder="Viết đoạn tóm tắt tiếng Trung của bạn tại đây..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', gap: 10 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowModel((m) => !m)}>
                {showModel ? 'Ẩn bài mẫu' : 'Xem bài tóm tắt mẫu'}
              </button>
              <button
                className="btn btn-jade btn-sm"
                disabled={charCount < 30}
                onClick={() => {
                  setShowModel(true);
                  onAddXp(30);
                }}
              >
                <Sparkles size={14} /> Hoàn thành (+30 XP)
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card">
              <h3 style={{ fontSize: 15, fontWeight: 800, marginBottom: 10 }}>Gợi ý thuật lại bài khóa (简述课文主要内容)</h3>
              <ul style={{ paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, color: 'var(--text-muted)' }}>
                {lesson.summaryGuide.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>

            {showModel && (
              <div className="card" style={{ borderColor: 'var(--jade)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <strong style={{ color: 'var(--jade)' }}>
                    Bài tóm tắt mẫu ({countChineseChars(lesson.summaryGuide.model)} chữ Hán)
                  </strong>
                  <button className="btn btn-secondary btn-sm" onClick={() => speakChinese(lesson.summaryGuide.model)}>
                    <Volume2 size={14} /> Nghe mẫu
                  </button>
                </div>
                <p className="zh" style={{ fontSize: 15.5, lineHeight: 1.85 }}>
                  {lesson.summaryGuide.model}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
