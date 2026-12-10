import React, { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Sparkles, Timer, Trophy, Volume2, VolumeX } from 'lucide-react';
import { speakChinese } from '../utils/tts';

const BEST_TIME_KEY = 'hsk6_match_best_times_v1';

function loadBestTimes() {
  try {
    return JSON.parse(localStorage.getItem(BEST_TIME_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveBestTime(deckKey, ms) {
  try {
    const all = loadBestTimes();
    if (!all[deckKey] || ms < all[deckKey]) {
      all[deckKey] = ms;
      localStorage.setItem(BEST_TIME_KEY, JSON.stringify(all));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function MatchGame({
  words,
  deckKey = 'default',
  deckTitle = 'Từ vựng HSK 6',
  onAddXp,
}) {
  const [mode, setMode] = useState('meaning'); // 'meaning' | 'pinyin'
  const [audioOn, setAudioOn] = useState(true);
  const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'won'
  const [cards, setCards] = useState([]);
  const [selected, setSelected] = useState([]); // array of card ids (max 2)
  const [matchedPairIds, setMatchedPairIds] = useState(new Set());
  const [wrongIds, setWrongIds] = useState([]);
  const [penaltyCount, setPenaltyCount] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [bestTimeMs, setBestTimeMs] = useState(() => loadBestTimes()[`${deckKey}:${mode}`] || null);

  const startRef = useRef(0);
  const penaltyMsRef = useRef(0);

  const pairCount = Math.min(6, words.length);
  const storageKey = `${deckKey}:${mode}`;

  useEffect(() => {
    setBestTimeMs(loadBestTimes()[storageKey] || null);
    setPhase('ready');
    setCards([]);
    setSelected([]);
    setMatchedPairIds(new Set());
    setWrongIds([]);
    setElapsedMs(0);
    setPenaltyCount(0);
    setIsNewRecord(false);
  }, [storageKey, words]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const id = setInterval(() => {
      setElapsedMs(Date.now() - startRef.current + penaltyMsRef.current);
    }, 100);
    return () => clearInterval(id);
  }, [phase]);

  const startGame = () => {
    const picked = shuffleArray(words).slice(0, pairCount);
    const deck = [];
    picked.forEach((w) => {
      deck.push({
        uid: `${w.id}-zh`,
        pairId: w.id,
        side: 'zh',
        hanzi: w.hanzi,
        text: w.hanzi,
        sub: '',
      });
      deck.push({
        uid: `${w.id}-tr`,
        pairId: w.id,
        side: 'tr',
        hanzi: w.hanzi,
        text: mode === 'meaning' ? w.meaning : w.pinyin,
        sub: mode === 'meaning' ? `Hán-Việt: ${w.hanViet}` : `Hán-Việt: ${w.hanViet}`,
      });
    });

    setCards(shuffleArray(deck));
    setSelected([]);
    setMatchedPairIds(new Set());
    setWrongIds([]);
    setPenaltyCount(0);
    setIsNewRecord(false);
    penaltyMsRef.current = 0;
    startRef.current = Date.now();
    setElapsedMs(0);
    setPhase('playing');
  };

  const handleCardClick = (card) => {
    if (phase !== 'playing') return;
    if (matchedPairIds.has(card.pairId)) return;
    if (wrongIds.length > 0) return;

    // Deselect if clicking the same card
    if (selected.length === 1 && selected[0].uid === card.uid) {
      setSelected([]);
      return;
    }

    if (selected.length === 0) {
      setSelected([card]);
      if (audioOn && card.side === 'zh') {
        speakChinese(card.hanzi, { rate: 1.0 });
      }
      return;
    }

    // Second card selected
    const first = selected[0];
    if (first.pairId === card.pairId && first.side !== card.side) {
      // Correct match!
      if (audioOn) speakChinese(card.hanzi, { rate: 1.0 });
      const nextMatched = new Set(matchedPairIds);
      nextMatched.add(card.pairId);
      setMatchedPairIds(nextMatched);
      setSelected([]);

      if (nextMatched.size === pairCount) {
        const finalMs = Date.now() - startRef.current + penaltyMsRef.current;
        setElapsedMs(finalMs);
        setPhase('won');
        const newRec = saveBestTime(storageKey, finalMs);
        setIsNewRecord(newRec);
        setBestTimeMs(loadBestTimes()[storageKey] || finalMs);
        onAddXp?.(25);
      }
    } else {
      // Wrong match -> +1.5s penalty & red shake
      penaltyMsRef.current += 1500;
      setPenaltyCount((c) => c + 1);
      setWrongIds([first.uid, card.uid]);
      setSelected([]);
      setTimeout(() => {
        setWrongIds([]);
      }, 450);
    }
  };

  const formatSec = (ms) => `${(ms / 1000).toFixed(1)}s`;

  if (words.length < 3) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 40 }}>
        <p style={{ color: 'var(--text-muted)' }}>Cần ít nhất 3 từ vựng trong bộ lọc hiện tại để chơi ghép thẻ.</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: 880, margin: '0 auto' }}>
      {/* Top Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
          marginBottom: 18,
          paddingBottom: 14,
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="tag tag-primary">Ghép thẻ kiểu Quizlet</span>
            <span style={{ fontSize: 13, color: 'var(--text-soft)', fontWeight: 600 }}>
              {pairCount} cặp ({pairCount * 2} thẻ)
            </span>
          </div>
          <h3 style={{ fontSize: 17, fontWeight: 800, marginTop: 4 }}>{deckTitle}</h3>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <div className="tabs">
            <button
              className={`tab-btn ${mode === 'meaning' ? 'active' : ''}`}
              onClick={() => setMode('meaning')}
            >
              Hán tự ↔ Nghĩa
            </button>
            <button
              className={`tab-btn ${mode === 'pinyin' ? 'active' : ''}`}
              onClick={() => setMode('pinyin')}
            >
              Hán tự ↔ Pinyin
            </button>
          </div>

          <button
            className="icon-btn"
            onClick={() => setAudioOn((a) => !a)}
            title={audioOn ? 'Tắt âm thanh đọc từ' : 'Bật âm thanh đọc từ'}
          >
            {audioOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>

          {bestTimeMs && (
            <span className="stat-pill xp" title="Kỷ lục nhanh nhất của bộ từ này">
              <Trophy size={14} /> Kỷ lục: {formatSec(bestTimeMs)}
            </span>
          )}
        </div>
      </div>

      {/* READY SCREEN */}
      {phase === 'ready' && (
        <div style={{ textAlign: 'center', padding: '36px 20px' }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: 'var(--primary-soft)',
              color: 'var(--primary)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 14px',
            }}
          >
            <Timer size={32} />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Sẵn sàng ghép thẻ siêu tốc chưa?</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 480, margin: '0 auto 22px', fontSize: 14.5 }}>
            Chọn từng cặp <strong>Chữ Hán</strong> và <strong>{mode === 'meaning' ? 'Nghĩa tiếng Việt' : 'Pinyin'}</strong> tương ứng để làm sạch bảng nhanh nhất có thể. Ghép sai sẽ bị cộng thêm <strong>+1.5 giây</strong>!
          </p>
          <button className="btn btn-primary" onClick={startGame} style={{ padding: '12px 28px', fontSize: 15 }}>
            <Play size={16} /> Bắt đầu chơi ngay
          </button>
        </div>
      )}

      {/* PLAYING BOARD */}
      {phase === 'playing' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="stat-pill fire" style={{ fontSize: 16, padding: '6px 14px' }}>
                <Timer size={16} /> {formatSec(elapsedMs)}
              </span>
              {penaltyCount > 0 && (
                <span className="tag" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
                  Sai {penaltyCount} lần (+{(penaltyCount * 1.5).toFixed(1)}s)
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--jade)' }}>
                Đã ghép: {matchedPairIds.size} / {pairCount}
              </span>
              <button className="btn btn-secondary btn-sm" onClick={startGame}>
                <RotateCcw size={14} /> Chơi lại
              </button>
            </div>
          </div>

          <div className="match-grid">
            {cards.map((card) => {
              const isMatched = matchedPairIds.has(card.pairId);
              const isSelected = selected.some((s) => s.uid === card.uid);
              const isWrong = wrongIds.includes(card.uid);

              let cls = 'match-card';
              if (isMatched) cls += ' matched';
              else if (isWrong) cls += ' wrong';
              else if (isSelected) cls += ' selected';

              return (
                <button
                  key={card.uid}
                  className={cls}
                  disabled={isMatched}
                  onClick={() => handleCardClick(card)}
                >
                  {card.side === 'zh' ? (
                    <span className="zh-serif" style={{ fontSize: card.text.length > 3 ? 21 : 26, fontWeight: 700 }}>
                      {card.text}
                    </span>
                  ) : (
                    <div>
                      <div style={{ fontSize: mode === 'pinyin' ? 17 : 13.5, fontWeight: 700, lineHeight: 1.35 }}>
                        {card.text}
                      </div>
                      {card.sub && (
                        <div style={{ fontSize: 11.5, color: 'var(--text-soft)', marginTop: 4 }}>{card.sub}</div>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* VICTORY SCREEN */}
      {phase === 'won' && (
        <div style={{ textAlign: 'center', padding: '32px 20px' }}>
          <div style={{ fontSize: 44, fontWeight: 800, color: 'var(--jade)', lineHeight: 1.1 }}>
            {formatSec(elapsedMs)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
            {isNewRecord && (
              <span className="tag tag-gold" style={{ fontSize: 13 }}>
                <Trophy size={14} /> Kỷ lục cá nhân mới!
              </span>
            )}
            <span className="tag tag-jade" style={{ fontSize: 13 }}>
              <Sparkles size={14} /> +25 XP
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', marginTop: 12, fontSize: 14.5 }}>
            {penaltyCount === 0
              ? 'Hoàn hảo! Không sai một cặp nào — phản xạ từ vựng HSK 6 cực đỉnh!'
              : `Bạn đã hoàn thành toàn bộ ${pairCount} cặp (bị phạt ${penaltyCount} lần). Thử chơi lại để phá kỷ lục nhé!`}
          </p>
          <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={startGame}>
              <RotateCcw size={16} /> Chơi ván mới ({words.length > pairCount ? 'từ ngẫu nhiên' : 'xáo lại thẻ'})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
