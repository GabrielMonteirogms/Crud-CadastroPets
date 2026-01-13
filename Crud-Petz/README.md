# 🐾 Crud-Petz

Crud-Petz é uma aplicação web para gerenciar informações de uma clínica veterinária ou pet shop. O sistema permite o cadastro de usuários, donos, pets e vacinas, utilizando uma interface simples e intuitiva construída com Tailwind CSS e JavaScript, com Supabase para o backend.
Aplicação web para gerenciar informações de uma clínica veterinária ou pet shop.

## 🚀 Como Acessar

Para acessar o sistema e testar as funcionalidades, utilize as seguintes credenciais:

-   **Email:** `vitor@example.com`
-   **Senha:** `123456`

## ✨ Funcionalidades

- **Autenticação de Usuários:** Sistema completo de login, cadastro e logout.
- **Gerenciamento de Pets:** CRUD (Criar, Ler, Atualizar, Deletar) completo para os pets.
- **Gerenciamento de Donos:** Interface para cadastro e listagem de donos.
- **Gerenciamento de Vacinas:** Interface para cadastro e listagem de vacinas.
- **Interface Responsiva:** Layout adaptável para diferentes tamanhos de tela.
- **Notificações:** Alertas amigáveis utilizando a biblioteca SweetAlert2.
-   Autenticação de Usuários
-   Gerenciamento de Pets (CRUD)
-   Gerenciamento de Donos
-   Gerenciamento de Vacinas

## 🚀 Tecnologias Utilizadas
## 🛠️ Tecnologias

### Frontend
- **HTML5**
- **Tailwind CSS:** Para estilização rápida e moderna.
- **JavaScript (ES6+):** Com estrutura modular para organização do código.
- **SweetAlert2:** Para exibir notificações e modais de confirmação.

### Backend
- **Supabase:**
  - **Database:** Banco de dados PostgreSQL.
  - **Authentication:** Gerenciamento de usuários.
  - **APIs:** APIs REST geradas automaticamente para interagir com o banco de dados.

## 📁 Estrutura do Projeto

O projeto está organizado da seguinte forma:

```
Crud-Petz/
├── css/                  # (Opcional) Arquivos CSS customizados
├── images/               # Imagens e logos da aplicação
├── js/
│   ├── modules/
│   │   ├── auth.js       # Lógica de autenticação (login, signup, logout)
│   │   ├── config.js     # Configurações do Supabase (URL e API Key)
│   │   └── pets.js       # Funções CRUD para a tabela 'pets'
│   ├── ui/
│   │   ├── authUI.js     # Manipulação de eventos da UI de autenticação
│   │   └── petsUI.js     # Manipulação de eventos da UI de pets
│   ├── mainCadastro.js   # Ponto de entrada para a página de cadastro
│   ├── mainLogin.js      # Ponto de entrada para a página de login
│   ├── mainMenu.js       # Ponto de entrada para a página do menu principal
│   └── mainPets.js       # Ponto de entrada para a página de pets
├── sql/
│   └── donos.sql         # Script SQL para criação da tabela 'donos' e políticas RLS
├── cadastro.html         # Página de cadastro de usuário
├── donos.html            # Página de gerenciamento de donos
├── index.html            # Página de login
├── menuPETZ.html         # Menu principal da aplicação
├── pets.html             # Página de gerenciamento de pets
├── vacinacao.html        # Página de gerenciamento de vacinação
└── vacinas.html          # Página de gerenciamento de vacinas
```

