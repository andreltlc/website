import { listTasks, TASK_STATUSES } from '@/lib/tasks';
import TasksManager from './TasksManager';

export default async function TasksPage() {
  const tasks = await listTasks();
  return <TasksManager initialTasks={tasks} statuses={TASK_STATUSES} />;
}
