export type Priority = "low" | "medium" | "high";
export type Status = "pending" | "in-progress" | "completed";
export type Category = "work" | "personal" | "health" | "learning" | "other";

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: Priority;
  status: Status;
  category: Category;
  createdAt: string;
  order: number;
}

export type FilterView = "all" | "today" | "pending" | "in-progress" | "completed";
