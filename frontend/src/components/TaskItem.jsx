function formatDate(value) {
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' }).format(new Date(value));
}

export default function TaskItem({ task, onToggle, onDelete, busy }) {
  return (
    <article className={`task-item${task.completed ? ' task-item-completed' : ''}`}>
      <button
        className={`task-check${task.completed ? ' checked' : ''}`}
        type="button"
        onClick={() => onToggle(task)}
        disabled={busy}
        aria-label={task.completed ? 'Mark pending' : 'Mark completed'}
        title={task.completed ? 'Mark pending' : 'Mark completed'}
      >
        {task.completed ? '✓' : ''}
      </button>
      <div className="task-content">
        <div className="task-title-row">
          <h3>{task.title}</h3>
          <span className={`status-pill${task.completed ? ' status-done' : ''}`}>
            {task.completed ? 'Completed' : 'Pending'}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
        <span className="task-date">Added {formatDate(task.createdAt)}</span>
      </div>
      <div className="task-actions">
        <button
          className="button button-subtle"
          type="button"
          onClick={() => onToggle(task)}
          disabled={busy}
        >
          {task.completed ? 'Mark Pending' : 'Complete'}
        </button>
        <button
          className="button button-delete"
          type="button"
          onClick={() => onDelete(task)}
          disabled={busy}
          aria-label={`Delete ${task.title}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
