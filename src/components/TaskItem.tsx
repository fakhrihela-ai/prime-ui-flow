import React from 'react';
import { Task, Priority } from '../types';
import { CheckCircle2, Circle, Trash2, Calendar, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

const priorityColors: Record<Priority, string> = {
  low: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  medium: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function TaskItem({ task, onToggleTask, onDeleteTask }: TaskItemProps) {
  return (
    <div className={cn(
      "group flex items-start gap-3 p-3 rounded-lg border bg-card transition-all hover:shadow-sm",
      task.completed && "opacity-60"
    )}>
      <button
        onClick={() => onToggleTask(task.id)}
        className="mt-1 transition-transform active:scale-90"
      >
        {task.completed ? (
          <CheckCircle2 className="w-5 h-5 text-green-500 fill-green-500/10" />
        ) : (
          <Circle className="w-5 h-5 text-muted-foreground" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-sm font-medium leading-none mb-1.5",
          task.completed && "line-through text-muted-foreground"
        )}>
          {task.title}
        </p>
        
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className={cn("text-[10px] uppercase tracking-wider", priorityColors[task.priority])}>
            {task.priority}
          </Badge>
          
          {task.dueDate && (
            <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
              <Calendar className="w-3 h-3" />
              {format(new Date(task.dueDate), 'MMM d')}
            </span>
          )}
        </div>
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDeleteTask(task.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}
