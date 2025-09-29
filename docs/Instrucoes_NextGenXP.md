# Instruções para o Painel de Gestão NextGenXP

Este documento fornece orientações detalhadas sobre a estrutura do repositório, como visualizar o protótipo do frontend e como configurar e executar o backend da aplicação NextGenXP, bem como a execução completa do aplicativo.

## 1. Repositório GitHub

O projeto está organizado em um repositório GitHub para facilitar a gestão e manutenção. Você pode acessá-lo em: [https://github.com/xebaraxeba/nextgenxp-dashboard](https://github.com/xebaraxeba/nextgenxp-dashboard)

### 1.1. Estrutura de Diretórios

A estrutura do repositório é a seguinte:

```
nextgenxp-dashboard/
├── frontend/             # Contém o código-fonte da aplicação web (React)
│   ├── public/           # Arquivos públicos, incluindo o index.html
│   └── src/              # Componentes React, CSS, etc.
├── backend/              # Contém o código-fonte da API de backend (Python)
├── docs/                 # Documentação do projeto, especificações e planejamento
└── README.md             # Visão geral do projeto e instruções básicas
```

## 2. Visualizando o Protótipo do Frontend (Apenas Interface Estática)

Para uma visualização rápida da interface estática do frontend, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/xebaraxeba/nextgenxp-dashboard.git
    ```
2.  **Navegue até o diretório do frontend:**
    ```bash
    cd nextgenxp-dashboard/frontend
    ```
3.  **Abra o arquivo `index.html` em seu navegador web preferido.**

    -   **No macOS:**
        ```bash
        open index.html
        ```
    -   **No Linux:**
        ```bash
        x-www-browser index.html
        ```
    -   **No Windows:**
        ```bash
        start index.html
        ```

    Alternativamente, você pode arrastar e soltar o arquivo `index.html` diretamente na janela do seu navegador.

**Nota Importante:** Esta visualização exibirá apenas a interface do usuário (frontend). As funcionalidades que dependem de comunicação com o backend (como login, listagem de projetos, etc.) não estarão ativas.

## 3. Configuração e Execução do Backend (Python)

O backend é desenvolvido em Python e utiliza Flask. Para configurá-lo e executá-lo, siga as instruções:

1.  **Certifique-se de ter Python 3 e `pip` instalados.**

2.  **Navegue até o diretório do backend:**
    ```bash
    cd nextgenxp-dashboard/backend
    ```

3.  **Crie um ambiente virtual (recomendado):**
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # No Linux/macOS
    # ou
    .\venv\Scripts\activate   # No Windows (PowerShell)
    ```

4.  **Instale as dependências:**
    ```bash
    pip install Flask Flask-CORS
    # Pode ser necessário instalar outras dependências como Flask-SQLAlchemy, etc., dependendo da implementação completa.
    ```

5.  **Execute o servidor Flask:**
    ```bash
    python3 main.py
    ```

    O servidor deve iniciar e ficar acessível em `http://127.0.0.1:5000` (ou outra porta, dependendo da configuração em `main.py`). Mantenha este terminal aberto e o backend em execução.

## 4. Configuração e Execução do Frontend (React com Servidor de Desenvolvimento)

Para executar o frontend React com todas as suas funcionalidades e conectá-lo ao backend, você precisará de um ambiente Node.js e npm/yarn.

1.  **Certifique-se de ter Node.js e npm (ou yarn) instalados.**

2.  **Navegue até o diretório do frontend:**
    ```bash
    cd nextgenxp-dashboard/frontend
    ```

3.  **Instale as dependências do frontend:**
    ```bash
    npm install
    # ou
    yarn install
    ```

4.  **Inicie o servidor de desenvolvimento React:**
    ```bash
    npm start
    # ou
    yarn start
    ```

    Isso geralmente abrirá o aplicativo no seu navegador em `http://localhost:3000`. O servidor de desenvolvimento do React vem com um proxy configurado para redirecionar requisições de API para o backend em `http://127.0.0.1:5000`.

## 5. Visualização Completa do Aplicativo

Para visualizar o aplicativo em sua totalidade, com o frontend e o backend funcionando juntos, siga estes passos:

1.  **Primeiro, inicie o backend** seguindo as instruções na **Seção 3**. Mantenha o terminal do backend aberto.
2.  **Em um novo terminal, inicie o frontend** seguindo as instruções na **Seção 4**. O navegador deve abrir automaticamente com o aplicativo React.

Agora, o frontend React fará requisições ao backend Python, e você poderá interagir com todas as funcionalidades do aplicativo.

--- 

**Autor:** Manus AI
**Data:** 29 de Setembro de 2025
