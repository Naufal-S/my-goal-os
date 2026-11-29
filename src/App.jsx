import PracticalLabs from './PracticalLabs';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, ArrowRight, Bell, BookOpen, CalendarCheck,
  CalendarDays, Check, ChevronDown, CircleHelp, Clock3,
  Code2, FileText, Flame, GraduationCap, LayoutDashboard,
  Menu, Moon, MoreHorizontal, Plus, Search, Settings,
  ShieldCheck, Sun, Target, TrendingUp, X
} from 'lucide-react';

import { roadmapTracks, roadmapStatusOptions } from './roadmapData';

/* -------------------------------------------------------
   NAVIGATION AND INITIAL DATA
------------------------------------------------------- */

const navigation = [
  {
    label: 'Overview',
    items: [
      { name: 'Dashboard', icon: LayoutDashboard },
      { name: 'My Goals', icon: Target },
      { name: 'Attendance', icon: CalendarCheck },
      { name: 'Smart Planner', icon: CalendarDays }
    ]
  },
  {
    label: 'Learning',
    items: [
      { name: 'Complete Roadmap', icon: BookOpen },
      { name: 'GATE ECE 2028', icon: GraduationCap },
      { name: 'Practical Labs', icon: Activity },
      { name: 'Assessments', icon: ShieldCheck }
    ]
  },
  {
    label: 'Career & Progress',
    items: [
      { name: 'Analytics', icon: TrendingUp },
      { name: 'Study Journal', icon: FileText },
      { name: 'Projects & Research', icon: Code2 },
      { name: 'Career & Internships', icon: Target }
    ]
  }
];


const initialGoals = [
  {
    id: 1,
    title: 'GATE ECE 2028',
    subtitle: 'Exam preparation',
    icon: GraduationCap,
    color: 'violet',
    progress: 0,
    meta: 'Target · 2028'
  },
  {
    id: 2,
    title: 'Semiconductor Engineering',
    subtitle: 'RTL design & VLSI',
    icon: Activity,
    color: 'blue',
    progress: 0,
    meta: 'Career roadmap · 2028'
  },
  {
    id: 3,
    title: 'Embedded Systems',
    subtitle: 'Supporting skill',
    icon: Code2,
    color: 'teal',
    progress: 0,
    meta: 'Practical learning'
  },
  {
    id: 4,
    title: 'LOGICSCAN AI',
    subtitle: 'Personal hardware project',
    icon: ShieldCheck,
    color: 'orange',
    progress: 0,
    meta: 'Not started'
  }
];


const initialTasks = [
  {
    id: 1,
    title: 'Digital Electronics – Number systems',
    category: 'GATE ECE',
    time: '7:00 – 8:00 AM',
    duration: '60 min',
    done: true,
    color: 'violet'
  },
  {
    id: 2,
    title: 'C programming fundamentals',
    category: 'Programming',
    time: '4:30 – 5:30 PM',
    duration: '60 min',
    done: false,
    color: 'blue'
  },
  {
    id: 3,
    title: 'Verilog – Introduction',
    category: 'RTL / VLSI',
    time: '6:00 – 7:00 PM',
    duration: '60 min',
    done: false,
    color: 'teal'
  },
  {
    id: 4,
    title: 'LOGICSCAN AI project work',
    category: 'Project',
    time: '8:00 – 9:00 PM',
    duration: '60 min',
    done: false,
    color: 'orange'
  }
];

const pageDescriptions = {
  'My Goals': 'Organize your long-term ambitions into clear, measurable goals.',
  Attendance: 'Build consistency by recording the work you actually complete.',
  'Smart Planner': 'Create your own timetable and organize your day.',
  'Complete Roadmap': 'Explore your complete engineering learning journey, from fundamentals to industry-level skills.',
  'GATE ECE 2028': 'Prepare systematically for GATE ECE with subject-wise topics and revision tracking.',
  'Practical Labs': 'Track hands-on experiments, coding exercises and hardware implementation.',
  Assessments: 'Measure your understanding through quizzes, tests and topic assessments.',
  Analytics: 'Understand your consistency, study time and progress over time.',
  'Study Journal': 'Keep a record of what you learn, practice and discover.',
  'Projects & Research': 'Manage engineering projects, research work and technical documentation.',
  'Career & Internships': 'Prepare your technical portfolio, internships, resume and semiconductor engineering career.',
  Settings: 'Manage your profile, preferences and MY GOAL OS experience.'
};

const DAYS = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday',
  'Friday', 'Saturday', 'Sunday'
];

const COLORS = ['violet', 'blue', 'teal', 'orange'];

const CATEGORIES = [
  'GATE ECE', 'RTL / VLSI', 'Embedded Systems',
  'Programming', 'College', 'Project', 'Personal', 'Other'
];

const STATUS_OPTIONS = ['Not Started', 'Done', 'Partial', 'Missed'];

/* -------------------------------------------------------
   HELPER FUNCTIONS
------------------------------------------------------- */

function dateLabel() {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());
}

function getTodayName() {
  const day = new Date().getDay();
  return DAYS[day === 0 ? 6 : day - 1];
}

function timeToMinutes(time) {
  if (!time) return 0;
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function formatTime(time) {
  if (!time) return '';

  const [hours, minutes] = time.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

function getDuration(start, end) {
  const duration = timeToMinutes(end) - timeToMinutes(start);

  if (duration <= 0) return 'Invalid duration';

  const hours = Math.floor(duration / 60);
  const minutes = duration % 60;

  if (hours && minutes) return `${hours}h ${minutes}m`;
  if (hours) return `${hours}h`;
  return `${minutes}m`;
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

/* -------------------------------------------------------
   MAIN APPLICATION
------------------------------------------------------- */

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('mgo-theme') || 'dark'
  );

  const [page, setPage] = useState('Dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [tasks, setTasks] = useState(() =>
    readStorage('mgo-demo-tasks', initialTasks)
  );

  const [goals] = useState(initialGoals);

  const [learningProgress, setLearningProgress] = useState(() =>
    readStorage('mgo-learning-progress-v1', {})
  );

  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [newTask, setNewTask] = useState('');

  const [profileName, setProfileName] = useState(
    () => localStorage.getItem('mgo-profile') || 'My workspace'
  );

  const completed = tasks.filter(task => task.done).length;

  const attendance = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const totalMinutes = tasks
    .filter(task => task.done)
    .reduce((sum, task) => sum + parseInt(task.duration, 10), 0);

  useEffect(() => {
    localStorage.setItem('mgo-theme', theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('mgo-demo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('mgo-profile', profileName);
  }, [profileName]);

  useEffect(() => {
    localStorage.setItem(
      'mgo-learning-progress-v1',
      JSON.stringify(learningProgress)
    );
  }, [learningProgress]);

  const toggleTask = id => {
    setTasks(old =>
      old.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const addTask = event => {
    event.preventDefault();

    if (!newTask.trim()) return;

    setTasks(old => [
      ...old,
      {
        id: Date.now(),
        title: newTask.trim(),
        category: 'Personal',
        time: 'Unscheduled',
        duration: '30 min',
        done: false,
        color: 'blue'
      }
    ]);

    setNewTask('');
    setShowQuickAdd(false);
    setPage('Dashboard');
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark">
            <Target size={21} />
          </div>

          <div>
            <div className="brand-name">
              MY GOAL <span>OS</span>
            </div>
            <div className="brand-caption">PERSONAL COMMAND CENTER</div>
          </div>

          <button
            className="icon-btn mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <button className="workspace-switch">
          <div className="workspace-avatar">M</div>
          <div className="workspace-copy">
            <strong>{profileName}</strong>
            <span>Personal workspace</span>
          </div>
          <ChevronDown size={15} />
        </button>

        <div className="nav-scroll">
          {navigation.map(group => (
            <div className="nav-group" key={group.label}>
              <div className="nav-label">{group.label}</div>

              {group.items.map(item => (
                <button
                  key={item.name}
                  className={`nav-item ${page === item.name ? 'active' : ''}`}
                  onClick={() => {
                    setPage(item.name);
                    setMobileOpen(false);
                  }}
                >
                  <item.icon size={18} />
                  <span>{item.name}</span>

                  {item.name === 'Attendance' && (
                    <span className="nav-count">{attendance}%</span>
                  )}
                </button>
              ))}
            </div>
          ))}

          <div className="nav-group">
            <div className="nav-label">Preferences</div>

            <button
              className={`nav-item ${page === 'Settings' ? 'active' : ''}`}
              onClick={() => {
                setPage('Settings');
                setMobileOpen(false);
              }}
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>

            <button
              className="nav-item"
              onClick={() =>
                alert('Help and guidance will be added in a later phase.')
              }
            >
              <CircleHelp size={18} />
              <span>Help & guidance</span>
            </button>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="streak-card">
            <div className="streak-top">
              <div className="streak-icon">
                <Flame size={16} />
              </div>
              <span>CONSISTENCY</span>
              <MoreHorizontal size={17} />
            </div>

            <div className="streak-number">Start your streak</div>
            <div className="streak-sub">
              Show up today. Build momentum.
            </div>

            <div className="streak-dots">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                <div
                  className={
                    index === new Date().getDay() % 7 ? 'today' : ''
                  }
                  key={index}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-footer">
            <span>MY GOAL OS</span>
            <span>v2.0 · PHASE 2</span>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <button
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-btn mobile-menu"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>

            <div className="breadcrumb">
              Workspace <span>/</span> <strong>{page}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="date-chip">
              <CalendarDays size={15} />
              <span>{dateLabel()}</span>
            </div>

            <button
              className="icon-btn search-btn"
              title="Search"
              onClick={() => setPage('Complete Roadmap')}
            >
              <Search size={18} />
            </button>

            <button
              className="icon-btn notification-btn"
              title="Notifications"
              onClick={() =>
                alert('Notifications will be connected in a later phase.')
              }
            >
              <Bell size={18} />
              <i />
            </button>

            <div className="top-divider" />

            <button
              className="theme-toggle"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <div className="profile-avatar">M</div>
          </div>
        </header>

        <div className="page-content">
          {page === 'Dashboard' ? (
            <>
              <section className="welcome-row">
                <div>
                  <div className="eyebrow">
                    <span className="live-dot" />
                    YOUR PERSONAL COMMAND CENTER
                  </div>

                  <h1>
                    Make today <span>count.</span>
                  </h1>

                  <p className="page-subtitle">
                    A little progress every day adds up to extraordinary
                    results.
                  </p>
                </div>

                <button
                  className="primary-btn"
                  onClick={() => setShowQuickAdd(true)}
                >
                  <Plus size={17} /> Add a task
                </button>
              </section>

              <section className="stat-grid">
                <StatCard
                  icon={CalendarCheck}
                  label="Today's attendance"
                  value={`${attendance}%`}
                  note={`${completed} of ${tasks.length} tasks completed`}
                  trend={attendance >= 50 ? 'On your way' : 'Your day is starting'}
                  tone="blue"
                />

                <StatCard
                  icon={Clock3}
                  label="Focused study time"
                  value={`${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`}
                  note="Time from completed demo tasks"
                  trend="Today's total"
                  tone="violet"
                />

                <StatCard
                  icon={Target}
                  label="Active goals"
                  value={String(goals.length).padStart(2, '0')}
                  note="Across your priority areas"
                  trend="Keep moving forward"
                  tone="teal"
                />

                <StatCard
                  icon={Flame}
                  label="Current streak"
                  value="—"
                  note="Streak tracking starts in a later phase"
                  trend="Your next habit starts today"
                  tone="orange"
                />
              </section>

              <section className="dashboard-grid">
                <div className="panel tasks-panel">
                  <div className="panel-heading">
                    <div>
                      <div className="section-kicker">YOUR SCHEDULE</div>
                      <h2>Today's focus</h2>
                    </div>

                    <button
                      className="text-btn"
                      onClick={() => setPage('Smart Planner')}
                    >
                      Open planner <ArrowRight size={15} />
                    </button>
                  </div>

                  <div className="task-progress">
                    <div className="progress-copy">
                      <span>Daily completion</span>
                      <strong>{completed}/{tasks.length} tasks</strong>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${attendance}%` }}
                      />
                    </div>
                  </div>

                  <div className="task-list">
                    {tasks.map(task => (
                      <div
                        className={`task-row ${task.done ? 'task-done' : ''}`}
                        key={task.id}
                      >
                        <button
                          className={`task-check ${task.done ? 'checked' : ''}`}
                          onClick={() => toggleTask(task.id)}
                          aria-label={task.done ? 'Mark incomplete' : 'Mark complete'}
                        >
                          {task.done && <Check size={14} />}
                        </button>

                        <div className={`task-color ${task.color}`} />

                        <div className="task-main">
                          <div className="task-title">{task.title}</div>
                          <div className="task-meta">
                            <span>{task.category}</span>
                            <i />
                            <span>{task.time}</span>
                          </div>
                        </div>

                        <span className="task-duration">{task.duration}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    className="add-task-line"
                    onClick={() => setShowQuickAdd(true)}
                  >
                    <Plus size={16} /> Add another task
                  </button>
                </div>

                <div className="panel goals-panel">
                  <div className="panel-heading">
                    <div>
                      <div className="section-kicker">THE BIG PICTURE</div>
                      <h2>Your active goals</h2>
                    </div>

                    <button
                      className="more-btn"
                      onClick={() => setPage('My Goals')}
                    >
                      <ArrowRight size={17} />
                    </button>
                  </div>

                  <div className="goal-list">
                    {goals.map(goal => (
                      <div className="goal-row" key={goal.id}>
                        <div className={`goal-icon ${goal.color}`}>
                          <goal.icon size={18} />
                        </div>

                        <div className="goal-info">
                          <div className="goal-title">{goal.title}</div>
                          <div className="goal-subtitle">{goal.subtitle}</div>

                          <div className="goal-progress">
                            <div className="progress-track">
                              <div
                                className={`progress-fill ${goal.color}`}
                                style={{ width: `${goal.progress}%` }}
                              />
                            </div>
                            <span>{goal.progress}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    className="add-task-line"
                    onClick={() => setPage('My Goals')}
                  >
                    <Target size={15} /> View all goals
                  </button>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel weekly-panel">
                  <div className="panel-heading">
                    <div>
                      <div className="section-kicker">BUILD CONSISTENCY</div>
                      <h2>This week's rhythm</h2>
                    </div>
                    <span className="muted-tag">Preview</span>
                  </div>

                  <div className="week-chart">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(
                      (day, index) => (
                        <div className="week-day" key={day}>
                          <div className="bar-area">
                            <div
                              className={`week-bar ${
                                index === new Date().getDay() - 1
                                  ? 'bar-today'
                                  : ''
                              }`}
                              style={{
                                height: [58, 76, 44, 88, 35, 0, 0][index] + '%'
                              }}
                            />
                          </div>
                          <span>{day}</span>
                        </div>
                      )
                    )}
                  </div>

                  <div className="chart-foot">
                    <span>
                      <i className="legend-dot" /> Completed focus sessions
                    </span>
                    <span>Sample preview data</span>
                  </div>
                </div>

                <div className="quote-panel">
                  <div className="quote-mark">“</div>
                  <p>Don't break the chain. Make the next small move.</p>
                  <span>YOUR DAILY REMINDER</span>
                  <div className="quote-orbit orbit-one" />
                  <div className="quote-orbit orbit-two" />
                </div>
              </section>

              <div className="phase-note">
                <ShieldCheck size={16} />
                <span>
                  <strong>Phase 2:</strong> Your engineering roadmap now
                  tracks topic-level learning progress. Other dashboard
                  metrics still include Phase 1 sample data.
                </span>
              </div>
            </>
          ) 
: page === 'Smart Planner' ? (
  <SmartPlanner />
) : page === 'Practical Labs' ? (
  <PracticalLabs />
) : page === 'Complete Roadmap' || page === 'GATE ECE 2028' ? (
  <RoadmapExplorer
    key={page}
    tracks={roadmapTracks}
    progress={learningProgress}
    setProgress={setLearningProgress}
    initialTrack={page === 'GATE ECE 2028' ? 'gate' : null}
  />
) : (
  <PagePlaceholder

              page={page}
              goals={goals}
              tasks={tasks}
              profileName={profileName}
              setProfileName={setProfileName}
              setPage={setPage}
            />
          )}
        </div>
      </main>

      {showQuickAdd && (
        <div
          className="modal-backdrop"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setShowQuickAdd(false);
            }
          }}
        >
          <form className="quick-modal" onSubmit={addTask}>
            <div className="modal-heading">
              <div>
                <div className="section-kicker">QUICK CAPTURE</div>
                <h2>Add a task</h2>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowQuickAdd(false)}
              >
                <X size={18} />
              </button>
            </div>

            <label htmlFor="task-name">Task name</label>

            <input
              id="task-name"
              autoFocus
              value={newTask}
              onChange={event => setNewTask(event.target.value)}
              placeholder="What do you want to work on?"
            />

            <div className="modal-hint">
              This is a quick task. Full scheduling is available in Smart Planner.
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="secondary-btn"
                onClick={() => setShowQuickAdd(false)}
              >
                Cancel
              </button>

              <button className="primary-btn" type="submit">
                <Plus size={16} /> Add task
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   SMART PLANNER
------------------------------------------------------- */

function SmartPlanner() {
  const [blocks, setBlocks] = useState(() =>
    readStorage('mgo-planner-blocks', [])
  );

  const [selectedDay, setSelectedDay] = useState(getTodayName());
  const [view, setView] = useState('day');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: '',
    category: 'GATE ECE',
    day: getTodayName(),
    start: '09:00',
    end: '10:00',
    color: 'violet',
    status: 'Not Started'
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem('mgo-planner-blocks', JSON.stringify(blocks));
  }, [blocks]);

  const visibleBlocks = useMemo(() => {
    return blocks
      .filter(block => view === 'week' || block.day === selectedDay)
      .sort((a, b) => {
        if (a.day !== b.day) {
          return DAYS.indexOf(a.day) - DAYS.indexOf(b.day);
        }
        return a.start.localeCompare(b.start);
      });
  }, [blocks, selectedDay, view]);

  const dayBlocks = blocks.filter(block => block.day === selectedDay);

  const completedCount = blocks.filter(
    block => block.status === 'Done'
  ).length;

  const completionRate = blocks.length
    ? Math.round((completedCount / blocks.length) * 100)
    : 0;

  const totalPlannedMinutes = blocks.reduce((total, block) => {
    const duration = timeToMinutes(block.end) - timeToMinutes(block.start);
    return total + (duration > 0 ? duration : 0);
  }, 0);

  const formatTotalTime = minutes => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours && remainingMinutes) return `${hours}h ${remainingMinutes}m`;
    if (hours) return `${hours}h`;
    return `${remainingMinutes}m`;
  };

  const overlaps = (candidate, ignoredId = null) => {
    return blocks.some(block => {
      if (block.id === ignoredId || block.day !== candidate.day) return false;

      const candidateStart = timeToMinutes(candidate.start);
      const candidateEnd = timeToMinutes(candidate.end);
      const blockStart = timeToMinutes(block.start);
      const blockEnd = timeToMinutes(block.end);

      return candidateStart < blockEnd && candidateEnd > blockStart;
    });
  };

  const openNewForm = () => {
    setEditingId(null);
    setForm({ ...emptyForm, day: selectedDay });
    setShowForm(true);
  };

  const openEditForm = block => {
    setEditingId(block.id);
    setForm({
      title: block.title,
      category: block.category,
      day: block.day,
      start: block.start,
      end: block.end,
      color: block.color,
      status: block.status
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const saveBlock = event => {
    event.preventDefault();

    if (!form.title.trim()) {
      alert('Please enter an activity name.');
      return;
    }

    if (!form.start || !form.end) {
      alert('Please select both start and end times.');
      return;
    }

    if (timeToMinutes(form.end) <= timeToMinutes(form.start)) {
      alert('End time must be later than start time.');
      return;
    }

    if (overlaps(form, editingId)) {
      alert('This activity overlaps another activity on the selected day.');
      return;
    }

    if (editingId) {
      setBlocks(old =>
        old.map(block =>
          block.id === editingId
            ? { ...block, ...form, title: form.title.trim() }
            : block
        )
      );
    } else {
      setBlocks(old => [
        ...old,
        { id: Date.now(), ...form, title: form.title.trim() }
      ]);
    }

    setSelectedDay(form.day);
    setView('day');
    closeForm();
  };

  const deleteBlock = id => {
    if (!window.confirm('Are you sure you want to delete this activity?')) return;
    setBlocks(old => old.filter(block => block.id !== id));
  };

  const updateStatus = (id, status) => {
    setBlocks(old =>
      old.map(block => block.id === id ? { ...block, status } : block)
    );
  };

  const clearAll = () => {
    if (!blocks.length) return;
    if (window.confirm('Delete all activities from your timetable?')) {
      setBlocks([]);
    }
  };

  const renderBlock = block => (
    <div className={`planner-block planner-${block.color}`} key={block.id}>
      <div className="planner-block-time">
        <Clock3 size={13} />
        {formatTime(block.start)} – {formatTime(block.end)}
      </div>

      <div className="planner-block-main">
        <h3>{block.title}</h3>
        <span>{block.category}</span>
        <span className="planner-duration">
          {getDuration(block.start, block.end)}
        </span>
      </div>

      <div className="planner-block-actions">
        <select
          aria-label={`Status for ${block.title}`}
          value={block.status}
          onChange={event => updateStatus(block.id, event.target.value)}
        >
          {STATUS_OPTIONS.map(status => (
            <option value={status} key={status}>{status}</option>
          ))}
        </select>

        <button
          type="button"
          className="planner-small-btn"
          onClick={() => openEditForm(block)}
          title="Edit activity"
        >
          <FileText size={15} />
        </button>

        <button
          type="button"
          className="planner-small-btn planner-delete"
          onClick={() => deleteBlock(block.id)}
          title="Delete activity"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="smart-planner">
      <section className="welcome-row planner-welcome">
        <div>
          <div className="eyebrow">
            <span className="live-dot" />
            YOUR PERSONAL TIME MANAGEMENT
          </div>
          <h1>Smart <span>Planner.</span></h1>
          <p className="page-subtitle">
            Your time, your priorities, your timetable. Plan it your way.
          </p>
        </div>

        <button className="primary-btn" onClick={openNewForm}>
          <Plus size={17} /> Create activity
        </button>
      </section>

      <section className="planner-stats">
        <div className="panel planner-stat">
          <div className="planner-stat-icon blue"><CalendarDays size={19} /></div>
          <div><span>Total activities</span><strong>{blocks.length}</strong></div>
        </div>

        <div className="panel planner-stat">
          <div className="planner-stat-icon violet"><Clock3 size={19} /></div>
          <div><span>Total planned time</span><strong>{formatTotalTime(totalPlannedMinutes)}</strong></div>
        </div>

        <div className="panel planner-stat">
          <div className="planner-stat-icon teal"><Check size={19} /></div>
          <div><span>Activities completed</span><strong>{completedCount}</strong></div>
        </div>

        <div className="panel planner-stat">
          <div className="planner-stat-icon orange"><TrendingUp size={19} /></div>
          <div><span>Completion rate</span><strong>{completionRate}%</strong></div>
        </div>
      </section>

      <section className="panel planner-calendar">
        <div className="planner-toolbar">
          <div>
            <div className="section-kicker">YOUR PERSONAL SCHEDULE</div>
            <h2>Plan your time</h2>
          </div>

          <div className="planner-toolbar-actions">
            <div className="planner-view-toggle">
              <button className={view === 'day' ? 'active' : ''} onClick={() => setView('day')}>Day view</button>
              <button className={view === 'week' ? 'active' : ''} onClick={() => setView('week')}>Week view</button>
            </div>

            <button className="secondary-btn planner-add-btn" onClick={openNewForm}>
              <Plus size={15} /> Add
            </button>
          </div>
        </div>

        <div className="planner-days">
          {DAYS.map(day => {
            const count = blocks.filter(block => block.day === day).length;

            return (
              <button
                key={day}
                className={`planner-day ${selectedDay === day ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedDay(day);
                  setView('day');
                }}
              >
                <span>{day.slice(0, 3)}</span>
                <strong>{count}</strong>
              </button>
            );
          })}
        </div>

        <div className="planner-list-heading">
          <div>
            <h2>{view === 'week' ? 'Weekly timetable' : selectedDay}</h2>
            <p>
              {view === 'week'
                ? `${blocks.length} activities planned across your week`
                : `${dayBlocks.length} activities planned`}
            </p>
          </div>

          {blocks.length > 0 && (
            <button className="planner-clear-btn" onClick={clearAll}>Clear all</button>
          )}
        </div>

        {visibleBlocks.length > 0 ? (
          <div className="planner-block-list">
            {view === 'week'
              ? DAYS.map(day => {
                  const items = visibleBlocks.filter(block => block.day === day);
                  if (!items.length) return null;

                  return (
                    <div className="planner-week-group" key={day}>
                      <div className="planner-week-day-title">{day}</div>
                      {items.map(renderBlock)}
                    </div>
                  );
                })
              : visibleBlocks.map(renderBlock)}
          </div>
        ) : (
          <div className="planner-empty">
            <div className="empty-icon"><CalendarDays size={26} /></div>
            <h2>Your timetable is waiting.</h2>
            <p>
              You haven't added any activities
              {view === 'day' ? ` for ${selectedDay}` : ' this week'}.
              Create your first activity and start building your own schedule.
            </p>
            <button className="primary-btn" onClick={openNewForm}>
              <Plus size={16} /> Create your first activity
            </button>
          </div>
        )}
      </section>

      <div className="phase-note">
        <ShieldCheck size={16} />
        <span>
          <strong>Your timetable is saved automatically.</strong>
          Your activities remain in this browser when you reopen the website.
        </span>
      </div>

      {showForm && (
        <div
          className="modal-backdrop"
          onMouseDown={event => {
            if (event.target === event.currentTarget) closeForm();
          }}
        >
          <form className="quick-modal planner-modal" onSubmit={saveBlock}>
            <div className="modal-heading">
              <div>
                <div className="section-kicker">BUILD YOUR TIMETABLE</div>
                <h2>{editingId ? 'Edit activity' : 'Create activity'}</h2>
              </div>
              <button type="button" className="icon-btn" onClick={closeForm}>
                <X size={18} />
              </button>
            </div>

            <label htmlFor="planner-title">Activity name</label>
            <input
              id="planner-title"
              value={form.title}
              onChange={event => setForm({ ...form, title: event.target.value })}
              placeholder="Example: Digital Electronics"
              autoFocus
              required
            />

            <div className="planner-form-grid">
              <div>
                <label htmlFor="planner-category">Category</label>
                <select
                  id="planner-category"
                  value={form.category}
                  onChange={event => setForm({ ...form, category: event.target.value })}
                >
                  {CATEGORIES.map(category => <option value={category} key={category}>{category}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="planner-day">Day</label>
                <select
                  id="planner-day"
                  value={form.day}
                  onChange={event => setForm({ ...form, day: event.target.value })}
                >
                  {DAYS.map(day => <option value={day} key={day}>{day}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="planner-start">Start time</label>
                <input
                  id="planner-start"
                  type="time"
                  value={form.start}
                  onChange={event => setForm({ ...form, start: event.target.value })}
                  required
                />
              </div>

              <div>
                <label htmlFor="planner-end">End time</label>
                <input
                  id="planner-end"
                  type="time"
                  value={form.end}
                  onChange={event => setForm({ ...form, end: event.target.value })}
                  required
                />
              </div>

              <div>
                <label htmlFor="planner-status">Activity status</label>
                <select
                  id="planner-status"
                  value={form.status}
                  onChange={event => setForm({ ...form, status: event.target.value })}
                >
                  {STATUS_OPTIONS.map(status => <option value={status} key={status}>{status}</option>)}
                </select>
              </div>

              <div>
                <label htmlFor="planner-color">Activity colour</label>
                <select
                  id="planner-color"
                  value={form.color}
                  onChange={event => setForm({ ...form, color: event.target.value })}
                >
                  {COLORS.map(color => (
                    <option value={color} key={color}>
                      {color.charAt(0).toUpperCase() + color.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {form.start && form.end &&
              timeToMinutes(form.end) > timeToMinutes(form.start) && (
                <div className="planner-duration-preview">
                  <Clock3 size={15} />
                  Planned duration: {getDuration(form.start, form.end)}
                </div>
              )}

            <div className="modal-actions">
              <button type="button" className="secondary-btn" onClick={closeForm}>Cancel</button>
              <button type="submit" className="primary-btn">
                <Check size={16} />
                {editingId ? 'Save changes' : 'Add to timetable'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   ROADMAP EXPLORER
------------------------------------------------------- */

function RoadmapExplorer({ tracks, progress, setProgress, initialTrack }) {
  const [selectedTrackId, setSelectedTrackId] = useState(
    initialTrack || tracks[0]?.id
  );

  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const selectedTrack =
    tracks.find(track => track.id === selectedTrackId) || tracks[0];

  const topicKey = (trackId, subjectId, moduleIndex, topicIndex) =>
    `${trackId}:${subjectId}:${moduleIndex}:${topicIndex}`;

  const allTopics = useMemo(() => {
    return tracks.flatMap(track =>
      track.subjects.flatMap(subject =>
        subject.modules.flatMap((module, moduleIndex) =>
          module.topics.map((topic, topicIndex) => ({
            trackId: track.id,
            subjectId: subject.id,
            moduleIndex,
            topicIndex,
            topic
          }))
        )
      )
    );
  }, [tracks]);

  const totalTopics = allTopics.length;

  const completedTopics = allTopics.filter(item =>
    progress[topicKey(item.trackId, item.subjectId, item.moduleIndex, item.topicIndex)] === 'Completed'
  ).length;

  const learningTopics = allTopics.filter(item =>
    progress[topicKey(item.trackId, item.subjectId, item.moduleIndex, item.topicIndex)] === 'Learning'
  ).length;

  const revisionTopics = allTopics.filter(item =>
    progress[topicKey(item.trackId, item.subjectId, item.moduleIndex, item.topicIndex)] === 'Needs Revision'
  ).length;

  const overallProgress = totalTopics
    ? Math.round((completedTopics / totalTopics) * 100)
    : 0;

  const trackTopics = selectedTrack.subjects.flatMap(subject =>
    subject.modules.flatMap((module, moduleIndex) =>
      module.topics.map((topic, topicIndex) => ({
        subjectId: subject.id,
        moduleIndex,
        topicIndex,
        topic,
        key: topicKey(selectedTrack.id, subject.id, moduleIndex, topicIndex)
      }))
    )
  );

  const trackCompleted = trackTopics.filter(
    item => progress[item.key] === 'Completed'
  ).length;

  const trackPercent = trackTopics.length
    ? Math.round((trackCompleted / trackTopics.length) * 100)
    : 0;

  const updateTopicStatus = (key, status) => {
    setProgress(old => {
      const updated = { ...old };

      if (status === 'Not Started') {
        delete updated[key];
      } else {
        updated[key] = status;
      }

      return updated;
    });
  };

  const filteredSubjects = selectedTrack.subjects.map(subject => {
    const modules = subject.modules
      .map((module, moduleIndex) => {
        const topics = module.topics
          .map((topic, topicIndex) => {
            const key = topicKey(
              selectedTrack.id,
              subject.id,
              moduleIndex,
              topicIndex
            );

            return { topic, topicIndex, key };
          })
          .filter(item => {
            const searchText = search.toLowerCase();

            const matchesSearch =
              !searchText ||
              item.topic.toLowerCase().includes(searchText) ||
              module.title.toLowerCase().includes(searchText) ||
              subject.title.toLowerCase().includes(searchText);

            const status = progress[item.key] || 'Not Started';

            const matchesStatus =
              selectedStatus === 'All' || status === selectedStatus;

            return matchesSearch && matchesStatus;
          });

        return { ...module, moduleIndex, topics };
      })
      .filter(module => module.topics.length > 0);

    return { ...subject, modules };
  }).filter(subject => subject.modules.length > 0);

  return (
    <div className="roadmap-page">
      <section className="welcome-row roadmap-welcome">
        <div>
          <div className="eyebrow">
            <span className="live-dot" />
            YOUR ENGINEERING LEARNING SYSTEM
          </div>
          <h1>Complete <span>Roadmap.</span></h1>
          <p className="page-subtitle">
            From engineering fundamentals to semiconductor and RTL engineering.
            Learn systematically, one topic at a time.
          </p>
        </div>
      </section>

      <section className="roadmap-overview-grid">
        <div className="panel roadmap-overview-card roadmap-main-stat">
          <div className="roadmap-stat-top">
            <div className="stat-icon blue"><Target size={19} /></div>
            <span className="muted-tag">All learning tracks</span>
          </div>

          <div className="roadmap-big-number">{overallProgress}%</div>
          <div className="roadmap-stat-label">Overall completion</div>
          <div className="progress-track">
            <div className="progress-fill blue" style={{ width: `${overallProgress}%` }} />
          </div>
          <span className="roadmap-stat-foot">
            {completedTopics} of {totalTopics} topics completed
          </span>
        </div>

        <div className="panel roadmap-overview-card">
          <div className="stat-icon teal"><BookOpen size={19} /></div>
          <div className="roadmap-small-number">{learningTopics}</div>
          <div className="roadmap-stat-label">Currently learning</div>
          <span className="roadmap-stat-foot">Topics in progress</span>
        </div>

        <div className="panel roadmap-overview-card">
          <div className="stat-icon green"><Check size={19} /></div>
          <div className="roadmap-small-number">{completedTopics}</div>
          <div className="roadmap-stat-label">Topics completed</div>
          <span className="roadmap-stat-foot">Successfully finished</span>
        </div>

        <div className="panel roadmap-overview-card">
          <div className="stat-icon orange"><Activity size={19} /></div>
          <div className="roadmap-small-number">{revisionTopics}</div>
          <div className="roadmap-stat-label">Needs revision</div>
          <span className="roadmap-stat-foot">Revisit these topics</span>
        </div>
      </section>

      <section className="panel roadmap-track-panel">
        <div className="panel-heading">
          <div>
            <div className="section-kicker">YOUR LEARNING PATHS</div>
            <h2>Explore your engineering tracks</h2>
          </div>
          <span className="muted-tag">{tracks.length} learning tracks</span>
        </div>

        <div className="roadmap-track-grid">
          {tracks.map(track => {
            const trackItems = allTopics.filter(item => item.trackId === track.id);
            const doneCount = trackItems.filter(item =>
              progress[topicKey(item.trackId, item.subjectId, item.moduleIndex, item.topicIndex)] === 'Completed'
            ).length;

            const percent = trackItems.length
              ? Math.round((doneCount / trackItems.length) * 100)
              : 0;

            return (
              <button
                type="button"
                key={track.id}
                className={`roadmap-track-card ${selectedTrackId === track.id ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedTrackId(track.id);
                  setSearch('');
                  setSelectedStatus('All');
                }}
              >
                <div className="roadmap-track-card-top">
                  <span className={`roadmap-track-dot ${track.color}`} />
                  <span>{track.category}</span>
                  {selectedTrackId === track.id && <Check size={15} />}
                </div>

                <strong>{track.title}</strong>
                <span className="roadmap-track-subtitle">{track.subtitle}</span>

                <div className="roadmap-track-progress">
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${track.color}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <span>{percent}%</span>
                </div>

                <span className="roadmap-track-count">
                  {doneCount}/{trackItems.length} topics completed
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="panel roadmap-content-panel">
        <div className="roadmap-content-heading">
          <div>
            <div className="section-kicker">{selectedTrack.category}</div>
            <h2>{selectedTrack.title}</h2>
            <p>{selectedTrack.subtitle}</p>
          </div>

          <div className="roadmap-selected-progress">
            <strong>{trackPercent}%</strong>
            <span>Track completed</span>
          </div>
        </div>

        <div className="progress-track roadmap-track-large">
          <div
            className={`progress-fill ${selectedTrack.color}`}
            style={{ width: `${trackPercent}%` }}
          />
        </div>

        <div className="roadmap-toolbar">
          <div className="roadmap-search">
            <Search size={17} />
            <input
              value={search}
              onChange={event => setSearch(event.target.value)}
              placeholder="Search subjects, modules or topics..."
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </div>

          <select
            value={selectedStatus}
            onChange={event => setSelectedStatus(event.target.value)}
            aria-label="Filter topics by status"
          >
            <option value="All">All statuses</option>
            {roadmapStatusOptions.map(status => (
              <option value={status} key={status}>{status}</option>
            ))}
          </select>
        </div>

        <div className="roadmap-subject-list">
          {filteredSubjects.length ? (
            filteredSubjects.map((subject, subjectIndex) => {
              const subjectItems = trackTopics.filter(
                item => item.subjectId === subject.id
              );

              const subjectTopics = subjectItems.length;
              const subjectCompleted = subjectItems.filter(
                item => progress[item.key] === 'Completed'
              ).length;

              return (
                <details className="roadmap-subject" key={subject.id} open={Boolean(search)}>
                  <summary>
                    <div className="roadmap-subject-number">
                      {String(subjectIndex + 1).padStart(2, '0')}
                    </div>

                    <div className="roadmap-subject-info">
                      <strong>{subject.title}</strong>
                      <span>{subject.modules.length} visible modules · {subjectTopics} total topics</span>
                    </div>

                    <div className="roadmap-subject-progress">
                      <strong>{subjectCompleted}/{subjectTopics}</strong>
                      <span>completed</span>
                    </div>

                    <ChevronDown size={18} className="roadmap-chevron" />
                  </summary>

                  <div className="roadmap-module-list">
                    {subject.modules.map(module => (
                      <div className="roadmap-module" key={module.title}>
                        <div className="roadmap-module-heading">
                          <div>
                            <span className="roadmap-module-label">
                              MODULE {module.moduleIndex + 1}
                            </span>
                            <h3>{module.title}</h3>
                          </div>
                          <span className="muted-tag">
                            {module.topics.length} visible topics
                          </span>
                        </div>

                        <div className="roadmap-topic-list">
                          {module.topics.map(item => (
                            <div className="roadmap-topic-row" key={item.key}>
                              <div className="roadmap-topic-name">
                                <span
                                  className={`roadmap-topic-indicator ${
                                    (progress[item.key] || 'Not Started').toLowerCase().replaceAll(' ', '-')
                                  }`}
                                />
                                <span>{item.topic}</span>
                              </div>

                              <select
                                value={progress[item.key] || 'Not Started'}
                                onChange={event =>
                                  updateTopicStatus(item.key, event.target.value)
                                }
                                aria-label={`Status for ${item.topic}`}
                                className={`roadmap-status-select ${
                                  (progress[item.key] || 'Not Started').toLowerCase().replaceAll(' ', '-')
                                }`}
                              >
                                {roadmapStatusOptions.map(status => (
                                  <option value={status} key={status}>{status}</option>
                                ))}
                              </select>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              );
            })
          ) : (
            <div className="roadmap-no-results">
              <Search size={24} />
              <h3>No matching topics found</h3>
              <p>Try another search term or change the status filter.</p>
              <button
                className="secondary-btn"
                onClick={() => {
                  setSearch('');
                  setSelectedStatus('All');
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="phase-note">
        <ShieldCheck size={16} />
        <span>
          <strong>Your learning progress is saved automatically.</strong>
          Topic statuses are stored in this browser and remain available
          when you reopen MY GOAL OS on this device.
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   OTHER PAGE COMPONENTS
------------------------------------------------------- */

function StatCard({ icon: Icon, label, value, note, trend, tone }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className={`stat-icon ${tone}`}><Icon size={18} /></div>
        <span className="stat-trend">{trend}</span>
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}

function PagePlaceholder({
  page,
  goals,
  tasks,
  profileName,
  setProfileName,
  setPage
}) {
  const [draft, setDraft] = useState(profileName);

  if (page === 'My Goals') {
    return (
      <>
        <PageHeader
          title="My goals"
          description={pageDescriptions[page]}
          action={
            <button
              className="primary-btn"
              onClick={() => alert('Goal editing will be developed in a later stage.')}
            >
              <Plus size={16} /> New goal
            </button>
          }
        />

        <div className="goal-page-grid">
          {goals.map(goal => (
            <div className="panel goal-detail" key={goal.id}>
              <div className={`goal-icon large ${goal.color}`}>
                <goal.icon size={21} />
              </div>
              <div className="goal-title">{goal.title}</div>
              <div className="goal-subtitle">{goal.subtitle}</div>

              <div className="detail-progress">
                <div className="progress-track">
                  <div className={`progress-fill ${goal.color}`} style={{ width: `${goal.progress}%` }} />
                </div>
                <strong>{goal.progress}%</strong>
              </div>

              <div className="goal-detail-meta">{goal.meta}</div>
            </div>
          ))}
        </div>

        <div className="phase-note">
          <ShieldCheck size={16} />
          These are starter goal categories. Editable goal plans and milestones
          will be added in a later stage.
        </div>
      </>
    );
  }

  if (page === 'Attendance') {
    return (
      <>
        <PageHeader title="Attendance" description={pageDescriptions[page]} />

        <div className="panel empty-feature">
          <div className="empty-icon"><CalendarCheck size={26} /></div>
          <h2>Your attendance register starts here.</h2>
          <p>
            A dedicated attendance calendar and actual study-time records
            will be added in a later stage.
          </p>

          <div className="mini-stat-row">
            <div><strong>{tasks.filter(task => task.done).length}</strong><span>Demo tasks completed</span></div>
            <div><strong>{tasks.length}</strong><span>Demo tasks planned</span></div>
            <div>
              <strong>
                {tasks.length
                  ? Math.round((tasks.filter(task => task.done).length / tasks.length) * 100)
                  : 0}%
              </strong>
              <span>Demo completion</span>
            </div>
          </div>

          <button className="secondary-btn" onClick={() => setPage('Dashboard')}>
            Back to dashboard <ArrowRight size={15} />
          </button>
        </div>
      </>
    );
  }

  if (page === 'Settings') {
    return (
      <>
        <PageHeader title="Settings" description={pageDescriptions[page]} />

        <div className="panel settings-panel">
          <div className="section-kicker">PROFILE</div>
          <h2>Your workspace</h2>

          <label htmlFor="profile-name">Workspace name</label>
          <input
            id="profile-name"
            value={draft}
            onChange={event => setDraft(event.target.value)}
          />

          <button
            className="primary-btn"
            onClick={() => setProfileName(draft.trim() || 'My workspace')}
          >
            Save workspace name
          </button>

          <div className="settings-divider" />
          <div className="section-kicker">PREFERENCES</div>
          <h2>Coming in later phases</h2>

          <div className="settings-row">
            <div>
              <strong>WhatsApp reminders</strong>
              <span>Connect official WhatsApp messaging in a later phase.</span>
            </div>
            <span className="muted-tag">Not connected</span>
          </div>

          <div className="settings-row">
            <div>
              <strong>Cross-device sync</strong>
              <span>Cloud database and account setup.</span>
            </div>
            <span className="muted-tag">Coming soon</span>
          </div>
        </div>
      </>
    );
  }

  const pageConfig = {
    Analytics: { icon: TrendingUp, title: 'Analytics' },
    'Study Journal': { icon: BookOpen, title: 'Study Journal' },
    Projects: { icon: Code2, title: 'Projects' },
    'Projects & Research': { icon: Code2, title: 'Projects & Research' },
    'Practical Labs': { icon: Activity, title: 'Practical Labs' },
    Assessments: { icon: ShieldCheck, title: 'Assessments' },
    'Career & Internships': { icon: Target, title: 'Career & Internships' }
  };

  const Icon = pageConfig[page]?.icon || CalendarDays;

  return (
    <>
      <PageHeader title={page} description={pageDescriptions[page] || 'Your workspace.'} />

      <div className="panel empty-feature">
        <div className="empty-icon"><Icon size={26} /></div>
        <h2>{page} is planned for the next development stage.</h2>
        <p>
          This section will become functional as we build the complete
          learning, project and career-management system.
        </p>
        <button className="secondary-btn" onClick={() => setPage('Complete Roadmap')}>
          Explore complete roadmap <ArrowRight size={15} />
        </button>
      </div>
    </>
  );
}

function PageHeader({ title, description, action }) {
  return (
    <div className="welcome-row subpage-header">
      <div>
        <div className="eyebrow">
          <span className="live-dot" />
          MY GOAL OS
        </div>
        <h1>{title}<span>.</span></h1>
        <p className="page-subtitle">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default App;
