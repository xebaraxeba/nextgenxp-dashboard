import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Users, 
  AlertTriangle,
  TrendingUp,
  Activity,
  Plus,
  Filter
} from 'lucide-react';

const Dashboard = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Evento de Lançamento Q4',
      sector: 'Comunicação',
      status: 'Em Andamento',
      progress: 65,
      phases: {
        'Pré Evento': 'Concluído',
        'In Loco': 'Em Andamento',
        'Pós Evento': 'A Fazer'
      },
      tasksCount: { total: 12, completed: 8 },
      dueDate: '2024-12-15'
    },
    {
      id: 2,
      name: 'Caravana Nordeste',
      sector: 'Coletivos',
      status: 'Planejado',
      progress: 25,
      phases: {
        'Pré Evento': 'Em Andamento',
        'In Loco': 'A Fazer',
        'Pós Evento': 'A Fazer'
      },
      tasksCount: { total: 18, completed: 4 },
      dueDate: '2025-01-20'
    },
    {
      id: 3,
      name: 'Parceria Estratégica Tech',
      sector: 'Parcerias',
      status: 'Em Andamento',
      progress: 80,
      phases: {
        'Pré Evento': 'Concluído',
        'In Loco': 'Concluído',
        'Pós Evento': 'Em Andamento'
      },
      tasksCount: { total: 8, completed: 6 },
      dueDate: '2024-11-30'
    }
  ]);

  const [myTasks] = useState([
    { id: 1, title: 'Revisar material de comunicação', project: 'Evento de Lançamento Q4', dueDate: '2024-10-15', priority: 'Alta' },
    { id: 2, title: 'Coordenar logística do evento', project: 'Caravana Nordeste', dueDate: '2024-10-20', priority: 'Média' },
    { id: 3, title: 'Finalizar relatório de parceria', project: 'Parceria Estratégica Tech', dueDate: '2024-10-12', priority: 'Alta' }
  ]);

  const [kpis] = useState({
    totalProjects: 12,
    activeProjects: 8,
    completedTasks: 156,
    pendingTasks: 43,
    teamMembers: 24
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Concluído': return 'bg-green-500';
      case 'Em Andamento': return 'bg-blue-500';
      case 'Planejado': return 'bg-yellow-500';
      case 'A Fazer': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return 'destructive';
      case 'Média': return 'default';
      case 'Baixa': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Painel de Gestão NextGenXP</h1>
            <p className="text-muted-foreground">Visão geral dos projetos e atividades</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Novo Projeto
            </Button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Projetos</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpis.totalProjects}</div>
              <p className="text-xs text-muted-foreground">
                +2 desde o mês passado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpis.activeProjects}</div>
              <p className="text-xs text-muted-foreground">
                67% do total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tarefas Concluídas</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpis.completedTasks}</div>
              <p className="text-xs text-muted-foreground">
                +12% esta semana
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tarefas Pendentes</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpis.pendingTasks}</div>
              <p className="text-xs text-muted-foreground">
                -8% esta semana
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Membros da Equipe</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpis.teamMembers}</div>
              <p className="text-xs text-muted-foreground">
                Ativos no sistema
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects Overview */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Visão Geral dos Projetos</CardTitle>
                <CardDescription>Status atual dos projetos por setor</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{project.name}</h3>
                          <p className="text-sm text-muted-foreground">{project.sector}</p>
                        </div>
                        <Badge variant={project.status === 'Concluído' ? 'default' : 'secondary'}>
                          {project.status}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progresso Geral</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="flex justify-between items-center text-sm">
                        <div className="flex gap-2">
                          {Object.entries(project.phases).map(([phase, status]) => (
                            <div key={phase} className="flex items-center gap-1">
                              <div className={`w-2 h-2 rounded-full ${getStatusColor(status)}`}></div>
                              <span className="text-xs">{phase}</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-muted-foreground">
                          {project.tasksCount.completed}/{project.tasksCount.total} tarefas
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* My Tasks */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Minhas Tarefas</CardTitle>
                <CardDescription>Tarefas atribuídas a você</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {myTasks.map((task) => (
                    <div key={task.id} className="border rounded-lg p-3 space-y-2">
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm">{task.title}</h4>
                        <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{task.project}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {task.dueDate}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Atividades Recentes</CardTitle>
                <CardDescription>Últimas atualizações do sistema</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div className="text-sm">
                      <p className="font-medium">Tarefa concluída</p>
                      <p className="text-muted-foreground">Material de comunicação aprovado</p>
                      <p className="text-xs text-muted-foreground">há 2 horas</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="text-sm">
                      <p className="font-medium">Nova tarefa criada</p>
                      <p className="text-muted-foreground">Coordenar logística do evento</p>
                      <p className="text-xs text-muted-foreground">há 4 horas</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                    <div className="text-sm">
                      <p className="font-medium">Projeto atualizado</p>
                      <p className="text-muted-foreground">Caravana Nordeste movida para fase In Loco</p>
                      <p className="text-xs text-muted-foreground">ontem</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
