# Manga API

API REST para cadastro e consulta de mangás com Node.js, Express e MongoDB Atlas.

## Tecnologias

- Node.js
- Express
- Mongoose
- MongoDB Atlas
- Docker

## Estrutura do projeto

```text
.
├── server.js
├── src
│   ├── app.js
│   ├── config
│   │   └── dbConnect.js
│   ├── controllers
│   │   └── mangaController.js
│   ├── models
│   │   └── Manga.js
│   └── routes
│       ├── index.js
│       └── mangasRoutes.js
├── .env
├── package.json
└── README.md
```

## Como rodar localmente

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variaveis de ambiente

Crie ou ajuste o arquivo `.env`:

```env
DB_CONNECTION_STRING=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/mangas?appName=Cluster0
PORT=3000
```

### 3. Executar a API

Modo desenvolvimento:

```bash
npm run dev
```

Modo normal:

```bash
npm start
```

Observacao:
- Se a porta definida em `PORT` estiver ocupada, o servidor tenta automaticamente a proxima porta disponivel.

## Scripts

- `npm start`: inicia a API com Node.
- `npm run dev`: inicia com `node --watch` para reinicio automatico em alteracoes.

## Endpoints

Base URL local:

```text
http://localhost:3000
```

### Health/Home

- `GET /`

Resposta:

```text
API de Mangás
```

### Listar mangas

- `GET /mangas`

Resposta `200`:

```json
[
	{
		"_id": "67f1b8d2a8b4f2d34f9f0123",
		"title": "Berserk",
		"author": "Kentaro Miura",
		"genres": "Dark Fantasy",
		"year": 1989
	}
]
```

### Buscar manga por ID

- `GET /mangas/:id`

Exemplo:

```text
GET /mangas/67f1b8d2a8b4f2d34f9f0123
```

### Cadastrar manga

- `POST /mangas`

Body:

```json
{
	"title": "Vagabond",
	"author": "Takehiko Inoue",
	"genres": "Seinen",
	"year": 1998
}
```

Resposta `201`:

```json
{
	"message": "Mangá adicionado com sucesso",
	"manga": {
		"_id": "67f1b8d2a8b4f2d34f9f0456",
		"title": "Vagabond",
		"author": "Takehiko Inoue",
		"genres": "Seinen",
		"year": 1998
	}
}
```

### Atualizar manga

- `PUT /mangas/:id`

Body:

```json
{
	"title": "Vagabond (Updated)",
	"author": "Takehiko Inoue",
	"genres": "Seinen",
	"year": 1998
}
```

### Deletar manga

- `DELETE /mangas/:id`

Resposta `200`:

```json
{
	"message": "Mangá deletado com sucesso"
}
```

## Modelo de dados

Colecao: `mangas`

Campos:
- `title`: string, obrigatorio
- `author`: string, obrigatorio
- `genres`: string, obrigatorio
- `year`: number, opcional