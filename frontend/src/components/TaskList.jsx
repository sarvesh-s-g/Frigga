import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onToggle, onDelete, busyTaskId }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">✓</div>
        <h3>Nothing on your list</h3>
        <p>Tasks that match this filter will show up here.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          busy={busyTaskId === task._id}
        />
      ))}
    </div>
  );
}
