#!/usr/bin/env python3
"""
Script para inicializar dados de exemplo no banco de dados.
"""

import os
import sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from flask import Flask
from src.models.user import db, User, Role
from src.models.project import Project, Phase, Task, Sector, Meeting
from datetime import datetime, date

def create_app():
    """Create Flask app for database initialization."""
    app = Flask(__name__)
    app.config['SECRET_KEY'] = 'asdf#FGSgvasgf$5$WGT'
    app.config['SQLALCHEMY_DATABASE_URI'] = f"sqlite:///{os.path.join(os.path.dirname(__file__), 'database', 'app.db')}"
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    db.init_app(app)
    
    return app

def init_roles():
    """Initialize user roles."""
    roles_data = [
        {'name': 'Administrador', 'description': 'Acesso completo ao sistema'},
        {'name': 'Gestor de Setor', 'description': 'Gerencia projetos e tarefas do seu setor'},
        {'name': 'Colaborador', 'description': 'Visualiza e atualiza suas próprias tarefas'}
    ]
    
    for role_data in roles_data:
        existing_role = Role.query.filter_by(name=role_data['name']).first()
        if not existing_role:
            role = Role(**role_data)
            db.session.add(role)
    
    db.session.commit()
    print("✓ Roles inicializadas")

def init_sectors():
    """Initialize sectors."""
    sectors_data = [
        'Comunicação',
        'Coletivos',
        'Parcerias',
        'Institucional',
        'Produção',
        'Conteúdo'
    ]
    
    for sector_name in sectors_data:
        existing_sector = Sector.query.filter_by(name=sector_name).first()
        if not existing_sector:
            sector = Sector(name=sector_name)
            db.session.add(sector)
    
    db.session.commit()
    print("✓ Setores inicializados")

def init_users():
    """Initialize demo users."""
    admin_role = Role.query.filter_by(name='Administrador').first()
    manager_role = Role.query.filter_by(name='Gestor de Setor').first()
    collaborator_role = Role.query.filter_by(name='Colaborador').first()
    
    users_data = [
        {
            'name': 'Administrador Sistema',
            'email': 'admin@nextgenxp.com',
            'password': 'admin123',
            'role_id': admin_role.id
        },
        {
            'name': 'João Gestor',
            'email': 'gestor@nextgenxp.com',
            'password': 'gestor123',
            'role_id': manager_role.id
        },
        {
            'name': 'Maria Colaboradora',
            'email': 'colaborador@nextgenxp.com',
            'password': 'colab123',
            'role_id': collaborator_role.id
        },
        {
            'name': 'Ana Silva',
            'email': 'ana.silva@nextgenxp.com',
            'password': 'ana123',
            'role_id': collaborator_role.id
        },
        {
            'name': 'Carlos Santos',
            'email': 'carlos.santos@nextgenxp.com',
            'password': 'carlos123',
            'role_id': collaborator_role.id
        },
        {
            'name': 'Maria Oliveira',
            'email': 'maria.oliveira@nextgenxp.com',
            'password': 'maria123',
            'role_id': collaborator_role.id
        },
        {
            'name': 'João Costa',
            'email': 'joao.costa@nextgenxp.com',
            'password': 'joao123',
            'role_id': collaborator_role.id
        },
        {
            'name': 'Pedro Lima',
            'email': 'pedro.lima@nextgenxp.com',
            'password': 'pedro123',
            'role_id': collaborator_role.id
        }
    ]
    
    for user_data in users_data:
        existing_user = User.query.filter_by(email=user_data['email']).first()
        if not existing_user:
            user = User(
                name=user_data['name'],
                email=user_data['email'],
                role_id=user_data['role_id']
            )
            user.set_password(user_data['password'])
            db.session.add(user)
    
    db.session.commit()
    print("✓ Usuários de demonstração criados")

def init_projects():
    """Initialize demo projects."""
    comunicacao_sector = Sector.query.filter_by(name='Comunicação').first()
    coletivos_sector = Sector.query.filter_by(name='Coletivos').first()
    parcerias_sector = Sector.query.filter_by(name='Parcerias').first()
    
    projects_data = [
        {
            'name': 'Evento de Lançamento Q4',
            'description': 'Evento de lançamento dos novos produtos para o quarto trimestre',
            'status': 'Em Andamento',
            'start_date': date(2024, 10, 1),
            'end_date': date(2024, 12, 15),
            'sector_id': comunicacao_sector.id
        },
        {
            'name': 'Caravana Nordeste',
            'description': 'Caravana de atividades e eventos na região Nordeste',
            'status': 'Planejado',
            'start_date': date(2024, 11, 1),
            'end_date': date(2025, 1, 20),
            'sector_id': coletivos_sector.id
        },
        {
            'name': 'Parceria Estratégica Tech',
            'description': 'Desenvolvimento de parceria estratégica com empresas de tecnologia',
            'status': 'Em Andamento',
            'start_date': date(2024, 9, 1),
            'end_date': date(2024, 11, 30),
            'sector_id': parcerias_sector.id
        }
    ]
    
    for project_data in projects_data:
        existing_project = Project.query.filter_by(name=project_data['name']).first()
        if not existing_project:
            project = Project(**project_data)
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
    print("✓ Projetos de demonstração criados")

def init_tasks():
    """Initialize demo tasks."""
    # Get users
    ana = User.query.filter_by(email='ana.silva@nextgenxp.com').first()
    carlos = User.query.filter_by(email='carlos.santos@nextgenxp.com').first()
    maria = User.query.filter_by(email='maria.oliveira@nextgenxp.com').first()
    joao = User.query.filter_by(email='joao.costa@nextgenxp.com').first()
    pedro = User.query.filter_by(email='pedro.lima@nextgenxp.com').first()
    
    # Get project and phases
    evento_project = Project.query.filter_by(name='Evento de Lançamento Q4').first()
    if evento_project:
        pre_evento_phase = Phase.query.filter_by(project_id=evento_project.id, name='Pré Evento').first()
        in_loco_phase = Phase.query.filter_by(project_id=evento_project.id, name='In Loco').first()
        pos_evento_phase = Phase.query.filter_by(project_id=evento_project.id, name='Pós Evento').first()
        
        tasks_data = [
            {
                'title': 'Definir cronograma do evento',
                'description': 'Estabelecer datas e marcos importantes para o evento de lançamento',
                'status': 'A Fazer',
                'priority': 'Alta',
                'due_date': date(2024, 10, 15),
                'phase_id': pre_evento_phase.id,
                'assigned_user_id': ana.id
            },
            {
                'title': 'Criar material de divulgação',
                'description': 'Desenvolver peças gráficas e conteúdo para divulgação do evento',
                'status': 'Em Andamento',
                'priority': 'Alta',
                'due_date': date(2024, 10, 18),
                'phase_id': pre_evento_phase.id,
                'assigned_user_id': carlos.id
            },
            {
                'title': 'Reservar local do evento',
                'description': 'Confirmar reserva e detalhes logísticos do local',
                'status': 'Concluído',
                'priority': 'Média',
                'due_date': date(2024, 10, 10),
                'phase_id': pre_evento_phase.id,
                'assigned_user_id': maria.id
            },
            {
                'title': 'Coordenar equipe de apoio',
                'description': 'Organizar e briefar equipe de apoio para o dia do evento',
                'status': 'A Fazer',
                'priority': 'Média',
                'due_date': date(2024, 10, 20),
                'phase_id': in_loco_phase.id,
                'assigned_user_id': joao.id
            },
            {
                'title': 'Configurar sistema de som',
                'description': 'Testar e configurar equipamentos de áudio',
                'status': 'Em Andamento',
                'priority': 'Alta',
                'due_date': date(2024, 10, 22),
                'phase_id': in_loco_phase.id,
                'assigned_user_id': pedro.id
            },
            {
                'title': 'Relatório de feedback',
                'description': 'Compilar feedback dos participantes e análise do evento',
                'status': 'A Fazer',
                'priority': 'Baixa',
                'due_date': date(2024, 10, 25),
                'phase_id': pos_evento_phase.id,
                'assigned_user_id': ana.id
            }
        ]
        
        for task_data in tasks_data:
            existing_task = Task.query.filter_by(title=task_data['title']).first()
            if not existing_task:
                task = Task(**task_data)
                db.session.add(task)
    
    db.session.commit()
    print("✓ Tarefas de demonstração criadas")

def main():
    """Initialize all demo data."""
    app = create_app()
    
    with app.app_context():
        # Create all tables
        db.create_all()
        print("✓ Tabelas do banco de dados criadas")
        
        # Initialize data
        init_roles()
        init_sectors()
        init_users()
        init_projects()
        init_tasks()
        
        print("\n🎉 Dados de demonstração inicializados com sucesso!")
        print("\nCredenciais de acesso:")
        print("- Administrador: admin@nextgenxp.com / admin123")
        print("- Gestor: gestor@nextgenxp.com / gestor123")
        print("- Colaborador: colaborador@nextgenxp.com / colab123")

if __name__ == '__main__':
    main()
