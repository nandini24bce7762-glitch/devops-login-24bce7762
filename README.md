# SecureLogin – DevOps Authentication Project

A college-level full-stack authentication application using HTML, CSS, JavaScript, Node.js, Express, and MySQL, with Docker and GitHub Actions.

## Features
- User registration and login
- bcrypt password hashing
- JWT stored in an HttpOnly cookie
- Protected profile endpoint
- Logout
- MySQL persistence
- Login/register rate limiting
- Docker Compose
- GitHub Actions CI pipeline

## Requirements
- Node.js 20+
- Docker Desktop with Docker Compose, or local MySQL 8+
- Git

## Run with Docker (recommended)
1. Copy `.env.example` to `.env`.
2. Edit `.env` and set a strong `JWT_SECRET` (at least 32 characters).
3. Set `DB_PASSWORD` to a password you control. For local Compose, keep it consistent with the Compose defaults or edit `compose.yaml`.
4. Run:
   ```bash
   docker compose up --build
   ```
5. Open http://localhost:3000
6. Health check: http://localhost:3000/api/health

Stop:
```bash
docker compose down
```
Remove database data too (destructive):
```bash
docker compose down -v
```

## Run without Docker
1. Install and start MySQL.
2. Create the database and table:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. Create a MySQL user and grant it access to `securelogin`, or use an existing local development account.
4. Copy `.env.example` to `.env`; set DB credentials and a strong JWT secret. For local MySQL, use `DB_HOST=localhost`.
5. Install and run:
   ```bash
   npm install
   npm test
   npm start
   ```
6. Open http://localhost:3000

## API
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Authenticate and set cookie |
| GET | `/api/auth/me` | Get current authenticated user |
| POST | `/api/auth/logout` | Clear authentication cookie |
| GET | `/api/health` | App/database health |

### Example registration JSON
```json
{
  "name": "Asha Rao",
  "email": "asha@example.com",
  "password": "securepass123"
}
```

## DevOps workflow
1. Developer commits code and pushes to GitHub.
2. GitHub Actions checks out the repository.
3. The workflow installs dependencies.
4. Node's test runner executes validation tests.
5. Docker builds the application image.
6. A successful workflow indicates the code passed the configured CI checks.

This starter pipeline builds the image but does not publish or deploy it. A deployment stage can be added after choosing a hosting provider.

## Security notes
- Never commit `.env` or real credentials.
- Passwords are hashed with bcryptjs; they are not stored in plain text.
- SQL queries use parameterized statements.
- JWT is stored in an HttpOnly, SameSite=Strict cookie.
- Enable `COOKIE_SECURE=true` when served over HTTPS.
- Use a secrets manager and managed database for production.
- This is an educational starter, not a production-audited authentication service. Production deployments should add CSRF protections appropriate to the deployment, HTTPS, account recovery, email verification, monitoring, and stronger operational secret management.

## Resetting the database
`database/schema.sql` is automatically applied only when the MySQL data volume is first initialized. To reinitialize a local demo database, run `docker compose down -v` and then `docker compose up --build`. This deletes all stored users.
Pages: login, dashboard, profile, about.
Contributors: Nandini
