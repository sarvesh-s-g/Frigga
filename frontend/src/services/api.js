import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

export async function getTasks(status) {
  const { data } = await api.get('/tasks', {
    params: status && status !== 'all' ? { status } : undefined,
  });
  return data;
}

export async function createTask(task) {
  const { data } = await api.post('/tasks', task);
  return data;
}

export async function updateTask(id, completed) {
  const { data } = await api.patch(`/tasks/${id}`, { completed });
  return data;
}

export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}

export function getErrorMessage(error) {
  return error.response?.data?.message || error.message || 'Something went wrong.';
}
