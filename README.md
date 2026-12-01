# ConectaDoa

O ConectaDoa é um projeto acadêmico desenvolvido com a proposta de conectar pessoas interessadas em ajudar organizações não governamentais (ONGs), facilitando iniciativas de doação.

## Tecnologias utilizadas

- JavaScript
- Vite+
- Node.js
- Express
- MySQL
- mysql2
- bcryptjs
- JSON Web Token (JWT)
- dotenv
- Git e GitHub

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/juniorandreotti05/conectadoa.git
cd conectadoa
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o banco de dados

No MySQL Workbench, abra e execute os arquivos nesta ordem:

1. `database/schema.sql`
2. `database/seed.sql`

O primeiro arquivo cria o banco de dados e as tabelas. O segundo cadastra o usuário de demonstração.

### 4. Configurar as variáveis de ambiente

Na raiz do projeto, crie uma cópia do arquivo `.env.example` com o nome `.env`.

No PowerShell:

```powershell
Copy-Item .env.example .env
```

Edite o arquivo `.env`, preenchendo a senha do MySQL e um segredo JWT longo e aleatório.

Não compartilhe nem publique o arquivo `.env`.

### 5. Iniciar a API

Em um terminal, execute:

```bash
npm run api
```

A API será iniciada em `http://localhost:3000`.

### 6. Iniciar a interface

Abra outro terminal na pasta do projeto e execute:

```bash
npm run dev
```

Acesse `http://localhost:5173` no navegador.

## Usuário de demonstração

- E-mail: voluntario@exemplo.com
- Senha: conectadoa123

## Funcionalidades implementadas

- Conexão da API com o banco de dados MySQL.
- Autenticação por e-mail e senha.
- Verificação de senha com bcryptjs.
- Geração de token JWT.
- Middleware para proteção de rota.
- Bloqueio de acesso sem token ou com token inválido.
- Interface de login e opção de sair do sistema.

## Rotas da API

| Método | Rota              | Descrição                       |
| ------ | ----------------- | ------------------------------- |
| GET    | `/api/health`     | Verifica o funcionamento da API |
| POST   | `/api/auth/login` | Realiza o login                 |
| GET    | `/api/protegida`  | Testa o acesso com token JWT    |

## Estrutura do projeto

- `src/`: arquivos da interface.
- `server/`: código da API e autenticação.
- `database/`: scripts SQL do banco de dados.
- `.env.example`: modelo das variáveis de ambiente.
- `vite.config.ts`: configuração do Vite+ e proxy da API.

## Funcionalidades futuras

- Cadastro, consulta, edição e exclusão de doadores.
- Cadastro e gerenciamento de doações.
- Integração das demais funcionalidades com a interface.
- Melhorias na navegação e experiência do usuário.

## Objetivo acadêmico

O projeto tem como objetivo praticar o desenvolvimento de aplicações web, a integração entre frontend e backend, a utilização de banco de dados relacional e a implementação de autenticação de usuários.
