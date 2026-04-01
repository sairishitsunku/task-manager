import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FilterView, Priority } from "@/types/task";

interface Props {
  filterView: FilterView;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  priorityFilter: Priority | "all";
  setPriorityFilter: (p: Priority | "all") => void;
  onAddTask: () => void;
}

const viewLabels: Record<FilterView, string> = {
  all: "All Tasks",
  today: "Today's Tasks",
  pending: "Pending",
  "in-progress": "In Progress",
  completed: "Completed",
};

export function TaskHeader({ filterView, searchQuery, setSearchQuery, priorityFilter, setPriorityFilter, onAddTask }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{viewLabels[filterView]}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Manage and track your tasks</p>
        </div>
        <Button onClick={onAddTask} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={priorityFilter} onValueChange={(v) => setPriorityFilter(v as Priority | "all")}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            <SelectItem value="high">High</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="low">Low</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
