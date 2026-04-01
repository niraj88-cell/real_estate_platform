# Real Estate Buyer Portal 🏠

A full-stack real estate platform built with modern web technologies. Users can register, log in, browse properties, and save their favorite listings.

## ✨ Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Property Browsing**: View all available real estate listings
- **Favorites Management**: Save and manage favorite properties
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **User Privacy**: Each user sees only their own saved properties
- **Real-time Updates**: Instant feedback for favorite additions/removals

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Fast build tool
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Infrastructure
- **Docker & Docker Compose** - Containerization
- **PostgreSQL 15** - Database

## 📋 Prerequisites

- **Docker** and **Docker Compose** (recommended)
- OR Node.js 18+ and PostgreSQL 15+

## 🚀 Quick Start with Docker (Recommended)

### Step 1: Clone the repository
```bash
git clone https://github.com/yourusername/taskrealestate.git
cd taskrealestate
```

### Step 2: Start the application
```bash
docker-compose up --build
```

### Step 3: Access the application

After services are running (you'll see all containers healthy):

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Database**: localhost:5433

### Step 4: Test the application

1. Go to http://localhost:5173
2. Click "Register" to create a new account
3. Sign up with your email and password
4. Log in with your credentials
5. Browse properties and click hearts to save favorites
6. View your favorites in the sidebar

## 🏃 Manual Setup (Without Docker)

### Backend Setup

```bash
cd backend
npm install

# Set up your .env file
cat > .env << EOF
DATABASE_URL=postgresql://postgres:password@localhost:5432/realestate_db
JWT_SECRET=your_secret_key_change_in_production
PORT=5000
NODE_ENV=development
EOF

# Create database and run migrations
npx prisma migrate dev

# Seed sample data
npx ts-node src/seed.ts

# Start backend
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The application will be available at http://localhost:5173

## 📁 Project Structure

```
taskrealestate/
├── backend/                 # Express API server
│   ├── src/
│   │   ├── index.ts        # Entry point
│   │   ├── server.ts       # Express setup
│   │   ├── seed.ts         # Database seeding
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth middleware
│   │   └── lib/            # Utilities
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── migrations/     # Database migrations
│   ├── Dockerfile
│   └── package.json
│
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── docker-compose.yml      # Multi-container setup
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (requires token)

### Properties
- `GET /api/properties` - Get all properties
- `GET /api/properties/:id` - Get single property

### Favorites
- `GET /api/favorites` - Get user's favorites
- `POST /api/favorites/:propertyId` - Add to favorites
- `DELETE /api/favorites/:propertyId` - Remove from favorites

## 🔐 Environment Variables

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/realestate_db
JWT_SECRET=your_super_secret_key_change_in_production
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

For Docker, update `docker-compose.yml` environment variables.

## 📊 Database Schema

The application uses Prisma with the following models:

- **User**: Stores user credentials and profile
- **Property**: Real estate listings
- **Favorite**: User-property relationship for saved properties

## 🧪 Testing the Application

1. **Register a new user**
   - Navigate to signup page
   - Enter email and password
   - Click "Register"

2. **Browse properties**
   - After login, see all available properties
   - Each property shows details and image

3. **Save favorites**
   - Click heart icon to save property
   - Saved properties appear in sidebar
   - Click again to remove from favorites

4. **Check persistence**
   - Refresh page - favorites remain saved
   - Log out and log back in - favorites preserved
   - Data is secure in PostgreSQL database

## 🐛 Troubleshooting

### Docker Issues
```bash
# Stop and remove containers
docker-compose down -v

# Rebuild from scratch
docker-compose up --build

# View logs
docker-compose logs -f [service_name]
```

### Database Issues
```bash
# Reset database
docker-compose down -v  # Removes all data
docker-compose up --build
```

### Port Already in Use
If ports 5000, 5173, or 5433 are in use:
- Edit `docker-compose.yml` to change port mappings
- OR stop services using those ports

### Frontend Can't Connect to API
- Check backend is running: `curl http://localhost:5000`
- Verify API URL in frontend `.env` matches backend port
- Check CORS configuration in backend

## 📝 Development

### Add New Property
Edit `backend/src/seed.ts` and run:
```bash
npx ts-node src/seed.ts
```

### Database Migration
After changing `schema.prisma`:
```bash
npx prisma migrate dev --name description_of_change
```

### View Database GUI
```bash
npx prisma studio
```

## 🚀 Deployment

### Deploy to Production

1. **Build Docker images**
   ```bash
   docker build -t yourusername/realestate-backend:latest ./backend
   docker build -t yourusername/realestate-frontend:latest ./frontend
   ```

2. **Push to registry**
   ```bash
   docker push yourusername/realestate-backend:latest
   docker push yourusername/realestate-frontend:latest
   ```

3. **Prepare production docker-compose.yml** and use environment variables for sensitive data

4. **Deploy with your preferred hosting** (AWS, DigitalOcean, Heroku, etc.)

## 📄 License

This project is provided as-is for educational and assessment purposes.

## 👤 Author

Created as a Real Estate Portal Assessment

## 🤝 Contributing

This assessment project is not accepting contributions.

---

**Made with ❤️ using modern web technologies**
