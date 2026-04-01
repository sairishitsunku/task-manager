import { useState, useCallback, useMemo } from "react";
import { Task, Priority, Status, Category, FilterView } from "@/types/task";

const STORAGE_KEY = "task-manager-tasks";

function generateId() {
  return crypto.randomUUID();
}

function loadTasks(): Task[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : getSampleTasks();
  } catch {
    return getSampleTasks();
  }
}

function saveTasks(tasks: Task[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getSampleTasks(): Task[] {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];

  return [
    { id: generateId(), title: "Review project proposal", description: "Go through the Q2 project proposal and add comments", dueDate: today, priority: "high", status: "in-progress", category: "work", createdAt: new Date().toISOString(), order: 0 },
    { id: generateId(), title: "Morning workout", description: "30 min cardio + stretching", dueDate: today, priority: "medium", status: "completed", category: "health", createdAt: new Date().toISOString(), order: 1 },
    { id: generateId(), title: "Read chapter 5", description: "Continue reading 'Designing Data-Intensive Applications'", dueDate: tomorrow, priority: "low", status: "pending", category: "learning", createdAt: new Date().toISOString(), order: 2 },
    { id: generateId(), title: "Grocery shopping", description: "Buy vegetables, fruits, and milk", dueDate: today, priority: "medium", status: "pending", category: "personal", createdAt: new Date().toISOString(), order: 3 },
    { id: generateId(), title: "Deploy staging build", description: "Push latest changes to staging environment", dueDate: tomorrow, priority: "high", status: "pending", category: "work", createdAt: new Date().toISOString(), order: 4 },
    { id: generateId(), title: "Team sync meeting", description: "Weekly standup with the engineering team", dueDate: nextWeek, priority: "medium", status: "pending", category: "work", createdAt: new Date().toISOString(), order: 5 },
  ];
}

export function useTaskManager() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [filterView, setFilterView] = useState<FilterView>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<Priority | "all">("all");

  const updateTasks = useCallback((updater: (prev: Task[]) => Task[]) => {
    setTasks((prev) => {
      const next = updater(prev);
      saveTasks(next);
      return next;
    });
  }, []);

  const addTask = useCallback((task: Omit<Task, "id" | "createdAt" | "order">) => {
    updateTasks((prev) => [
      ...prev,
      { ...task, id: generateId(), createdAt: new Date().toISOString(), order: prev.length },
    ]);
  }, [updateTasks]);

  const updateTask = useCallback((id: string, updates: Partial<Task>) => {
    updateTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, [updateTasks]);

  const deleteTask = useCallback((id: string) => {
    updateTasks((prev) => prev.filter((t) => t.id !== id));
  }, [updateTasks]);

  const toggleComplete = useCallback((id: string) => {
    updateTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === "completed" ? "pending" : "completed" } : t
      )
    );
  }, [updateTasks]);

  const reorderTasks = useCallback((fromIndex: number, toIndex: number) => {
    updateTasks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next.map((t, i) => ({ ...t, order: i }));
    });
  }, [updateTasks]);

  const today = new Date().toISOString().split("T")[0];

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (filterView === "today") result = result.filter((t) => t.dueDate === today);
    else if (filterView !== "all") result = result.filter((t) => t.status === filterView);

    if (priorityFilter !== "all") result = result.filter((t) => t.priority === priorityFilter);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }

    return result.sort((a, b) => a.order - b.order);
  }, [tasks, filterView, priorityFilter, searchQuery, today]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const pending = tasks.filter((t) => t.status === "pending").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;
    const todayTasks = tasks.filter((t) => t.dueDate === today).length;
    const todayCompleted = tasks.filter((t) => t.dueDate === today && t.status === "completed").length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, inProgress, todayTasks, todayCompleted, progress };
  }, [tasks, today]);

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    stats,
    filterView, setFilterView,
    searchQuery, setSearchQuery,
    priorityFilter, setPriorityFilter,
    addTask, updateTask, deleteTask, toggleComplete, reorderTasks,
  };
}
