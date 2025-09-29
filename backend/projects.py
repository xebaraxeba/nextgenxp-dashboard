from flask import Blueprint, request, jsonify, session
from src.models.user import db, User
from src.models.project import Project, Phase, Task, Sector
from datetime import datetime, date

projects_bp = Blueprint('projects', __name__)

def require_auth():
    """Helper function to check authentication."""
    user_id = session.get('user_id')
    if not user_id:
        return None
    return User.query.get(user_id)

@projects_bp.route('/projects', methods=['GET'])
def get_projects():
    """Get all projects with optional filtering."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        # Get query parameters
        sector_id = request.args.get('sector_id', type=int)
        status = request.args.get('status')
        
        # Build query
        query = Project.query
        
        if sector_id:
            query = query.filter_by(sector_id=sector_id)
        
        if status:
            query = query.filter_by(status=status)
        
        projects = query.all()
        
        return jsonify({
            'projects': [project.to_dict() for project in projects]
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@projects_bp.route('/projects', methods=['POST'])
def create_project():
    """Create a new project."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        # Check permissions (Gestor de Setor or Administrador)
        if current_user.role.name not in ['Administrador', 'Gestor de Setor']:
            return jsonify({'error': 'Acesso negado'}), 403
        
        data = request.get_json()
        
        if not data or not all(k in data for k in ['name', 'sector_id']):
            return jsonify({'error': 'Nome e sector_id são obrigatórios'}), 400
        
        # Check if sector exists
        sector = Sector.query.get(data['sector_id'])
        if not sector:
            return jsonify({'error': 'Setor não encontrado'}), 400
        
        # Parse dates if provided
        start_date = None
        end_date = None
        
        if data.get('start_date'):
            start_date = datetime.strptime(data['start_date'], '%Y-%m-%d').date()
        
        if data.get('end_date'):
            end_date = datetime.strptime(data['end_date'], '%Y-%m-%d').date()
        
        # Create project
        project = Project(
            name=data['name'],
            description=data.get('description', ''),
            status=data.get('status', 'Planejado'),
            start_date=start_date,
            end_date=end_date,
            sector_id=data['sector_id']
        )
        
        db.session.add(project)
        db.session.flush()  # Get the project ID
        
        # Create default phases
        default_phases = ['Pré Evento', 'In Loco', 'Pós Evento']
        for phase_name in default_phases:
            phase = Phase(
                name=phase_name,
                project_id=project.id
            )
            db.session.add(phase)
        
        db.session.commit()
        
        return jsonify({
            'message': 'Projeto criado com sucesso',
            'project': project.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@projects_bp.route('/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    """Get a specific project by ID."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        project = Project.query.get_or_404(project_id)
        
        return jsonify({'project': project.to_dict()}), 200
        
    except Exception as e:
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@projects_bp.route('/projects/<int:project_id>', methods=['PUT'])
def update_project(project_id):
    """Update a project."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        # Check permissions
        if current_user.role.name not in ['Administrador', 'Gestor de Setor']:
            return jsonify({'error': 'Acesso negado'}), 403
        
        project = Project.query.get_or_404(project_id)
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'Dados não fornecidos'}), 400
        
        # Update fields
        if 'name' in data:
            project.name = data['name']
        
        if 'description' in data:
            project.description = data['description']
        
        if 'status' in data:
            project.status = data['status']
        
        if 'start_date' in data and data['start_date']:
            project.start_date = datetime.strptime(data['start_date'], '%Y-%m-%d').date()
        
        if 'end_date' in data and data['end_date']:
            project.end_date = datetime.strptime(data['end_date'], '%Y-%m-%d').date()
        
        if 'sector_id' in data:
            sector = Sector.query.get(data['sector_id'])
            if not sector:
                return jsonify({'error': 'Setor não encontrado'}), 400
            project.sector_id = data['sector_id']
        
        project.updated_at = datetime.utcnow()
        
        db.session.commit()
        
        return jsonify({
            'message': 'Projeto atualizado com sucesso',
            'project': project.to_dict()
        }), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@projects_bp.route('/projects/<int:project_id>', methods=['DELETE'])
def delete_project(project_id):
    """Delete a project."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        # Check permissions (only Administrador)
        if current_user.role.name != 'Administrador':
            return jsonify({'error': 'Acesso negado. Apenas administradores podem deletar projetos'}), 403
        
        project = Project.query.get_or_404(project_id)
        
        db.session.delete(project)
        db.session.commit()
        
        return jsonify({'message': 'Projeto deletado com sucesso'}), 200
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500

@projects_bp.route('/sectors', methods=['GET'])
def get_sectors():
    """Get all sectors."""
    try:
        current_user = require_auth()
        if not current_user:
            return jsonify({'error': 'Usuário não autenticado'}), 401
        
        sectors = Sector.query.all()
        
        return jsonify({
            'sectors': [sector.to_dict() for sector in sectors]
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Erro interno do servidor: {str(e)}'}), 500
