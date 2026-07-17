# First Backend App

A Node.js backend for user authentication and watchlist management. Built with Express, Prisma, PostgreSQL, JWT authentication, and schema validation via Zod.

## Key Features

- User registration and login with JWT authentication
- Secure password hashing with bcryptjs
- Watchlist item creation, update, and deletion
- PostgreSQL database access through Prisma and the Prisma Client
- Basic security middleware and standardized JSON API responses

## Tech Stack

- Node.js
- Express 5
- Prisma 7
- PostgreSQL
- JSON Web Tokens (JWT)
- bcryptjs
- Zod validation
- Helmet, CORS, express-rate-limit
- PM2 for production process management

## Requirements

- Node.js 18+ (recommended)
- PostgreSQL database
- npm 10+ or yarn

> Note: This is a Node.js project. Dependency installation is handled via `package.json`. The `requirement.txt` file in this repository is a companion list of the packages used.

## Environment Variables

Create a `.env` file at the project root with the following values:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=6d
PORT=5000
NODE_ENV=development
```

## Installation

```bash
cd first-backend-app
npm install
```

## Database Setup

Generate Prisma client and apply migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

If you are deploying to production, use:

```bash
npx prisma migrate deploy
```

## Running Locally

Start the server in development mode:

```bash
npm run dev
```

Start the server in production mode:

```bash
npm start
```

## API Endpoints

### Auth

- `POST /auth/register`
  - Body: `{ name, email, password }`
- `POST /auth/login`
  - Body: `{ email, password }`
- `POST /auth/logout`

### Watchlist

- `POST /watchlist`
  - Body: `{ movieId, status?, rating?, notes? }`
- `PUT /watchlist/:id`
  - Body: `{ status?, rating?, notes? }`
- `DELETE /watchlist/:id`

## Notes and Production Recommendations

- `src/routes/movie.route.js` is currently a placeholder and does not expose movie CRUD endpoints.
- `src/middleware/auth.middleware.js` currently contains authentication logic, but watchlist routes are not globally protected. Enable `Router.use(authMiddleware)` in `src/routes/watchList.route.js` to protect those routes.
- Ensure `JWT_SECRET` is strong and secret in production.
- Supply environment variables from your hosting provider rather than relying on `.env` in production.
- Use a process manager such as PM2 for production deployment:

```bash
pm install -g pm2
pm run start
```

## Useful Commands

- `npm install`
- `npm run dev`
- `npm start`
- `npx prisma generate`
- `npx prisma migrate dev --name init`
- `npx prisma migrate deploy`

## Project Structure

- `src/server.js` — application entrypoint
- `src/config/db.js` — Prisma and PostgreSQL connection
- `src/controllers/` — route handlers for auth and watchlist
- `src/routes/` — route definitions
- `src/middleware/` — validation and authentication middleware
- `src/validators/` — Zod schema validation
- `prisma/schema.prisma` — database schema definition

## License

ISC
