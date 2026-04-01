# Real Estate Buyer Portal

A full-stack real estate portal built with React, Express, and PostgreSQL. Users can register, log in, browse properties, and save favorites.

## What This Does

- Users register and log in with email/password
- Browse all available properties
- Add/remove properties from favorites
- Each user only sees their own favorites (enforced by the backend)
- Passwords are hashed, authentication uses JWT tokens

## Tech

Frontend: React 18, TypeScript, Tailwind CSS, Lucide React (icons)
Backend: Node.js with Express
Database: PostgreSQL with Prisma ORM
Auth: JWT tokens, bcryptjs for passwords
Deployment: Docker

## UI Features

- Clean, responsive design with Tailwind CSS
- Professional icons from Lucide React library
- Form validation with visual feedback
- Loading states during API calls
- Real-time favorite updates with heart icons
- Sidebar showing user's saved properties

## Getting Started

### With Docker (easiest)

```bash
docker-compose up --build
```

Then go to:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Without Docker

Backend:
```bash
cd backend
npm install
npx prisma migrate dev
npx ts-node src/seed.ts
npm run dev
```

Frontend:
```bash
cd frontend
npm install
npm run dev
```

## What Happens When You Use It

1. **Sign up** - Enter name, email, password (needs uppercase, lowercase, number, 8+ chars)
2. **Log in** - Enter email and password
3. **See dashboard** - View your name and all available properties
4. **Add favorites** - Click "Add to Favorites" on any property, it appears in the sidebar
5. **Remove favorites** - Click "Remove from Favorites" to take it out
6. **Log out** - Clear your session

## Database Structure

**Users** - stores email, hashed password, name, role
**Properties** - stores title, price, location, bedrooms, bathrooms, etc
**Favorites** - links users to properties (each user only sees their own)
**Agents** - stores real estate agent info

The database comes pre-seeded with 12 sample properties and 3 agents.

## API Endpoints

All endpoints except register/login require a Bearer token in the Authorization header.

Register:
```
POST /api/auth/register
{ name, email, password, confirmPassword }
```

Login:
```
POST /api/auth/login
{ email, password }
```

Get all properties:
```
GET /api/properties
```

Get your favorites:
```
GET /api/favorites
```

Add favorite:
```
POST /api/favorites/:propertyId
```

Remove favorite:
```
DELETE /api/favorites/:propertyId
```

## How Security Works

- Passwords get hashed with bcryptjs before saving to database
- JWT token created on login, stored in browser
- Every request to protected endpoints includes the token
- Backend checks the token and extracts the user ID
- Each user can only access their own data - middleware enforces this

## Testing

Create a new account or use the database directly. The seed includes test properties.

Example curl to register:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{ "name": "Test", "email": "test@example.com", "password": "Password123", "confirmPassword": "Password123" }'
```

## Troubleshooting

**Ports in use?** - Kill the process using that port, or change port numbers in docker-compose.yml

**Database connection fails?** - Make sure Database URL in .env is correct, or check `docker logs realestate_db`

**Build fails?** - Run `docker-compose build --no-cache` to rebuild everything

**Dependencies missing?** - Run `npm install` in the folder (backend or frontend)

## Viewing the Database

```bash
cd backend
npx prisma studio
```

Opens a visual interface to see all the data.

## Project Files

- `/backend/src/routes/` - API endpoints for auth, properties, favorites
- `/backend/src/middleware/auth.ts` - Checks JWT tokens on protected routes
- `/backend/src/lib/db.ts` - Database connection
- `/frontend/src/pages/LoginPage.tsx` - Registration and login form
- `/frontend/src/pages/DashboardPage.tsx` - Shows properties and favorites
- `/backend/prisma/schema.prisma` - Database table definitions

## Notes

- JWT tokens expire after 24 hours, then you need to log in again
- User isolation is enforced - you can't see other users' favorites, even if you know their ID
- Environment variables are in `.env` files (database URL, JWT secret, port numbers)
- The database gets reset when you run `docker-compose down -v` and then `up` again
