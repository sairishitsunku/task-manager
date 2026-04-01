import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { TaskSidebar } from "./TaskSidebar";
import { FilterView } from "@/types/task";
import { useState } from "react";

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

export function MobileSidebar({ filterView, setFilterView, stats }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-64">
        <TaskSidebar
          filterView={filterView}
          setFilterView={(v) => { setFilterView(v); setOpen(false); }}
          stats={stats}
        />
      </SheetContent>
    </Sheet>
  );
}
