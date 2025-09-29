import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Calendar, 
  Clock, 
  User, 
  Plus,
  MoreHorizontal,
  AlertCircle
} from 'lucide-react';

const KanbanBoard = ({ projectId = 1 }) => {
  const [columns] = useState([
    { id: 'todo', title: 'A Fazer', color: 'bg-gray-100' },
    { id: 'inprogress', title: 'Em Andamento', color: 'bg-blue-100' },
    { id: 'done', title: 'Concluído', color: 'bg-green-100' }
  ]);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Definir cronograma do evento',
      description: 'Estabelecer datas e marcos importantes para o evento de lançamento',
      status: 'todo',
      priority: 'Alta',
      assignee: { name: 'Ana Silva', avatar: '', initials: 'AS' },
      dueDate: '2024-10-15',
      tags: ['Planejamento', 'Cronograma'],
      phase: 'Pré Evento'
    },
    {
      id: 2,
      title: 'Criar material de divulgação',
      description: 'Desenvolver peças gráficas e conteúdo para divulgação do evento',
      status: 'inprogress',
      priority: 'Alta',
      assignee: { name: 'Carlos Santos', avatar: '', initials: 'CS' },
      dueDate: '2024-10-18',
      tags: ['Design', 'Marketing'],
      phase: 'Pré Evento'
    },
    {
      id: 3,
      title: 'Reservar local do evento',
      description: 'Confirmar reserva e detalhes logísticos do local',
      status: 'done',
      priority: 'Média',
      assignee: { name: 'Maria Oliveira', avatar: '', initials: 'MO' },
      dueDate: '2024-10-10',
      tags: ['Logística', 'Local'],
      phase: 'Pré Evento'
    },
    {
      id: 4,
      title: 'Coordenar equipe de apoio',
      description: 'Organizar e briefar equipe de apoio para o dia do evento',
      status: 'todo',
      priority: 'Média',
      assignee: { name: 'João Costa', avatar: '', initials: 'JC' },
      dueDate: '2024-10-20',
      tags: ['Equipe', 'Coordenação'],
      phase: 'In Loco'
    },
    {
      id: 5,
      title: 'Configurar sistema de som',
      description: 'Testar e configurar equipamentos de áudio',
      status: 'inprogress',
      priority: 'Alta',
      assignee: { name: 'Pedro Lima', avatar: '', initials: 'PL' },
      dueDate: '2024-10-22',
      tags: ['Técnico', 'Áudio'],
      phase: 'In Loco'
    },
    {
      id: 6,
      title: 'Relatório de feedback',
      description: 'Compilar feedback dos participantes e análise do evento',
      status: 'todo',
      priority: 'Baixa',
      assignee: { name: 'Ana Silva', avatar: '', initials: 'AS' },
      dueDate: '2024-10-25',
      tags: ['Relatório', 'Análise'],
      phase: 'Pós Evento'
    }
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return 'destructive';
      case 'Média': return 'default';
      case 'Baixa': return 'secondary';
      default: return 'default';
    }
  };

  const getPhaseColor = (phase) => {
    switch (phase) {
      case 'Pré Evento': return 'bg-blue-500';
      case 'In Loco': return 'bg-green-500';
      case 'Pós Evento': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData('text/plain'));
    
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Quadro Kanban</h1>
            <p className="text-muted-foreground">Evento de Lançamento Q4 - Gestão de Tarefas</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <MoreHorizontal className="w-4 h-4 mr-2" />
              Opções
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Nova Tarefa
            </Button>
          </div>
        </div>

        {/* Phase Legend */}
        <div className="flex gap-4 items-center">
          <span className="text-sm font-medium">Fases:</span>
          <div className="flex gap-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm">Pré Evento</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm">In Loco</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-sm">Pós Evento</span>
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((column) => (
            <div key={column.id} className="space-y-4">
              <div className={`rounded-lg p-4 ${column.color}`}>
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-lg">{column.title}</h2>
                  <Badge variant="secondary">
                    {getTasksByStatus(column.id).length}
                  </Badge>
                </div>
              </div>

              <div 
                className="space-y-3 min-h-[500px]"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, column.id)}
              >
                {getTasksByStatus(column.id).map((task) => (
                  <Card 
                    key={task.id}
                    className="cursor-move hover:shadow-md transition-shadow"
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-base">{task.title}</CardTitle>
                        <div className="flex gap-1">
                          <div className={`w-2 h-2 rounded-full ${getPhaseColor(task.phase)}`}></div>
                          {isOverdue(task.dueDate) && task.status !== 'done' && (
                            <AlertCircle className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                      </div>
                      <CardDescription className="text-sm">
                        {task.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="pt-0 space-y-3">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {task.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Priority and Due Date */}
                      <div className="flex justify-between items-center">
                        <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                          {task.priority}
                        </Badge>
                        <div className={`flex items-center gap-1 text-xs ${
                          isOverdue(task.dueDate) && task.status !== 'done' 
                            ? 'text-red-500' 
                            : 'text-muted-foreground'
                        }`}>
                          <Calendar className="w-3 h-3" />
                          {task.dueDate}
                        </div>
                      </div>

                      {/* Assignee */}
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={task.assignee.avatar} />
                          <AvatarFallback className="text-xs">
                            {task.assignee.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-muted-foreground">
                          {task.assignee.name}
                        </span>
                      </div>

                      {/* Phase */}
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${getPhaseColor(task.phase)}`}></div>
                        <span className="text-xs text-muted-foreground">{task.phase}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;
