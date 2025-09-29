from flask import Blueprint, request, jsonify, session
from src.models.user import db, User
from src.models.project import Task, Phase, Project
from datetime import datetime

tasks_bp = Blueprint('tasks', __name__)

def require_auth():
    """Helper function to check authentication."""
    user_id = session.get('user_id')
    if not user_id:
        return None
    return User.query.get(user_id)

@tasks_bp.route('/tasks', methods=['GET'])
def get_tasks():
    """Get tasks with optional filtering."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        # Get query parameters
        project_id = request.args.get('project_id', type=int)
        phase_id = request.args.get('phase_id', type=int)
        assigned_user_id = request.args.get('assigned_user_id', type=int)
        status = request.args.get('status')
        my_tasks = request.args.get('my_tasks', type=bool)
        
        # Build query
        query = Task.query
        
        if project_id:
            query = query.join(Phase).filter(Phase.project_id == project_id)
        
        if phase_id:
            query = query.filter_by(phase_id=phase_id)
        
        if assigned_user_id:
            query = query.filter_by(assigned_user_id=assigned_user_id)
        
        if status:
            query = query.filter_by(status=status)
        
        if my_tasks:
            query = query.filter_by(assigned_user_id=current_user.id)
        
        tasks = query.all()
        
        return jsonify({
            'tasks': [task.to_dict() for task in tasks]
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@tasks_bp.route('/tasks', methods=['POST'])
def create_task():
    """Create a new task."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        data = request.get_json()
        
        if not data or not all(k in data for k in ['title', 'phase_id']):
            return jsonify({'error': 'Título e phase_id são obrigatórios'}), 400
        
        # Check if phase exists
        phase = Phase.query.get(data['phase_id'])
        if not phase:
            return jsonify({'error': 'Fase não encontrada'}), 400
        
        # Check permissions
        if current_user.role.name == 'Colaborador':
            # Colaboradores só podem criar tarefas para si mesmos
            if data.get('assigned_user_id') and data['assigned_user_id'] != current_user.id:
                return jsonify({'error': 'Colaboradores só podem criar tarefas para si mesmos'}), 403
        
        # Parse due_date if provided
        due_date = None
        if data.get('due_date'):
            due_date = datetime.strptime(data['due_date'], '%Y-%m-%d').date()
        
        # Create task
        task = Task(
            title=data['title'],
            description=data.get('description', ''),
            status=data.get('status', 'A Fazer'),
            priority=data.get('priority', 'Média'),
            due_date=due_date,
            phase_id=data['phase_id'],
            assigned_user_id=data.get('assigned_user_id')
        )
        
        db.session.add(task)
        db.session.commit()
        
        return jsonify({
            'message': 'Tarefa criada com sucesso',
            'task': task.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@tasks_bp.route('/tasks/<int:task_id>', methods=['GET'])
def get_task(task_id):
    """Get a specific task by ID."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        task = Task.query.get_or_404(task_id)
        
        return jsonify({'task': task.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@tasks_bp.route('/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    """Update a task."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        task = Task.query.get_or_404(task_id)
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Dados não fornecidos'}), 400
        
        # Check permissions
        if current_user.role.name == 'Colaborador':
            # Colaboradores só podem atualizar suas próprias tarefas
            if task.assigned_user_id != current_user.id:
                return jsonify({'error': 'Você só pode atualizar suas próprias tarefas'}), 403
        
        # Update fields
        if 'title' in data:
            task.title = data['title']
        
        if 'description' in data:
            task.description = data['description']
        
        if 'status' in data:
            task.status = data['status']
        
        if 'priority' in data:
            task.priority = data['priority']
        
        if 'due_date' in data:
            if data['due_date']:
                task.due_date = datetime.strptime(data['due_date'], '%Y-%m-%d').date()
            else:
                task.due_date = None
        
        if 'assigned_user_id' in data:
            # Only admins and managers can reassign tasks
            if current_user.role.name in ['Administrador', 'Gestor de Setor']:
                if data['assigned_user_id']:
                    # Check if assigned user exists
                    assigned_user = User.query.get(data['assigned_user_id'])
                    if not assigned_user:
                        return jsonify({'error': 'Usuário atribuído não encontrado'}), 400
                task.assigned_user_id = data['assigned_user_id']
            else:
                return jsonify({'error': 'Apenas administradores e gestores podem reatribuir tarefas'}), 403
        
        if 'phase_id' in data:
            # Only admins and managers can move tasks between phases
            if current_user.role.name in ['Administrador', 'Gestor de Setor']:
                phase = Phase.query.get(data['phase_id'])
                if not phase:
                    return jsonify({'error': 'Fase não encontrada'}), 400
                task.phase_id = data['phase_id']
            else:
                return jsonify({'error': 'Apenas administradores e gestores podem mover tarefas entre fases'}), 403
        
        task.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'message': 'Tarefa atualizada com sucesso',
            'task': task.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@tasks_bp.route('/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    """Delete a task."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        task = Task.query.get_or_404(task_id)
        
        # Check permissions
        if current_user.role.name == 'Colaborador':
            return jsonify({'error': 'Colaboradores não podem deletar tarefas'}), 403
        
        db.session.delete(task)
        db.session.commit()
        
        return jsonify({'message': 'Tarefa deletada com sucesso'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@tasks_bp.route('/tasks/bulk', methods=['POST'])
def create_bulk_tasks():
    """Create multiple tasks at once (for AI processing)."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        data = request.get_json()
        
        if not data or 'tasks' not in data:
            return jsonify({'error': 'Lista de tarefas é obrigatória'}), 400
        
        created_tasks = []
        
        for task_data in data['tasks']:
            if not all(k in task_data for k in ['title', 'phase_id']):
                continue  # Skip invalid tasks
            
            # Check if phase exists
            phase = Phase.query.get(task_data['phase_id'])
            if not phase:
                continue  # Skip if phase doesn't exist
            
            # Parse due_date if provided
            due_date = None
            if task_data.get('due_date'):
                try:
                    due_date = datetime.strptime(task_data['due_date'], '%Y-%m-%d').date()
                except ValueError:
                    continue  # Skip if date format is invalid
            
            # Find assigned user by name if provided
            assigned_user_id = None
            if task_data.get('assigned_user_name'):
                assigned_user = User.query.filter_by(name=task_data['assigned_user_name']).first()
                if assigned_user:
                    assigned_user_id = assigned_user.id
            
            # Create task
            task = Task(
                title=task_data['title'],
                description=task_data.get('description', ''),
                status=task_data.get('status', 'A Fazer'),
                priority=task_data.get('priority', 'Média'),
                due_date=due_date,
                phase_id=task_data['phase_id'],
                assigned_user_id=assigned_user_id
            )
            
            db.session.add(task)
            created_tasks.append(task)
        
        db.session.commit()
        
        return jsonify({
            'message': f'{len(created_tasks)} tarefas criadas com sucesso',
            'tasks': [task.to_dict() for task in created_tasks]
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500
