// utils/task.ts
import { Task, FormState } from "../types/task";

/** Task を FormState に変換 */
export const taskToFormState = (task: Task): FormState => ({
  title: task.title,
  dueDate: task.dueDate ?? "",
  memo: task.memo ?? "",
  priority: task.priority,
});
