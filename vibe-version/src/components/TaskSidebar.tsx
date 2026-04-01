import { CheckCircle2, Circle, Clock, Inbox, CalendarDays, LayoutDashboard } from "lucide-react";
import { FilterView } from "@/types/task";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

interface Props {
  filterView: FilterView;
  setFilterView: (v: FilterView) => void;
  stats: {
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
    todayTasks: number;
    progress: number;
  };
}

const navItems: { label: string; value: FilterView; icon: React.ElementType }[] = [
  { label: "All Tasks", value: "all", icon: Inbox },
  { label: "Today", value: "today", icon: CalendarDays },
  { label: "Pending", value: "pending", icon: Circle },
  { label: "In Progress", value: "in-progress", icon: Clock },
  { label: "Completed", value: "completed", icon: CheckCircle2 },
];

export function TaskSidebar({ filterView, setFilterView, stats }: Props) {
  const counts: Record<FilterView, number> = {
    all: stats.total,
    today: stats.todayTasks,
    pending: stats.pending,
    "in-progress": stats.inProgress,
    completed: stats.completed,
  };

  return (
    <aside className="w-64 shrink-0 border-r border-border bg-card p-4 flex flex-col gap-6 h-full">
      <div className="flex items-center gap-2 px-2">
        <LayoutDashboard className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold text-foreground">TaskFlow</h1>
      </div>

      <nav className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = filterView === item.value;
          return (
            <button
              key={item.value}
              onClick={() => setFilterView(item.value)}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
              <span className={cn("text-xs tabular-nums", active ? "text-primary" : "text-muted-foreground/60")}>
                {counts[item.value]}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto px-2 space-y-3">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span className="font-medium">{stats.progress}%</span>
          </div>
          <Progress value={stats.progress} className="h-2" />
        </div>
        <p className="text-xs text-muted-foreground">
          {stats.completed} of {stats.total} tasks completed
        </p>
      </div>
    </aside>
  );
}
