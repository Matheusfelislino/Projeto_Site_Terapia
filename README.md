
# 🌿 Terapia Integrativa — Site Institucional

Site institucional completo para empresa de Terapia Integrativa com **área pública** e **área administrativa privada** para a terapeuta.

## 📸 Screenshots

### Área Pública — Home
![Home](https://github.com/user-attachments/assets/a4770e0e-9b19-4575-a131-bcef8ff36085)

### Área Administrativa — Login
![Login](https://github.com/user-attachments/assets/52bd9f4e-c068-45b9-98c7-35b2128475f6)

### Painel da Terapeuta — Dashboard
![Dashboard](https://github.com/user-attachments/assets/a27f31de-9e8f-4ae4-9ef7-7c2332ce2f1a)

### Calendário de Atendimentos
![Calendário](https://github.com/user-attachments/assets/72560f70-c5ad-4978-abee-4b2010c8efdf)

### Gestão de Pacientes
![Pacientes](https://github.com/user-attachments/assets/751b9b32-238b-4ed7-807d-05cc0e0c4d23)

---

## 🗂️ Estrutura do Projeto

```
/
├── backend/          # API Node.js + Express + lowdb
│   ├── src/
│   │   ├── index.js          # Servidor Express
│   │   ├── database.js       # Banco de dados JSON
│   │   ├── middleware/auth.js # Middleware JWT
│   │   └── routes/
│   │       ├── auth.js       # Login e troca de senha
│   │       ├── patients.js   # CRUD de pacientes
│   │       ├── appointments.js # CRUD de atendimentos
│   │       └── files.js      # Upload/download de arquivos
│   └── .env.example
│
└── frontend/         # React 18 + TypeScript + Vite
    └── src/
        ├── contexts/AuthContext.tsx  # Autenticação JWT
        ├── services/api.ts          # Cliente Axios
        ├── components/              # Navbar, Footer, PrivateRoute
        └── pages/
            ├── public/   # Home, Sobre, Pacotes, Técnicas, Terapia, Contato
            └── admin/    # Login, Dashboard, Calendário, Pacientes, Arquivos, Config
```

---

## 🌐 Área Pública

| Página | Rota | Descrição |
|--------|------|-----------|
| Home | `/` | Banner, serviços, pacotes, depoimentos, CTA |
| Sobre | `/sobre` | História, formação, missão/visão/valores |
| Terapia Integrativa | `/terapia-integrativa` | O que é, benefícios, para quem é indicada |
| Técnicas | `/tecnicas` | 8 técnicas com accordion expandível |
| Pacotes | `/pacotes` | 3 pacotes com preços e benefícios |
| Contato | `/contato` | Formulário + WhatsApp + informações |

---

## 🔒 Área Administrativa

| Página | Rota | Descrição |
|--------|------|-----------|
| Login | `/admin/login` | Autenticação segura com JWT |
| Dashboard | `/admin` | Stats do dia, atendimentos, ações rápidas |
| Calendário | `/admin/calendario` | Visualização mensal/semanal/diária |
| Pacientes | `/admin/pacientes` | Lista, busca, CRUD de pacientes |
| Pasta do Paciente | `/admin/pacientes/:id` | Dados, histórico, anotações clínicas, arquivos |
| Arquivos | `/admin/arquivos` | Upload/download por paciente |
| Configurações | `/admin/configuracoes` | Troca de senha |

---

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- npm 9+

### Backend

```bash
cd backend
cp .env.example .env
# Edite o .env com suas configurações
npm install
npm start
# Servidor em http://localhost:3001
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# Aplicação em http://localhost:5173
```

### Credenciais padrão (altere no .env)

```
E-mail: terapeuta@terapiaintegrativa.com.br
Senha:  Terapeuta@2024
```

> ⚠️ **Importante:** Troque a senha imediatamente após o primeiro acesso!

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Roteamento | React Router v6 |
| HTTP Client | Axios |
| Calendário | react-big-calendar + moment.js |
| Ícones | react-icons |
| Backend | Node.js, Express |
| Banco de Dados | lowdb (JSON file-based) |
| Autenticação | JWT (jsonwebtoken) |
| Senhas | bcryptjs |
| Upload | multer |
| IDs | uuid |

---

## 🎨 Design

- **Cores:** Verde sage, lilás, bege, azul claro
- **Tipografia:** Playfair Display (títulos) + Lato (corpo)
- **Responsivo:** Mobile-first, funciona em celular, tablet e desktop
- **Estilo:** Moderno, minimalista e acolhedor

---

## 🔐 Segurança

- Senhas armazenadas com hash bcrypt (salt rounds: 10)
- Autenticação via JWT com expiração de 8 horas
- Middleware de autenticação em todas as rotas privadas
- Upload restrito a tipos seguros de arquivo (PDF, imagens, documentos)
- Limite de 10MB por arquivo enviado

---

## 📝 Autor

**Matheus Felis Lino** — Desenvolvedor Full Stack  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-blue?logo=linkedin)](https://www.linkedin.com/in/matheus-felis-lino/)
