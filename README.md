# Aplicação de Chat com Socket.IO

Esta é uma aplicação de chat em tempo real construída com Node.js, Express, Socket.IO e Prisma. Ela utiliza um banco de dados PostgreSQL para armazenar usuários, salas e mensagens.

## Funcionalidades

-   Chat em tempo real com múltiplas salas
-   API REST para gerenciar usuários e salas
-   Histórico de mensagens persistente
-   Arquitetura escalável utilizando Docker

## Tecnologias Utilizadas

-   **Backend:** Node.js, Express, Socket.IO
-   **Banco de Dados:** PostgreSQL
-   **ORM:** Prisma
-   **Containerização:** Docker

## Começando

### Pré-requisitos

-   Node.js (v18 ou superior)
-   Docker
-   Docker Compose

### Instalação

1.  Clone o repositório:

    ```bash
    git clone https://github.com/JfeelS7/socketio.git
    ```

2.  Instale as dependências:

    ```bash
    npm install
    ```

3.  Inicie o banco de dados utilizando o Docker Compose:

    ```bash
    docker-compose up -d
    ```

4.  Execute as migrações do banco de dados:

    ```bash
    npx prisma migrate dev
    ```

5.  Inicie a aplicação:

    ```bash
    npm run dev
    ```

A aplicação estará disponível em `http://localhost:4000`.

## Endpoints da API

-   `POST /api/users`: Cria um novo usuário.
    -   **Corpo:** `{ "username": "seu-usuario" }`
-   `GET /api/rooms`: Obtém a lista de todas as salas.
-   `GET /api/rooms/:name/messages`: Obtém as últimas 200 mensagens de uma sala.

## Eventos do Socket.IO

-   `joinRoom`: Entra em uma sala.
    -   **Payload:** `{ "roomName": "nome-da-sala", "username": "seu-usuario" }`
-   `sendMessage`: Envia uma mensagem para uma sala.
    -   **Payload:** `{ "roomName": "nome-da-sala", "username": "seu-usuario", "text": "sua-mensagem" }`
-   `roomMessages`: Recebe as últimas 50 mensagens de uma sala.
-   `newMessage`: Recebe uma nova mensagem.
-   `userJoined`: Um novo usuário entrou na sala.

## Estrutura do Projeto

```
.
├── prisma/
│   └── schema.prisma
├── src/
│   ├── lib/
│   │   └── prismaClient.ts
│   ├── routes/
│   │   └── api.ts
│   ├── view/
│   │   └── index.html
│   ├── server.ts
│   └── socket.ts
├── docker-compose.yml
├── package.json
└── tsconfig.json
```

