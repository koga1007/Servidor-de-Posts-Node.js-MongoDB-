# Servidor de Posts (Node.js + MongoDB)

Aplicação web simples em Node.js com Express e EJS, que permite criar postagens (título, resumo e conteúdo) e as salva no MongoDB.

## Tecnologias

- **Node.js** e **Express**
- **EJS** (templates das páginas)
- **MongoDB** (driver oficial `mongodb`)

## Estrutura

```
Back-end/
├── views/
│   ├── menu.ejs      # lista os posts
│   └── post.ejs      # formulário de novo post
├── app.js            # servidor e rotas
├── package.json
├── .env.example
└── README.md
```

## Rotas

| Método | Rota | O que faz |
|---|---|---|
| GET | `/` | Lista os posts |
| GET | `/novo` | Formulário de novo post |
| POST | `/criado` | Salva o post no MongoDB |

## Como executar

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/koga1007/Back-end.git
   cd Back-end
   npm install
   ```

2. Crie um arquivo `.env` na raiz, copiando o `.env.example`, e coloque a sua string de conexão do MongoDB:

   ```
   MONGO_URI=mongodb+srv://<usuario>:<senha>@<seu-cluster>.mongodb.net/
   ```

3. Inicie o servidor e abra `http://localhost:3000`:

   ```bash
   npm start
   ```
