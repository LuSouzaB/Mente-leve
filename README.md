# Mente Leve

Ferramenta digital de autoacompanhamento emocional e organização de hábitos.
**Não é** um aplicativo clínico, não realiza diagnóstico e não substitui
psicólogos ou psiquiatras — é uma ferramenta complementar de autoconhecimento.

Construído com Next.js 15 (App Router), React, TypeScript, Tailwind CSS e
Supabase (autenticação + banco de dados).

## Funcionalidades

- Cadastro e login (com recuperação de senha pelo Supabase)
- Registro diário de humor (5 níveis) com observação opcional
- Checklist de hábitos de autocuidado, totalmente editável
- Histórico com gráfico de humor dos últimos 30 dias
- Aviso permanente + botão de ajuda com contato do CVV (188)
- Nunca diagnostica, interpreta ou sugere tratamento — apenas
  armazena e exibe o que a pessoa registrou

## Pré-requisitos

- Node.js 18.18 ou superior
- Uma conta gratuita em [supabase.com](https://supabase.com)

## 1. Configurando o Supabase

1. Crie um novo projeto em [supabase.com](https://supabase.com).
2. No painel do projeto, vá em **SQL Editor** → **New query**.
3. Abra o arquivo [`supabase/schema.sql`](./supabase/schema.sql) deste
   repositório, copie todo o conteúdo, cole no editor e clique em **Run**.
   Isso cria as tabelas (`habits`, `daily_entries`, `entry_habits`), as
   políticas de segurança (RLS) e o gatilho que já cria os hábitos padrão
   para cada novo usuário.
4. Vá em **Project Settings → API** e copie:
   - **Project URL**
   - **anon public key**

## 2. Configurando o projeto localmente

```bash
npm install
cp .env.example .env.local
```

Abra `.env.local` e preencha com os valores copiados do Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

## 3. Rodando localmente

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) — a aplicação já
redireciona para o cadastro/login automaticamente.

## 4. Publicando no Vercel

1. Suba este projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), clique em **New Project** e
   importe o repositório.
3. Em **Environment Variables**, adicione as mesmas duas variáveis do
   `.env.local` (`NEXT_PUBLIC_SUPABASE_URL` e
   `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4. Clique em **Deploy**. Em poucos minutos a aplicação estará no ar.

## Estrutura do projeto

```
app/                  # Rotas (App Router)
  login/               # Página de login
  cadastro/            # Página de cadastro
  hoje/                # Dashboard principal (registro do dia)
  historico/           # Histórico e gráfico de 30 dias
components/            # Componentes de interface reutilizáveis
hooks/                  # Hooks React (ex: useUser)
services/               # Acesso ao banco de dados (Supabase)
lib/supabase/           # Configuração dos clientes Supabase
types/                  # Tipos TypeScript do banco de dados
supabase/schema.sql     # Schema completo do banco (tabelas, RLS, triggers)
```

## Ética e limites do produto

Por design, este aplicativo **nunca**:

- diagnostica ou classifica o estado emocional do usuário;
- interpreta os dados registrados ou tira conclusões automáticas;
- sugere tratamento, conduta clínica ou medicação.

Ele apenas armazena e exibe os registros feitos pela própria pessoa, com
um aviso permanente e acesso rápido a ajuda profissional (CVV — 188).

## Próximos passos sugeridos (fora do escopo desta versão)

- Exportação de relatório em PDF para levar ao terapeuta
- Plano pago / white-label para clínicas e profissionais
- Notificações/lembretes gentis
