import { useCallback, useEffect, useState } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import { createTask, deleteTask, getErrorMessage, getTasks, updateTask } from './services/api.js';

const filters = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [visibleTasks, setVisibleTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [busyTaskId, setBusyTaskId] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    const allTasksRequest = getTasks();
    const visibleTasksRequest = filter === 'all' ? allTasksRequest : getTasks(filter);

    Promise.all([allTasksRequest, visibleTasksRequest])
      .then(([allTasks, filteredTasks]) => {
        if (!active) return;
        setTasks(allTasks);
        setVisibleTasks(filteredTasks);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [filter, refreshKey]);

  const refresh = useCallback(() => setRefreshKey((current) => current + 1), []);

  async function handleAdd(task) {
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await createTask(task);
      setNotice('Task added successfully.');
      refresh();
      return true;
    } catch (requestError) {
      setError(getErrorMessage(requestError));
      return false;
    } finally {
      setSaving(false);
    }
  }

  async function handleToggle(task) {
    setBusyTaskId(task._id);
    setError('');
    setNotice('');
    try {
      await updateTask(task._id, !task.completed);
      setNotice(task.completed ? 'Task marked pending.' : 'Task completed.');
      refresh();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusyTaskId(null);
    }
  }

  async function handleDelete(task) {
    setBusyTaskId(task._id);
    setError('');
    setNotice('');
    try {
      await deleteTask(task._id);
      setNotice('Task deleted.');
      refresh();
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setBusyTaskId(null);
    }
  }

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="TaskFlow home">
          <span className="brand-mark" aria-hidden="true">✓</span>
          <span>Task<span className="brand-accent">Flow</span></span>
        </a>
        <span className="topbar-caption">A little more focus, every day.</span>
      </header>

      <section className="page-content">
        <div className="page-heading">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h1>My tasks</h1>
            <p className="subtitle">Make space for what matters today.</p>
          </div>
          <div className="date-chip"><span aria-hidden="true">◷</span> Stay on track</div>
        </div>

        <section className="composer-card" aria-labelledby="create-heading">
          <div className="section-title">
            <span className="section-icon" aria-hidden="true">＋</span>
            <div>
              <h2 id="create-heading">Create a task</h2>
              <p>Write down your next step.</p>
            </div>
          </div>
          <TaskForm onAdd={handleAdd} saving={saving} />
        </section>

        <section className="overview" aria-label="Task totals">
          <div className="overview-heading">
            <h2>Overview</h2>
            <span>Live task counts</span>
          </div>
          <div className="stat-grid">
            <div className="stat-card">
              <span className="stat-icon stat-icon-total" aria-hidden="true">▤</span>
              <div><span className="stat-label">Total tasks</span><strong>{tasks.length}</strong></div>
            </div>
            <div className="stat-card">
              <span className="stat-icon stat-icon-pending" aria-hidden="true">◷</span>
              <div><span className="stat-label">Pending</span><strong>{pendingCount}</strong></div>
            </div>
            <div className="stat-card">
              <span className="stat-icon stat-icon-completed" aria-hidden="true">✓</span>
              <div><span className="stat-label">Completed</span><strong>{completedCount}</strong></div>
            </div>
          </div>
        </section>

        <section className="tasks-section" aria-labelledby="tasks-heading">
          <div className="tasks-heading-row">
            <div>
              <h2 id="tasks-heading">Your task list</h2>
              <p>{visibleTasks.length} {visibleTasks.length === 1 ? 'task' : 'tasks'} shown</p>
            </div>
            <div className="filter-tabs" role="group" aria-label="Filter tasks">
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  className={`filter-button${filter === item.value ? ' active' : ''}`}
                  onClick={() => { setNotice(''); setFilter(item.value); }}
                  aria-pressed={filter === item.value}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {notice && <p className="feedback success-message" role="status">{notice}</p>}
          {error && <p className="feedback error-message" role="alert">{error}</p>}
          {loading ? (
            <div className="loading-state" role="status"><span className="spinner" /> Loading tasks...</div>
          ) : error && tasks.length === 0 ? (
            <div className="connection-state">
              <h3>Tasks are unavailable</h3>
              <p>Check that the backend is running and connected to MongoDB, then try again.</p>
              <button className="button button-subtle" type="button" onClick={refresh}>Try again</button>
            </div>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
              busyTaskId={busyTaskId}
            />
          )}
        </section>
        <footer className="page-footer">Small steps add up. Keep going.</footer>
      </section>
    </main>
  );
}
