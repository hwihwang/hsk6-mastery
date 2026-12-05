import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  Flame,
  Headphones,
  LayoutDashboard,
  Menu,
  Moon,
  PenTool,
  Scale,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import TextbookModule from './components/TextbookModule';
import VocabModule from './components/VocabModule';
import GrammarSynonymsModule from './components/GrammarSynonymsModule';
import ReadingWritingModule from './components/ReadingWritingModule';
import ListeningModule from './components/ListeningModule';
import MockAndMistakesModule from './components/MockAndMistakesModule';
import { computeNextSrs, loadProgress, saveProgress } from './utils/storage';
import { VOCAB_DATA } from './data/vocab';
import { TEXTBOOK_LESSONS } from './data/textbookLessons';

const ALL_VOCAB_IDS = [
  ...TEXTBOOK_LESSONS.flatMap((l) => l.vocab.map((v) => v.id)),
  ...VOCAB_DATA.map((v) => v.id),
];

const NAV_ITEMS = [
  { id: 'textbook', label: 'Giáo trình chuẩn HSK 6', icon: BookOpen },
  { id: 'dashboard', label: 'Tổng quan lộ trình', icon: LayoutDashboard },
  { id: 'vocab', label: 'Flashcard SRS & Từ điển', icon: Brain },
  { id: 'grammar', label: 'Ngữ pháp 语病 & Cận nghĩa', icon: Scale },
  { id: 'reading', label: 'Đọc hiểu & Viết 缩写', icon: PenTool },
  { id: 'listening', label: 'Luyện Nghe & Shadowing', icon: Headphones },
  { id: 'mock', label: 'Thi thử & Sổ lỗi sai', icon: Award },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('textbook');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
    document.documentElement.setAttribute('data-theme', progress.darkMode ? 'dark' : 'light');
  }, [progress]);

  const handleAddXp = (amount) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      dailyXp: prev.dailyXp + amount,
    }));
  };

  const handleRateSrs = (vocabId, quality) => {
    setProgress((prev) => {
      const next = computeNextSrs(prev.srs[vocabId], quality);
      const xpGain = quality === 'again' ? 2 : quality === 'hard' ? 5 : 8;
      return {
        ...prev,
        srs: { ...prev.srs, [vocabId]: next },
        xp: prev.xp + xpGain,
        dailyXp: prev.dailyXp + xpGain,
      };
    });
  };

  const handleToggleBookmark = (vocabId) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(vocabId);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((id) => id !== vocabId) : [...prev.bookmarks, vocabId],
      };
    });
  };

  const handleRecordMistake = (mistake) => {
    setProgress((prev) => {
      if (prev.mistakes.some((m) => m.id === mistake.id)) return prev;
      return {
        ...prev,
        mistakes: [{ ...mistake, addedAt: Date.now() }, ...prev.mistakes],
      };
    });
  };

  const handleResolveMistake = (id) => {
    setProgress((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.id !== id),
      xp: prev.xp + 5,
      dailyXp: prev.dailyXp + 5,
    }));
  };

  const handleUpdateStat = (key, isCorrect) => {
    setProgress((prev) => {
      const s = { ...prev.stats };
      if (key === 'writing') {
        s.writingDone = (s.writingDone || 0) + 1;
      } else {
        s[`${key}Total`] = (s[`${key}Total`] || 0) + 1;
        if (isCorrect) s[`${key}Correct`] = (s[`${key}Correct`] || 0) + 1;
      }
      return { ...prev, stats: s };
    });
  };

  const navigate = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const dailyPct = Math.min(100, Math.round((progress.dailyXp / progress.dailyGoal) * 100));
  const dueCount = ALL_VOCAB_IDS.filter((id) => !progress.srs[id] || progress.srs[id].nextReview <= Date.now()).length;

  return (
    <div className="app-shell">
      {/* Mobile Sidebar Overlay */}
      <div
        className={`sidebar-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Left Sidebar */}
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-seal zh-serif">六</div>
          <div>
            <div className="brand-title">HSK6 Mastery</div>
            <div className="brand-sub">Luyện thi & Nâng trình nhanh</div>
          </div>
          <button
            className="menu-btn"
            style={{ marginLeft: 'auto' }}
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Đóng menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const badge =
              item.id === 'vocab'
                ? dueCount
                : item.id === 'mock' && progress.mistakes.length > 0
                ? progress.mistakes.length
                : null;
            return (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => navigate(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {badge !== null && <span className="nav-badge">{badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="daily-mini">
            <div className="daily-mini-head">
              <span>Mục tiêu hôm nay</span>
              <span style={{ color: 'var(--primary)' }}>
                {progress.dailyXp}/{progress.dailyGoal} XP
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${dailyPct}%` }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setMobileMenuOpen(true)} aria-label="Mở menu">
              <Menu size={20} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700 }}>
              <BookOpen size={17} color="var(--primary)" />
              <span>{NAV_ITEMS.find((n) => n.id === activeTab)?.label}</span>
            </div>
          </div>

          <div className="topbar-stats">
            <div className="stat-pill fire" title="Chuỗi ngày học liên tiếp">
              <Flame size={15} /> {progress.streak} ngày
            </div>
            <div className="stat-pill xp" title="Tổng điểm kinh nghiệm">
              <Sparkles size={15} /> {progress.xp} XP
            </div>
            <button
              className="icon-btn"
              onClick={() => setProgress((p) => ({ ...p, darkMode: !p.darkMode }))}
              title={progress.darkMode ? 'Chế độ sáng' : 'Chế độ tối bảo vệ mắt'}
            >
              {progress.darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        <main className="content">
          {activeTab === 'textbook' && (
            <TextbookModule
              progress={progress}
              onRateSrs={handleRateSrs}
              onToggleBookmark={handleToggleBookmark}
              onAddXp={handleAddXp}
              onRecordMistake={handleRecordMistake}
            />
          )}
          {activeTab === 'dashboard' && <Dashboard progress={progress} onNavigate={navigate} />}
          {activeTab === 'vocab' && (
            <VocabModule
              progress={progress}
              onRateSrs={handleRateSrs}
              onToggleBookmark={handleToggleBookmark}
              onAddXp={handleAddXp}
              onRecordMistake={handleRecordMistake}
            />
          )}
          {activeTab === 'grammar' && (
            <GrammarSynonymsModule
              onAddXp={handleAddXp}
              onRecordMistake={handleRecordMistake}
              onUpdateStat={handleUpdateStat}
            />
          )}
          {activeTab === 'reading' && (
            <ReadingWritingModule
              onAddXp={handleAddXp}
              onRecordMistake={handleRecordMistake}
              onUpdateStat={handleUpdateStat}
            />
          )}
          {activeTab === 'listening' && (
            <ListeningModule
              onAddXp={handleAddXp}
              onRecordMistake={handleRecordMistake}
              onUpdateStat={handleUpdateStat}
            />
          )}
          {activeTab === 'mock' && (
            <MockAndMistakesModule
              progress={progress}
              onAddXp={handleAddXp}
              onRecordMistake={handleRecordMistake}
              onResolveMistake={handleResolveMistake}
            />
          )}
        </main>
      </div>
    </div>
  );
}
