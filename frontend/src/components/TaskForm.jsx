import { useState } from 'react';

export default function TaskForm({ onAdd, saving }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle || saving) return;

    const added = await onAdd({ title: trimmedTitle, description: description.trim() });
    if (added) {
      setTitle('');
      setDescription('');
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="field-label" htmlFor="task-title">Task title</label>
      <input
        id="task-title"
        name="title"
        type="text"
        placeholder="What needs to get done?"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={120}
        required
      />
      <label className="field-label" htmlFor="task-description">Description <span>(optional)</span></label>
      <textarea
        id="task-description"
        name="description"
        placeholder="Add a few details..."
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows="3"
        maxLength={1000}
      />
      <div className="form-footer">
        <span className="form-hint">Keep it simple. One step at a time.</span>
        <button className="button button-primary" type="submit" disabled={saving || !title.trim()}>
          <span aria-hidden="true">＋</span> {saving ? 'Adding...' : 'Add Task'}
        </button>
      </div>
    </form>
  );
}
