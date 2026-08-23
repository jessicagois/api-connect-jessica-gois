# API Connect

API REST para gerenciamento de usuários, desenvolvida como Produto Mínimo Viável (MVP) para uma startup de tecnologia que precisa validar uma nova ideia de negócio com agilidade.

---

## Objetivo

Fornecer ao time de front-end um serviço estável e previsível para operações de cadastro, consulta, atualização e remoção de usuários. A API opera integralmente em JSON, aplica validação de entrada em todas as rotas de escrita e devolve códigos de status HTTP semanticamente corretos, garantindo que qualquer equipe consiga consumi-la sem ambiguidade.

---

## Tecnologias utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| Node.js | 24.x | Ambiente de execução JavaScript no servidor |
| Express | 5.x | Microframework responsável pelo roteamento e pelo pipeline de middlewares |
| CORS | 2.x | Liberação de requisições de origens distintas |
| Dotenv | 17.x | Carregamento de variáveis de ambiente |
| Nodemon | 3.x | Reinício automático do servidor em desenvolvimento |
| Git | — | Controle de versão |

---

## Estrutura do projeto

```
api-connect/
├── src/
│   ├── server.js                      # Ponto de entrada: inicializa o servidor
│   ├── app.js                         # Configuração do Express e middlewares globais
│   ├── routes/
│   │   └── usuarios.routes.js         # Mapeamento das rotas HTTP
│   ├── controllers/
│   │   └── usuarios.controller.js     # Lógica de negócio de cada operação
│   ├── models/
│   │   └── usuarios.model.js          # Persistência simulada em memória
│   └── middlewares/
│       └── validacao.middleware.js    # Validação dos dados de entrada
├── .gitignore
├── package.json
└── README.md
```

A arquitetura segue o princípio de Separação de Responsabilidades (SoC), no fluxo:

```
requisição → rota → middleware de validação → controlador → model → resposta
```

---

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (instalado junto com o Node.js)
- Git

---

## Execução local

**1. Clone o repositório**

```bash
git clone https://github.com/jessicagois/api-connect-jessica-gois.git
```

**2. Acesse a pasta do projeto**

```bash
cd api-connect-jessica-gois
```

**3. Instale as dependências**

```bash
npm install
```

**4. Inicie o servidor**

Modo de desenvolvimento, com reinício automático:

```bash
npm run dev
```

Modo de produção:

```bash
npm start
```

**5. Verifique**

O terminal exibirá:

```
=================================
 API Connect
 Servidor rodando em http://localhost:3000
=================================
```

Acesse `http://localhost:3000` no navegador para confirmar que a API está online.

> A porta padrão é a **3000**. Para alterá-la, crie um arquivo `.env` na raiz do projeto com o conteúdo `PORT=4000`.

---

## Padrão de respostas

Todas as respostas seguem um envelope determinístico. As chaves `data` e `error` nunca coexistem:

**Sucesso**

```json
{
  "data": { }
}
```

**Erro**

```json
{
  "error": {
    "codigo": 400,
    "mensagem": "Descrição do problema.",
    "detalhes": ["Lista opcional de restrições violadas."]
  }
}
```

---

## Endpoints

Base URL: `http://localhost:3000`

| Método | Rota | Descrição | Status de sucesso |
|---|---|---|---|
| `GET` | `/` | Verifica o status da API | 200 |
| `GET` | `/usuarios` | Lista todos os usuários | 200 |
| `GET` | `/usuarios/:id` | Busca um usuário por ID | 200 |
| `POST` | `/usuarios` | Cadastra um novo usuário | 201 |
| `PUT` | `/usuarios/:id` | Atualiza um usuário existente | 200 |
| `DELETE` | `/usuarios/:id` | Remove um usuário | 200 |

---

## Exemplos de uso

### Listar todos os usuários

```http
GET /usuarios
```

**Resposta — 200 OK**

```json
{
  "data": [
    { "id": 1, "nome": "Pedro Gois", "email": "pedro.gois@email.com" },
    { "id": 2, "nome": "Thiago Henrique", "email": "thiago.henrique@email.com" }
  ],
  "total": 2
}
```

---

### Buscar um usuário por ID

```http
GET /usuarios/1
```

**Resposta — 200 OK**

```json
{
  "data": { "id": 1, "nome": "Pedro Gois", "email": "pedro.gois@email.com" }
}
```

**Resposta — 404 Not Found**

```json
{
  "error": {
    "codigo": 404,
    "mensagem": "Usuário com id 999 não encontrado."
  }
}
```

---

### Cadastrar um usuário

```http
POST /usuarios
Content-Type: application/json
```

```json
{
  "nome": "Alessandra Gois",
  "email": "alessandra@email.com"
}
```

**Resposta — 201 Created**

```json
{
  "data": {
    "id": 3,
    "nome": "Alessandra Gois",
    "email": "alessandra@email.com",
    "criadoEm": "2026-08-23T18:37:34.292Z"
  },
  "mensagem": "Usuário cadastrado com sucesso."
}
```

**Resposta — 400 Bad Request** (campos obrigatórios ausentes)

```json
{
  "error": {
    "codigo": 400,
    "mensagem": "Falha na validação dos dados enviados.",
    "detalhes": [
      "O campo 'nome' é obrigatório.",
      "O campo 'email' é obrigatório."
    ]
  }
}
```

**Resposta — 409 Conflict** (e-mail já cadastrado)

```json
{
  "error": {
    "codigo": 409,
    "mensagem": "Conflito ao cadastrar usuário.",
    "detalhes": ["O e-mail informado já está cadastrado."]
  }
}
```

---

### Atualizar um usuário

```http
PUT /usuarios/3
Content-Type: application/json
```

```json
{
  "nome": "Alessandra Gois Silva",
  "email": "alessandra.silva@email.com"
}
```

**Resposta — 200 OK**

```json
{
  "data": {
    "id": 3,
    "nome": "Alessandra Gois Silva",
    "email": "alessandra.silva@email.com",
    "criadoEm": "2026-08-23T18:37:34.292Z",
    "atualizadoEm": "2026-08-23T19:02:11.104Z"
  },
  "mensagem": "Usuário atualizado com sucesso."
}
```

---

### Remover um usuário

```http
DELETE /usuarios/3
```

**Resposta — 200 OK**

```json
{
  "data": {
    "id": 3,
    "nome": "Alessandra Gois Silva",
    "email": "alessandra.silva@email.com"
  },
  "mensagem": "Usuário removido com sucesso."
}
```

---

## Regras de validação

Aplicadas nas rotas `POST /usuarios` e `PUT /usuarios/:id`:

| Campo | Regra |
|---|---|
| `nome` | Obrigatório, mínimo de 3 caracteres |
| `email` | Obrigatório, formato válido (`texto@dominio.com`), não pode estar em uso |
| `:id` | Deve ser um número inteiro positivo |

Os dados aprovados passam por normalização antes da persistência: espaços nas extremidades são removidos e o e-mail é convertido para minúsculas.

---

## Códigos de status utilizados

| Código | Significado | Quando ocorre |
|---|---|---|
| `200 OK` | Requisição bem-sucedida | Listagem, busca, atualização e remoção |
| `201 Created` | Recurso criado | Cadastro concluído |
| `400 Bad Request` | Dados malformados | Campos obrigatórios ausentes ou em formato inválido |
| `404 Not Found` | Recurso inexistente | ID não encontrado ou rota inexistente |
| `409 Conflict` | Conflito de estado | E-mail já cadastrado na base |
| `500 Internal Server Error` | Falha no servidor | Exceção não tratada |

---

## Persistência

Por se tratar de um MVP voltado à validação de hipótese de negócio, a persistência é simulada por meio de um **array em memória**, isolado no arquivo `src/models/usuarios.model.js`.

Os dados são reiniciados a cada reinicialização do servidor. A substituição por um banco de dados real (PostgreSQL, MongoDB ou equivalente) exigirá alteração apenas nesse arquivo, sem impacto nas camadas de rota e controle.

---

## Testes

Os endpoints foram validados manualmente com a extensão **Thunder Client** do Visual Studio Code, cobrindo tanto cenários de sucesso quanto de falha intencional: criação válida (201), criação sem campos obrigatórios (400), listagem geral (200), busca por ID inexistente (404) e cadastro com e-mail duplicado (409).

---

## Autora

**Jessica Gois** — Curso de Análise e Desenvolvimento de Sistemas

Projeto acadêmico desenvolvido como avaliação prática de construção de APIs REST.
