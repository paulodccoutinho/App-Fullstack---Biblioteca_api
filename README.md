# Biblioteca de Livros — API (Backend)

API REST em **Node.js + Express + Mongoose** com CRUD de livros. Consumida pelo app React Native (Expo) do repositório `biblioteca-app`.

## Requisitos
- Node.js 18+
- MongoDB local **ou** uma conta gratuita no [MongoDB Atlas](https://www.mongodb.com/atlas)

## Como rodar
```bash
npm install
cp .env.example .env     # no Windows: copy .env.example .env
npm run dev              # ou: npm start
```
A API sobe em `http://localhost:3000`.

### Variáveis de ambiente (`.env`)
| Variável | Descrição | Exemplo |
|---|---|---|
| `PORT` | Porta da API | `3000` |
| `MONGODB_URI` | String de conexão do MongoDB | `mongodb://127.0.0.1:27017/biblioteca` |

Com Atlas, use a string do tipo `mongodb+srv://usuario:senha@cluster.mongodb.net/biblioteca`.

## Modelo `Book`
| Campo | Tipo | Regras |
|---|---|---|
| `title` | String | obrigatório |
| `author` | String | obrigatório |
| `pages` | Number | obrigatório, ≥ 1 |
| `status` | String | `quero_ler` (padrão), `lendo` ou `lido` |
| `rating` | Number | 0 a 5 (padrão 0) |

## Endpoints
| Método | Rota | Descrição |
|---|---|---|
| POST | `/books` | Cadastra um livro |
| GET | `/books` | Lista livros (filtro opcional: `?status=lido`) |
| GET | `/books/:id` | Busca um livro |
| PUT | `/books/:id` | Atualiza um livro |
| DELETE | `/books/:id` | Exclui um livro |

Exemplo:
```bash
curl -X POST http://localhost:3000/books -H "Content-Type: application/json" \
  -d '{"title":"Dom Casmurro","author":"Machado de Assis","pages":256,"status":"lido","rating":5}'
```
