import { CheckCircle2, Circle, Clock, Target } from "lucide-react";

interface Props {
  stats: {
    total: number;
    completed: number;
    pending: number;
    inProgress: number;
    progress: number;
  };
}

const cards = [
  { key: "total", label: "Total", icon: Target, color: "text-foreground" },
  { key: "pending", label: "Pending", icon: Circle, color: "text-warning" },
  { key: "inProgress", label: "In Progress", icon: Clock, color: "text-primary" },
  { key: "completed", label: "Completed", icon: CheckCircle2, color: "text-success" },
] as const;

export function StatsCards({ stats }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.key} className="flex items-center gap-3 p-4 rounded-xl border bg-card">
            <div className={`${c.color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground leading-none">{stats[c.key]}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{c.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
