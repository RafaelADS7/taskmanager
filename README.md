# Task Manager - Web II

## Equipe
- Nome Completo do Aluno 1
- Nome Completo do Aluno 2
- Nome Completo do Aluno 3

## Descrição
Um gerenciador de tarefas moderno e intuitivo que permite aos usuários criar, organizar, atualizar e deletar suas tarefas de forma eficiente. O sistema conta com autenticação segura de usuários e persistência de dados em banco de dados NoSQL. Ideal para organizar projetos pessoais, estudos e trabalho do dia a dia.

## Tecnologias
- Next.js 16+ (App Router)
- MongoDB Atlas & Mongoose
- NextUI (HeroUI) & Tailwind CSS
- NextAuth.js v5
- TypeScript

## Funcionalidades
- [x] Cadastro e Login de Usuários
- [x] CRUD Completo de Tarefas (Create, Read, Update, Delete)
- [x] Sistema de Prioridades (Baixa, Média, Alta)
- [x] Marcar Tarefas como Concluídas
- [x] Filtrar Tarefas (Todas, Ativas, Concluídas)
- [x] Autenticação Segura com NextAuth.js
- [x] Proteção de Rotas (Acesso apenas autenticado)
- [x] Interface Responsiva (Mobile e Desktop)
- [x] Loading States
- [x] Tratamento de Erros
- [x] Dark Mode Support

## Requisitos Atendidos
✅ **Backend & Banco de Dados** - Conexão com MongoDB Atlas, Schemas com Mongoose, CRUD funcional (3.0 pontos)
✅ **Autenticação & Segurança** - Login/Registro funcional e proteção de rotas (2.0 pontos)
✅ **Frontend & UI** - Componentes HeroUI com Tailwind, responsividade e loading states (2.0 pontos)
✅ **Recursos Next.js** - Server vs Client Components, App Router, metadata dinâmico (1.5 pontos)
✅ **Deploy & Boas Práticas** - Deploy na Vercel, código limpo, try/catch, README (1.5 pontos)

## Configuração

### Pré-requisitos
- Node.js 18+ instalado
- Conta MongoDB Atlas (banco em nuvem)
- Git instalado

### Instruções para rodar localmente

1. **Clone o repositório**
   \`\`\`bash
   git clone https://github.com/seu-usuario/task-manager.git
   cd task-manager
   \`\`\`

2. **Configure o arquivo `.env.local`**
   - Obtenha a string de conexão MongoDB Atlas
   - Gere uma chave secreta: \`openssl rand -base64 32\`
   \`\`\`
   MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/tarefas
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=sua_chave_gerada_aqui
   \`\`\`

3. **Instale as dependências**
   \`\`\`bash
   npm install
   \`\`\`

4. **Inicie o servidor de desenvolvimento**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Abra no navegador**
   - Acesse [http://localhost:3000](http://localhost:3000)

## Deploy na Vercel

1. **Push seu código para GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Deploy na Vercel**
   - Acesse [vercel.com](https://vercel.com)
   - Conecte seu repositório GitHub
   - Configure as variáveis de ambiente no painel

3. **Variáveis de Ambiente (Vercel Settings)**
   - \`MONGODB_URI\` - String de conexão do MongoDB
   - \`NEXTAUTH_URL\` - URL do seu projeto Vercel
   - \`NEXTAUTH_SECRET\` - Chave secreta gerada

## Estrutura de Pastas
\`\`\`
app/
├── (auth)/
│   ├── login/
│   ├── signup/
│   └── layout.tsx
├── api/
│   └── auth/ & tasks/
├── dashboard/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── loading.tsx
│   └── not-found.tsx
├── actions/
│   └── auth.ts
├── page.tsx
├── layout.tsx
└── globals.css

components/
├── layout/
│   └── header.tsx
├── tasks/
│   ├── task-list.tsx
│   ├── task-form.tsx
│   └── task-item.tsx
└── ui/

lib/
├── db.ts
└── models.ts
\`\`\`

## Fluxo de Autenticação
1. Usuário acessa a aplicação
2. Redireciona para login se não autenticado
3. Realiza cadastro ou login
4. NextAuth.js cria sessão segura
5. Acessa dashboard protegido
6. Operações de tarefas vinculadas ao usuário

## Tratamento de Erros
- Try/Catch em todas as rotas de API
- Validação de entrada em formulários
- Mensagens de erro amigáveis ao usuário
- Logs de erro no servidor

## Contribuidores
- Aluno 1
- Aluno 2
- Aluno 3

---
*Avaliação - 3ª Unidade - Desenvolvimento Web II*
