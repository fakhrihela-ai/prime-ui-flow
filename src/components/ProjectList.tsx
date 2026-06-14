import React, { useState } from 'react';
import { Project } from '../types';
import { Plus, Folder, Trash2, MoreVertical, LayoutGrid, List } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { cn } from '../lib/utils';

interface ProjectListProps {
  projects: Project[];
  selectedProjectId: string | null;
  onSelectProject: (id: string) => void;
  onAddProject: (title: string) => void;
  onDeleteProject: (id: string) => void;
}

export function ProjectList({
  projects,
  selectedProjectId,
  onSelectProject,
  onAddProject,
  onDeleteProject,
}: ProjectListProps) {
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProjectTitle.trim()) {
      onAddProject(newProjectTitle.trim());
      setNewProjectTitle('');
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Folder className="w-5 h-5" />
          Projects
        </h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsAdding(!isAdding)}
          className={cn(isAdding && "bg-accent")}
        >
          <Plus className="w-5 h-5" />
        </Button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="px-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <Input
            autoFocus
            placeholder="Project title..."
            value={newProjectTitle}
            onChange={(e) => setNewProjectTitle(e.target.value)}
            className="mb-2"
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm" className="flex-1">Add</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAdding(false)}>Cancel</Button>
          </div>
        </form>
      )}

      <div className="flex-1 overflow-y-auto px-2 space-y-2">
        {projects.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Folder className="w-12 h-12 mx-auto mb-2 opacity-20" />
            <p>No projects yet</p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className={cn(
                "group relative flex items-center w-full rounded-lg transition-colors cursor-pointer",
                selectedProjectId === project.id
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-accent"
              )}
              onClick={() => onSelectProject(project.id)}
            >
              <div className="flex-1 px-3 py-2 min-w-0">
                <p className="font-medium truncate">{project.title}</p>
                <div className="flex items-center gap-2 mt-1">
                   <Badge 
                    variant={selectedProjectId === project.id ? "secondary" : "outline"} 
                    className="text-[10px] px-1 py-0"
                  >
                    {project.status}
                  </Badge>
                </div>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "opacity-0 group-hover:opacity-100 transition-opacity",
                      selectedProjectId === project.id && "text-primary-foreground hover:bg-primary/90"
                    )}
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteProject(project.id);
                    }}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
