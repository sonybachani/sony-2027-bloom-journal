import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Sun,
  Target,
  BookOpen,
  Camera,
  Calendar,
  Heart,
  Wallet,
  LayoutGrid,
  BookHeart,
  Sparkles,
  Settings,
  MoreHorizontal,
  X,
  RotateCcw,
} from 'lucide-react';
import type { JournalState, MoodLevel, NavTab, UserProfile } from './core/types';
import sonyHeadImg from './assets/sony-head.png';
import { THEMES } from './core/themes';
import {
  isInitialDemoUrl,
  loadJournalState,
  resetDemoState,
  saveJournalState,
} from './core/storage';
import { getTodayKey, uid } from './core/imageUtils';
import { SonyBobblehead } from './modules/character/SonyBobblehead';
import { TodayPage } from './modules/today/TodayPage';
import { GoalsPage } from './modules/goals/GoalsPage';
import { StudyPage } from './modules/study/StudyPage';
import { InstagramPage } from './modules/instagram/InstagramPage';
import { CalendarPage } from './modules/calendar/CalendarPage';
import { HealthPage } from './modules/health/HealthPage';
import { FinancesPage } from './modules/finances/FinancesPage';
import { VisionBoardPage } from './modules/vision-board/VisionBoardPage';
import { JournalPage } from './modules/journal/JournalPage';
import { YearWrappedPage } from './modules/year-wrapped/YearWrappedPage';
import { SettingsPage } from './modules/settings/SettingsPage';

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: React.ReactNode }> = [
  { id: 'today', label: 'Today', icon: <Sun size={16} /> },
  { id: 'goals', label: 'Goals', icon: <Target size={16} /> },
  { id: 'study', label: 'Study & Flow', icon: <BookOpen size={16} /> },
  { id: 'instagram', label: 'Instagram', icon: <Camera size={16} /> },
  { id: 'calendar', label: 'Calendar', icon: <Calendar size={16} /> },
  { id: 'health', label: 'Health', icon: <Heart size={16} /> },
  { id: 'finances', label: 'Finances', icon: <Wallet size={16} /> },
  { id: 'vision', label: 'Vision Board', icon: <LayoutGrid size={16} /> },
  { id: 'journal', label: 'Journal & Dots', icon: <BookHeart size={16} /> },
  { id: 'wrapped', label: '2027 Wrapped', icon: <Sparkles size={16} /> },
  { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
];

export function App() {
  const [isDemo, setIsDemo] = useState<boolean>(() => isInitialDemoUrl());
  const [state, setState] = useState<JournalState>(() => loadJournalState(isInitialDemoUrl()));
  const [activeTab, setActiveTab] = useState<NavTab>('today');
  const [showMobileMore, setShowMobileMore] = useState(false);

  // Global Hurray Celebration state (mountain climber + floating mini-Sony toast)
  const [celebrating, setCelebrating] = useState(false);
  const [celebrationMsg, setCelebrationMsg] = useState('');
  const celebrationTimerRef = useRef<number | null>(null);

  // Context when launching Flow Timer directly from a Goal Task Page
  const [flowContext, setFlowContext] = useState<{
    goalId?: string;
    taskId?: string;
    trackId?: string;
    label?: string;
  } | null>(null);

  // Persist changes to isolated Personal or Demo storage
  useEffect(() => {
    saveJournalState(state, isDemo);
  }, [state, isDemo]);

  // Apply selected pastel glass theme CSS variables dynamically
  useEffect(() => {
    const theme = THEMES.find((t) => t.id === state.profile.theme) || THEMES[0];
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }, [state.profile.theme]);

  const triggerCelebration = useCallback((message: string) => {
    setCelebrating(true);
    setCelebrationMsg(message);
    setState((prev) => ({ ...prev, points: prev.points + 25 }));
    if (celebrationTimerRef.current) {
      window.clearTimeout(celebrationTimerRef.current);
    }
    celebrationTimerRef.current = window.setTimeout(() => {
      setCelebrating(false);
    }, 2600);
  }, []);

  const switchDemoMode = (nextDemo: boolean) => {
    setIsDemo(nextDemo);
    setState(loadJournalState(nextDemo));
    try {
      const url = new URL(window.location.href);
      if (nextDemo) url.searchParams.set('demo', '1');
      else url.searchParams.delete('demo');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  };

  const updateProfile = (patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  };

  const today = getTodayKey();
  const todayEntry = state.journalEntries.find((e) => e.date === today && !e.isMonthlyReset);

  const handleToggleHabit = (habitId: string) => {
    const target = state.habits.find((h) => h.id === habitId);
    const becomingDone = target ? !target.completedDates.includes(today) : false;
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((h) => {
        if (h.id !== habitId) return h;
        const exists = h.completedDates.includes(today);
        return {
          ...h,
          completedDates: exists
            ? h.completedDates.filter((d) => d !== today)
            : [...h.completedDates, today],
        };
      }),
    }));
    if (becomingDone && target) {
      triggerCelebration(`Hurray! Completed: ${target.title}`);
    }
  };

  const handleTogglePinnedSubtask = (goalId: string, taskId: string, subId: string) => {
    let completedTitle = '';
    setState((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => {
        if (g.id !== goalId) return g;
        return {
          ...g,
          tasks: g.tasks.map((t) => {
            if (t.id !== taskId) return t;
            const nextSubs = t.subtasks.map((s) => {
              if (s.id !== subId) return s;
              if (!s.done) completedTitle = s.title;
              return { ...s, done: !s.done };
            });
            const allDone = nextSubs.length > 0 && nextSubs.every((s) => s.done);
            return {
              ...t,
              subtasks: nextSubs,
              status: allDone ? 'done' : nextSubs.some((s) => s.done) ? 'in_progress' : t.status,
            };
          }),
        };
      }),
    }));
    if (completedTitle) triggerCelebration(`Sub-task crushed: ${completedTitle}`);
  };

  const handleCompleteStudySession = useCallback(
    (payload: {
      minutes: number;
      trackId?: string;
      goalId?: string;
      taskId?: string;
      label: string;
    }) => {
      setState((prev) => ({
        ...prev,
        studyLogs: [
          {
            id: uid('sl'),
            date: getTodayKey(),
            minutes: payload.minutes,
            trackId: payload.trackId,
            goalId: payload.goalId,
            taskId: payload.taskId,
            label: payload.label,
          },
          ...prev.studyLogs,
        ],
        studyTracks: prev.studyTracks.map((tr) =>
          tr.id === payload.trackId
            ? { ...tr, loggedMinutes: tr.loggedMinutes + payload.minutes }
            : tr
        ),
        goals: prev.goals.map((g) =>
          g.id === payload.goalId
            ? {
                ...g,
                tasks: g.tasks.map((t) =>
                  t.id === payload.taskId
                    ? { ...t, studyMinutesLogged: t.studyMinutesLogged + payload.minutes }
                    : t
                ),
              }
            : g
        ),
      }));
      triggerCelebration(`Flow Session Complete: ${payload.minutes}m logged! 🎉`);
    },
    [triggerCelebration]
  );

  const handleSaveTodayJournal = (text: string) => {
    if (!text.trim()) return;
    setState((prev) => {
      const existing = prev.journalEntries.find((e) => e.date === today && !e.isMonthlyReset);
      if (existing) {
        return {
          ...prev,
          journalEntries: prev.journalEntries.map((e) =>
            e.id === existing.id ? { ...e, text: text.trim(), mood: prev.moodByDate[today] } : e
          ),
        };
      }
      return {
        ...prev,
        journalEntries: [
          {
            id: uid('j'),
            date: today,
            mood: prev.moodByDate[today],
            text: text.trim(),
            tags: ['daily'],
          },
          ...prev.journalEntries,
        ],
      };
    });
  };

  const mobilePrimaryTabs: NavTab[] = ['today', 'goals', 'study', 'instagram'];

  return (
    <div className="app-shell">
      {/* Recruiter-Friendly Portfolio Showcase Header */}
      <div className="app-demo-banner">
        <div>
          <strong>Interactive Portfolio Showcase · Built by Sony Bachani</strong> — Tick any habit to watch the mountain climb, create a goal widget, or explore Weekly/Monthly &amp; 2027 Wrapped analytics.
        </div>
        <div className="app-demo-actions">
          <button
            type="button"
            className="btn btn-glass btn-sm"
            onClick={() => setState(resetDemoState())}
          >
            <RotateCcw size={13} /> Reset Demo
          </button>
          <a
            href="https://github.com/sonybachani/sony-2027-bloom-journal"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm"
            style={{ textDecoration: 'none' }}
          >
            View GitHub Code
          </a>
        </div>
      </div>

      {/* Mobile Top Bar */}
      <header className="mobile-topbar">
        <div className="mobile-brand">
          <img src={sonyHeadImg} alt="Sony" />
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.15rem', lineHeight: 1.1 }}>
              {state.profile.year} · {state.profile.wordForYear}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>
              Sony · Portfolio Showcase
            </div>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-glass btn-sm"
          onClick={() => setActiveTab('wrapped')}
        >
          <Sparkles size={13} /> Wrapped
        </button>
      </header>

      <div className="app-frame">
        {/* Desktop Floating Frosted-Glass Sidebar */}
        <aside className="glass-sidebar" aria-label="Main navigation">
          <div className="sidebar-brand">
            <div className="sidebar-year">{state.profile.year}</div>
            <div className="sidebar-word">{state.profile.wordForYear}</div>
          </div>

          <nav className="sidebar-nav">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  type="button"
                  className={`nav-item ${active ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <span className="nav-item-left">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {active && <span className="nav-dot" />}
                </button>
              );
            })}
          </nav>

          <div className="sidebar-footer">
            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={() => setState(resetDemoState())}
              style={{ width: '100%' }}
            >
              <RotateCcw size={13} /> Reset Demo Data
            </button>
          </div>
        </aside>

        {/* Main Active Module View */}
        <main className="main-stage" key={activeTab}>
          {activeTab === 'today' && (
            <TodayPage
              fullState={state}
              name={state.profile.name}
              wordForYear={state.profile.wordForYear}
              year={state.profile.year}
              points={state.points}
              scene={state.profile.scene}
              celebrating={celebrating}
              habits={state.habits}
              goals={state.goals}
              quickCaptures={state.quickCaptures}
              todayMood={state.moodByDate[today]}
              todayJournalText={todayEntry?.text || ''}
              journalEntries={state.journalEntries}
              onSceneChange={(scene) => updateProfile({ scene })}
              onToggleHabit={handleToggleHabit}
              onAddHabit={(habit) => setState((prev) => ({ ...prev, habits: [...prev.habits, habit] }))}
              onDeleteHabit={(id) =>
                setState((prev) => ({ ...prev, habits: prev.habits.filter((h) => h.id !== id) }))
              }
              onTogglePinnedSubtask={handleTogglePinnedSubtask}
              onAddQuickCapture={(item) => {
                setState((prev) => {
                  const nextInstagram =
                    item.tag === 'instagram'
                      ? [
                          {
                            id: uid('ig'),
                            title: item.text,
                            format: 'Reel' as const,
                            status: 'Idea' as const,
                            hook: '',
                            script: '',
                            shotList: '',
                          },
                          ...prev.instagramIdeas,
                        ]
                      : prev.instagramIdeas;
                  return {
                    ...prev,
                    quickCaptures: [item, ...prev.quickCaptures],
                    instagramIdeas: nextInstagram,
                  };
                });
              }}
              onToggleQuickCapture={(id) => {
                const item = state.quickCaptures.find((q) => q.id === id);
                setState((prev) => ({
                  ...prev,
                  quickCaptures: prev.quickCaptures.map((q) =>
                    q.id === id ? { ...q, done: !q.done } : q
                  ),
                }));
                if (item && !item.done) triggerCelebration(`Done: ${item.text}`);
              }}
              onDeleteQuickCapture={(id) =>
                setState((prev) => ({
                  ...prev,
                  quickCaptures: prev.quickCaptures.filter((q) => q.id !== id),
                }))
              }
              onSetMood={(mood: MoodLevel) =>
                setState((prev) => ({ ...prev, moodByDate: { ...prev.moodByDate, [today]: mood } }))
              }
              onSaveTodayJournal={handleSaveTodayJournal}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'goals' && (
            <GoalsPage
              goals={state.goals}
              geminiApiKey={state.profile.geminiApiKey}
              onChangeGoals={(goals) => setState((prev) => ({ ...prev, goals }))}
              onCelebrate={triggerCelebration}
              onStartFlowTimer={(ctx) => {
                setFlowContext(ctx);
                setActiveTab('study');
              }}
            />
          )}

          {activeTab === 'study' && (
            <StudyPage
              tracks={state.studyTracks}
              logs={state.studyLogs}
              flowBgId={state.profile.flowBgId}
              customFlowBgDataUrl={state.profile.customFlowBgDataUrl}
              flowContext={flowContext}
              onChangeBg={(flowBgId, customFlowBgDataUrl) =>
                updateProfile({ flowBgId, customFlowBgDataUrl })
              }
              onChangeTracks={(studyTracks) => setState((prev) => ({ ...prev, studyTracks }))}
              onCompleteSession={handleCompleteStudySession}
              onCelebrate={triggerCelebration}
            />
          )}

          {activeTab === 'instagram' && (
            <InstagramPage
              ideas={state.instagramIdeas}
              onChangeIdeas={(instagramIdeas) => setState((prev) => ({ ...prev, instagramIdeas }))}
              onCelebrate={triggerCelebration}
            />
          )}

          {activeTab === 'calendar' && (
            <CalendarPage
              events={state.calendarEvents}
              instagramIdeas={state.instagramIdeas}
              goals={state.goals}
              onChangeEvents={(calendarEvents) => setState((prev) => ({ ...prev, calendarEvents }))}
            />
          )}

          {activeTab === 'health' && (
            <HealthPage
              healthLogs={state.healthLogs}
              onUpdateDay={(date, log) =>
                setState((prev) => ({
                  ...prev,
                  healthLogs: { ...prev.healthLogs, [date]: log },
                }))
              }
              onCelebrate={triggerCelebration}
            />
          )}

          {activeTab === 'finances' && (
            <FinancesPage
              jars={state.savingsJars}
              entries={state.financeEntries}
              onChangeJars={(savingsJars) => setState((prev) => ({ ...prev, savingsJars }))}
              onChangeEntries={(financeEntries) => setState((prev) => ({ ...prev, financeEntries }))}
              onCelebrate={triggerCelebration}
            />
          )}

          {activeTab === 'vision' && (
            <VisionBoardPage
              cards={state.visionCards}
              onChangeCards={(visionCards) => setState((prev) => ({ ...prev, visionCards }))}
            />
          )}

          {activeTab === 'journal' && (
            <JournalPage
              year={state.profile.year}
              entries={state.journalEntries}
              moodByDate={state.moodByDate}
              onChangeEntries={(journalEntries) => setState((prev) => ({ ...prev, journalEntries }))}
              onSetMoodForDate={(date, mood) =>
                setState((prev) => ({ ...prev, moodByDate: { ...prev.moodByDate, [date]: mood } }))
              }
            />
          )}

          {activeTab === 'wrapped' && <YearWrappedPage state={state} />}

          {activeTab === 'settings' && (
            <SettingsPage
              state={state}
              isDemo={isDemo}
              onUpdateProfile={updateProfile}
              onRestoreState={(restored) => setState(restored)}
              onToggleDemoMode={switchDemoMode}
            />
          )}
        </main>
      </div>

      {/* Global Floating Sony Hands-Up "Hurray!" Celebration Toast */}
      {celebrating && (
        <div className="hurray-toast" role="status" aria-live="polite">
          <SonyBobblehead mode="climber" celebrating={true} size={52} />
          <div className="hurray-toast-text">
            <span className="hurray-toast-title">Hurray! ✨ +25 pts</span>
            <span className="hurray-toast-sub">{celebrationMsg}</span>
          </div>
        </div>
      )}

      {/* iPhone / Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.filter((item) => mobilePrimaryTabs.includes(item.id)).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mobile-tab-btn ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => {
              setActiveTab(item.id);
              setShowMobileMore(false);
            }}
          >
            {item.icon}
            <span>{item.label.split(' ')[0]}</span>
          </button>
        ))}
        <button
          type="button"
          className={`mobile-tab-btn ${showMobileMore || !mobilePrimaryTabs.includes(activeTab) ? 'active' : ''}`}
          onClick={() => setShowMobileMore(true)}
        >
          <MoreHorizontal size={16} />
          <span>More</span>
        </button>
      </nav>

      {/* Mobile More Modules Sheet */}
      {showMobileMore && (
        <div className="mobile-more-drawer" onClick={() => setShowMobileMore(false)}>
          <div className="mobile-more-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="panel-header" style={{ marginBottom: 4 }}>
              <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem' }}>
                All 2027 Spaces
              </strong>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setShowMobileMore(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="mobile-more-grid">
              {NAV_ITEMS.filter((item) => !mobilePrimaryTabs.includes(item.id)).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`btn ${activeTab === item.id ? 'btn-primary' : 'btn-glass'}`}
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => {
                    setActiveTab(item.id);
                    setShowMobileMore(false);
                  }}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
