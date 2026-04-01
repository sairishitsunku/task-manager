import { useState } from "react";
import { Task } from "@/types/task";
import { useTaskManager } from "@/hooks/useTaskManager";
import { TaskSidebar } from "@/components/TaskSidebar";
import { TaskHeader } from "@/components/TaskHeader";
import { TaskList } from "@/components/TaskList";
import { TaskDialog } from "@/components/TaskDialog";
import { StatsCards } from "@/components/StatsCards";
import { MobileSidebar } from "@/components/MobileSidebar";

const Index = () => {
  const tm = useTaskManager();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingTask(null);
    setDialogOpen(true);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <TaskSidebar filterView={tm.filterView} setFilterView={tm.setFilterView} stats={tm.stats} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center gap-2 px-6 py-3 border-b bg-card md:hidden">
          <MobileSidebar filterView={tm.filterView} setFilterView={tm.setFilterView} stats={tm.stats} />
          <span className="text-lg font-semibold text-foreground">TaskFlow</span>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          <StatsCards stats={tm.stats} />
          <TaskHeader
            filterView={tm.filterView}
            searchQuery={tm.searchQuery}
            setSearchQuery={tm.setSearchQuery}
            priorityFilter={tm.priorityFilter}
            setPriorityFilter={tm.setPriorityFilter}
            onAddTask={handleAdd}
          />
          <TaskList
            tasks={tm.tasks}
            onToggle={tm.toggleComplete}
            onEdit={handleEdit}
            onDelete={tm.deleteTask}
          />
        </main>
      </div>

      <TaskDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        task={editingTask}
        onSave={tm.addTask}
        onUpdate={tm.updateTask}
      />
    </div>
  );
};

export default Index;
