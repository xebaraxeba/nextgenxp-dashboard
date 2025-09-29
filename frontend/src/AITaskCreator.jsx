import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  Bot, 
  CheckCircle, 
  XCircle, 
  Clock,
  User,
  Calendar,
  AlertCircle,
  Wand2,
  Download
} from 'lucide-react';

const AITaskCreator = () => {
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [extractedTasks, setExtractedTasks] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const processingSteps = [
    'Analisando transcrição...',
    'Identificando tarefas...',
    'Extraindo responsáveis...',
    'Definindo prazos...',
    'Finalizando processamento...'
  ];

  // Mock extracted tasks for demonstration
  const mockExtractedTasks = [
    {
      id: 1,
      title: 'Finalizar apresentação do projeto',
      description: 'Completar os slides da apresentação para a reunião de quinta-feira',
      assignee: 'Ana Silva',
      dueDate: '2024-10-17',
      priority: 'Alta',
      confidence: 0.95,
      phase: 'Pré Evento',
      tags: ['Apresentação', 'Projeto']
    },
    {
      id: 2,
      title: 'Revisar orçamento do evento',
      description: 'Verificar e ajustar os custos estimados para o evento',
      assignee: 'Carlos Santos',
      dueDate: '2024-10-15',
      priority: 'Média',
      confidence: 0.88,
      phase: 'Pré Evento',
      tags: ['Orçamento', 'Financeiro']
    },
    {
      id: 3,
      title: 'Confirmar lista de convidados',
      description: 'Validar e finalizar a lista de participantes do evento',
      assignee: 'Maria Oliveira',
      dueDate: '2024-10-20',
      priority: 'Alta',
      confidence: 0.92,
      phase: 'Pré Evento',
      tags: ['Convidados', 'Lista']
    }
  ];

  const sampleTranscript = `Reunião de Planejamento - Evento de Lançamento Q4

Ana: Pessoal, precisamos finalizar a apresentação do projeto até quinta-feira. Ana, você pode ficar responsável por isso?

Ana: Claro, vou trabalhar nisso e ter tudo pronto até quinta.

Carlos: E sobre o orçamento? Ainda precisamos revisar os custos.

João: Carlos, você pode dar uma olhada no orçamento até terça-feira? É importante termos esses números fechados.

Carlos: Sem problema, vou revisar até terça.

Maria: E a lista de convidados? Ainda está em aberto.

Ana: Maria, você pode confirmar a lista até sexta-feira da próxima semana?

Maria: Perfeito, vou validar todos os nomes e confirmar até lá.

João: Ótimo, então temos: Ana com a apresentação até quinta, Carlos com o orçamento até terça, e Maria com a lista de convidados até sexta da próxima semana.`;

  const handleTranscriptChange = (e) => {
    setTranscript(e.target.value);
  };

  const loadSampleTranscript = () => {
    setTranscript(sampleTranscript);
  };

  const processTranscript = async () => {
    if (!transcript.trim()) {
      return;
    }

    setIsProcessing(true);
    setProcessingStep(0);
    setShowResults(false);

    // Simulate AI processing with steps
    for (let i = 0; i < processingSteps.length; i++) {
      setProcessingStep(i);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // Simulate extracted tasks
    setExtractedTasks(mockExtractedTasks);
    setIsProcessing(false);
    setShowResults(true);
  };

  const handleTaskApproval = (taskId, approved) => {
    setExtractedTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, approved } : task
      )
    );
  };

  const createApprovedTasks = () => {
    const approvedTasks = extractedTasks.filter(task => task.approved);
    console.log('Creating tasks:', approvedTasks);
    // Here you would integrate with your backend to create the tasks
    alert(`${approvedTasks.length} tarefas foram criadas com sucesso!`);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Alta': return 'destructive';
      case 'Média': return 'default';
      case 'Baixa': return 'secondary';
      default: return 'default';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'text-green-600';
    if (confidence >= 0.7) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-foreground flex items-center justify-center gap-2">
            <Bot className="w-8 h-8 text-primary" />
            Criação de Tarefas com IA
          </h1>
          <p className="text-muted-foreground">
            Faça upload de transcrições de reuniões e deixe a IA extrair tarefas automaticamente
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Transcrição da Reunião
                </CardTitle>
                <CardDescription>
                  Cole a transcrição da reunião ou carregue um arquivo
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Textarea
                    placeholder="Cole aqui a transcrição da reunião..."
                    value={transcript}
                    onChange={handleTranscriptChange}
                    rows={12}
                    className="resize-none"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">
                      {transcript.length} caracteres
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={loadSampleTranscript}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Carregar Exemplo
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    disabled={isProcessing}
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Arquivo
                  </Button>
                  <Button
                    onClick={processTranscript}
                    disabled={!transcript.trim() || isProcessing}
                    className="flex-1"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                        Processando...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4 mr-2" />
                        Processar com IA
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Processing Status */}
            {isProcessing && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Processamento em Andamento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>{processingSteps[processingStep]}</span>
                      <span>{Math.round(((processingStep + 1) / processingSteps.length) * 100)}%</span>
                    </div>
                    <Progress value={((processingStep + 1) / processingSteps.length) * 100} />
                  </div>
                  <Alert>
                    <Bot className="h-4 w-4" />
                    <AlertDescription>
                      A IA está analisando a transcrição e extraindo tarefas, responsáveis e prazos.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {showResults && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Tarefas Extraídas ({extractedTasks.length})
                  </CardTitle>
                  <CardDescription>
                    Revise e aprove as tarefas identificadas pela IA
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {extractedTasks.map((task) => (
                      <Card key={task.id} className="border-l-4 border-l-primary">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex justify-between items-start">
                            <h3 className="font-semibold text-base">{task.title}</h3>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant={task.approved === true ? "default" : "outline"}
                                onClick={() => handleTaskApproval(task.id, true)}
                              >
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant={task.approved === false ? "destructive" : "outline"}
                                onClick={() => handleTaskApproval(task.id, false)}
                              >
                                <XCircle className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>

                          <p className="text-sm text-muted-foreground">
                            {task.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            <Badge variant="outline" className="text-xs">
                              <User className="w-3 h-3 mr-1" />
                              {task.assignee}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              <Calendar className="w-3 h-3 mr-1" />
                              {task.dueDate}
                            </Badge>
                            <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                              {task.priority}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {task.phase}
                            </Badge>
                          </div>

                          <div className="flex justify-between items-center">
                            <div className="flex gap-1">
                              {task.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                            <div className={`text-xs font-medium ${getConfidenceColor(task.confidence)}`}>
                              Confiança: {Math.round(task.confidence * 100)}%
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setShowResults(false)}
                      className="flex-1"
                    >
                      Processar Novamente
                    </Button>
                    <Button
                      onClick={createApprovedTasks}
                      disabled={!extractedTasks.some(task => task.approved === true)}
                      className="flex-1"
                    >
                      Criar Tarefas Aprovadas
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {!showResults && !isProcessing && (
              <Card className="border-dashed">
                <CardContent className="p-8 text-center space-y-4">
                  <Bot className="w-12 h-12 text-muted-foreground mx-auto" />
                  <div>
                    <h3 className="font-semibold text-lg">Aguardando Processamento</h3>
                    <p className="text-muted-foreground">
                      Cole uma transcrição e clique em "Processar com IA" para começar
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITaskCreator;
