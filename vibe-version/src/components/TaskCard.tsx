import { motion } from "framer-motion";
import { Calendar, GripVertical, Pencil, Trash2 } from "lucide-react";
import { Task } from "@/types/task";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}

const priorityStyles = {
  high: "bg-priority-high/10 text-priority-high border-priority-high/20",
  medium: "bg-priority-medium/10 text-priority-medium border-priority-medium/20",
  low: "bg-priority-low/10 text-priority-low border-priority-low/20",
};

const categoryColors: Record<string, string> = {
  work: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  personal: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  health: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
  learning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  other: "bg-muted text-muted-foreground",
};

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = d.getTime() - today.getTime();
  const days = Math.round(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  if (days === -1) return "Yesterday";
  if (days < -1) return `${Math.abs(days)} days ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function isOverdue(dateStr: string, status: string) {
  if (status === "completed") return false;
  const d = new Date(dateStr + "T23:59:59");
  return d < new Date();
}

export function TaskCard({ task, onToggle, onEdit, onDelete, dragHandleProps }: Props) {
  const completed = task.status === "completed";
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "group flex items-start gap-3 p-4 rounded-xl border bg-card transition-shadow hover:shadow-md",
        completed && "opacity-60"
      )}
    >
      <div {...dragHandleProps} className="mt-1 cursor-grab text-muted-foreground/40 hover:text-muted-foreground">
        <GripVertical className="h-4 w-4" />
      </div>

      <Checkbox
        checked={completed}
        onCheckedChange={() => onToggle(task.id)}
        className="mt-0.5 rounded-full border-2 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
      />

      <div className="flex-1 min-w-0 space-y-1.5">
        <p className={cn("text-sm font-medium leading-tight", completed && "line-through text-muted-foreground")}>
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-muted-foreground line-clamp-2">{task.description}</p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0 font-medium border", priorityStyles[task.priority])}>
            {task.priority}
          </Badge>
          <Badge variant="secondary" className={cn("text-[10px] px-1.5 py-0 font-medium", categoryColors[task.category])}>
            {task.category}
          </Badge>
          <span className={cn("flex items-center gap-1 text-[11px]", overdue ? "text-destructive font-medium" : "text-muted-foreground")}>
            <Calendar className="h-3 w-3" />
            {formatDate(task.dueDate)}
          </span>
        </div>
      </div>

      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground" onClick={() => onEdit(task)}>
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive" onClick={() => onDelete(task.id)}>
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </motion.div>
  );
}
