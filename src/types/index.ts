export type Priority = 'low' | 'medium' | 'high';
export type ProjectStatus = 'active' | 'completed' | 'archived';

export interface Task {
  id: string;
  projectId: string;
  title: string;
  completed: boolean;
  priority: Priority;
  dueDate?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  createdAt: string;
}
