import { AnimatePresence } from "framer-motion";
import { ClipboardList } from "lucide-react";
import { Task } from "@/types/task";
import { TaskCard } from "./TaskCard";

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggle, onEdit, onDelete }: Props) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <ClipboardList className="h-12 w-12 mb-3 opacity-40" />
        <p className="text-sm font-medium">No tasks found</p>
        <p className="text-xs mt-1">Add a new task to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
