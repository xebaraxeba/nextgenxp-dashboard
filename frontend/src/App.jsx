import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import AITaskCreator from './components/AITaskCreator';
import Sidebar from './components/Sidebar';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Check for existing user session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('nextgenxp_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('nextgenxp_user');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
    localStorage.removeItem('nextgenxp_user');
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  // Render login screen if user is not authenticated
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  // Render main application with sidebar
  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'kanban':
        return <KanbanBoard />;
      case 'projects':
        return <Dashboard />; // For now, using Dashboard for projects view
      case 'ai-tasks':
        return <AITaskCreator />;
      case 'calendar':
        return (
          <div className="min-h-screen bg-background p-6 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Calendário</h2>
              <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="min-h-screen bg-background p-6 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Equipe</h2>
              <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
            </div>
          </div>
        );
      case 'reports':
        return (
          <div className="min-h-screen bg-background p-6 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Relatórios</h2>
              <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
            </div>
          </div>
        );
      case 'notifications':
        return (
          <div className="min-h-screen bg-background p-6 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Notificações</h2>
              <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
            </div>
          </div>
        );
      case 'messages':
        return (
          <div className="min-h-screen bg-background p-6 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Mensagens</h2>
              <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen bg-background p-6 flex items-center justify-center">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold">Configurações</h2>
              <p className="text-muted-foreground">Funcionalidade em desenvolvimento</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        user={user}
        currentView={currentView}
        onViewChange={handleViewChange}
        onLogout={handleLogout}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />
      <main className={`flex-1 overflow-auto transition-all duration-300 ${
        sidebarCollapsed ? 'ml-0' : 'ml-0'
      }`}>
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;
