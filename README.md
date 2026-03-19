
# 🌿 Terapia Integrativa — Site Institucional

Site institucional completo para empresa de Terapia Integrativa com **área pública** e **área administrativa privada** para a terapeuta.

## 📸 Screenshots

### Área Pública — Home
![Home](assets/Home.png)

### Área Administrativa — Login
![Login](assets/Login.png)

### Painel da Terapeuta — Dashboard
![Dashboard](assets/Dashboard.png)
### Calendário de Atendimentos
![Calendário](assets/Calendario.png)

### Gestão de Pacientes
![Pacientes]assets/GestaoPaciente.png)

## Gestão de Arquivos
![Arquivos](assets/GestaoArquivo.png)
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
