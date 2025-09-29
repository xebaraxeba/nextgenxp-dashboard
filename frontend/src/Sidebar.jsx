import React from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  BarChart3, 
  Calendar, 
  Users, 
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  CheckSquare,
  MessageSquare,
  Bell,
  Bot
} from 'lucide-react';

const Sidebar = ({ user, currentView, onViewChange, onLogout, isCollapsed, onToggleCollapse }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, badge: null },
    { id: 'projects', label: 'Projetos', icon: Briefcase, badge: '8' },
    { id: 'kanban', label: 'Quadro Kanban', icon: CheckSquare, badge: null },
    { id: 'ai-tasks', label: 'IA - Tarefas', icon: Bot, badge: 'Novo' },
    { id: 'calendar', label: 'Calendário', icon: Calendar, badge: null },
    { id: 'team', label: 'Equipe', icon: Users, badge: null },
    { id: 'reports', label: 'Relatórios', icon: BarChart3, badge: null },
    { id: 'notifications', label: 'Notificações', icon: Bell, badge: '3' },
    { id: 'messages', label: 'Mensagens', icon: MessageSquare, badge: '2' }
  ];

  const bottomMenuItems = [
    { id: 'settings', label: 'Configurações', icon: Settings, badge: null }
  ];

  const handleMenuClick = (itemId) => {
    onViewChange(itemId);
  };

  return (
    <div className={`bg-card border-r border-border h-screen flex flex-col transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">XP</span>
              </div>
              <span className="font-semibold text-foreground">NextGenXP</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleCollapse}
            className="p-1 h-8 w-8"
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      {/* User Profile */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user?.avatar} />
            <AvatarFallback>{user?.initials}</AvatarFallback>
          </Avatar>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user?.name}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.role}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-2 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? 'secondary' : 'ghost'}
              className={`w-full justify-start h-10 ${
                isCollapsed ? 'px-2' : 'px-3'
              } ${isActive ? 'bg-secondary text-secondary-foreground' : ''}`}
              onClick={() => handleMenuClick(item.id)}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="ml-3 flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <Badge variant={item.badge === 'Novo' ? 'default' : 'secondary'} className="ml-auto text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Button>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="p-2 border-t border-border space-y-1">
        {bottomMenuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? 'secondary' : 'ghost'}
              className={`w-full justify-start h-10 ${
                isCollapsed ? 'px-2' : 'px-3'
              } ${isActive ? 'bg-secondary text-secondary-foreground' : ''}`}
              onClick={() => handleMenuClick(item.id)}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="ml-3 flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="ml-auto text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </Button>
          );
        })}
        
        {/* Logout Button */}
        <Button
          variant="ghost"
          className={`w-full justify-start h-10 text-destructive hover:text-destructive hover:bg-destructive/10 ${
            isCollapsed ? 'px-2' : 'px-3'
          }`}
          onClick={onLogout}
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          {!isCollapsed && (
            <span className="ml-3 flex-1 text-left">Sair</span>
          )}
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
