import React, { useState, useMemo } from 'react';
import { Project, Task, Priority } from './types';
import { useLocalStorage } from './hooks/use-local-storage';
import { ProjectList } from './components/ProjectList';
import { ProjectView } from './components/ProjectView';
import { Toaster, toast } from 'sonner';
import { Layout, Menu, X, Rocket, Trash2 } from 'lucide-react';
import { Button } from './components/ui/button';
import { cn } from './lib/utils';

function App() {
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', []);
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const selectedProject = useMemo(() => 
    projects.find(p => p.id === selectedProjectId),
    [projects, selectedProjectId]
  );

  const projectTasks = useMemo(() => 
    tasks.filter(t => t.projectId === selectedProjectId),
    [tasks, selectedProjectId]
  );

  const handleAddProject = (title: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      title,
      description: '',
      status: 'active',
      createdAt: new Date().toISOString(),
    };
    setProjects([...projects, newProject]);
    setSelectedProjectId(newProject.id);
    toast.success(`Project "${title}" created`);
  };

  const handleDeleteProject = (id: string) => {
    const projectToDelete = projects.find(p => p.id === id);
    setProjects(projects.filter(p => p.id !== id));
    setTasks(tasks.filter(t => t.projectId !== id));
    if (selectedProjectId === id) setSelectedProjectId(null);
    toast.error(`Project "${projectToDelete?.title}" deleted`);
  };

  const handleAddTask = (title: string, priority: Priority) => {
    if (!selectedProjectId) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      projectId: selectedProjectId,
      title,
      completed: false,
      priority,
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
    toast.success('Task added');
  };

  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    toast.info('Task removed');
  };

  const handleLoadDemoData = () => {
    const demoProjects: Project[] = [
      { id: 'p1', title: '🚀 Product Launch', description: 'MVP Release', status: 'active', createdAt: new Date().toISOString() },
      { id: 'p2', title: '🏡 Home Renovation', description: 'Kitchen and living room', status: 'active', createdAt: new Date().toISOString() },
    ];
    const demoTasks: Task[] = [
      { id: 't1', projectId: 'p1', title: 'Finalize landing page', completed: true, priority: 'high', createdAt: new Date().toISOString() },
      { id: 't2', projectId: 'p1', title: 'Setup analytics', completed: false, priority: 'medium', createdAt: new Date().toISOString() },
      { id: 't3', projectId: 'p1', title: 'Review marketing copy', completed: false, priority: 'high', createdAt: new Date().toISOString() },
      { id: 't4', projectId: 'p2', title: 'Order paint', completed: false, priority: 'medium', createdAt: new Date().toISOString() },
      { id: 't5', projectId: 'p2', title: 'Measure kitchen floor', completed: true, priority: 'low', createdAt: new Date().toISOString() },
    ];
    setProjects(demoProjects);
    setTasks(demoTasks);
    setSelectedProjectId('p1');
    toast.success('Demo data loaded successfully!');
  };

  const handleClearAllData = () => {
    if (confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      setProjects([]);
      setTasks([]);
      setSelectedProjectId(null);
      toast.error('All data cleared');
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans antialiased">
      <Toaster position="bottom-right" richColors />
      
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button 
          variant="outline" 
          size="icon" 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="bg-background/80 backdrop-blur shadow-sm"
        >
          {isSidebarOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-72 border-r bg-card transition-transform lg:relative lg:translate-x-0",
        !isSidebarOpen && "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-4">
          <div className="flex items-center gap-3 px-2 mb-8 mt-2">
            <div className="bg-primary rounded-lg p-2">
              <Rocket className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">FocusFlow</h1>
          </div>
          
          <ProjectList
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSelectProject={(id) => {
              setSelectedProjectId(id);
              if (window.innerWidth < 1024) setIsSidebarOpen(false);
            }}
            onAddProject={handleAddProject}
            onDeleteProject={handleDeleteProject}
          />

          <div className="mt-auto pt-4 border-t border-border/50">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/5"
              onClick={handleClearAllData}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All Data
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-full relative">
        {selectedProject ? (
          <ProjectView
            project={selectedProject}
            tasks={projectTasks}
            onAddTask={handleAddTask}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-muted/30 overflow-y-auto">
            <div className="max-w-2xl w-full">
              <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 border bg-card aspect-[16/10]">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/26f2d968-6868-4846-b56b-1f7248f0d393/focusflow-dashboard-preview-7022a473-1781451862362.webp" 
                  alt="FocusFlow Preview" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 mx-auto rotate-3 hover:rotate-0 transition-transform duration-300">
                <Layout className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-4xl font-extrabold mb-4 tracking-tight text-foreground">Ready to focus?</h2>
              <p className="text-muted-foreground max-w-lg mx-auto text-xl leading-relaxed mb-10">
                Stop juggling spreadsheets. FocusFlow helps you organize tasks, track projects, and hit deadlines with ease—all right in your browser.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                <Button size="lg" className="h-12 px-8 text-lg font-semibold rounded-xl shadow-lg shadow-primary/20" onClick={() => setIsSidebarOpen(true)}>
                  Create Project
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8 text-lg font-medium rounded-xl" onClick={handleLoadDemoData}>
                  Load Demo Data
                </Button>
              </div>

              <div className="flex flex-col items-center gap-6 pt-6 border-t border-border/50">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-accent flex items-center justify-center text-xs font-bold text-muted-foreground">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium text-muted-foreground">Trusted by over 10,000+ creators and engineers</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
