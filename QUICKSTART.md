# Quick Start Guide

## Prerequisites Check

- [ ] Java 21 installed (`java -version`)
- [ ] Maven installed (`mvn -version`)
- [ ] Node.js 18+ installed (`node -v`)
- [ ] PostgreSQL installed and running (`psql --version`)

## Step-by-Step Setup

### 1. Database Setup (5 minutes)

```bash
# Start PostgreSQL service
# On macOS:
brew services start postgresql

# On Linux:
sudo systemctl start postgresql

# Create database
psql -U postgres -c "CREATE DATABASE taskmanagement;"
```

### 2. Backend Setup (5 minutes)

```bash
cd backendfullstacktest

# Update database credentials in application.properties if needed
# Default: username=postgres, password=postgres

# Run the application
./mvnw spring-boot:run
# Or: mvnw.cmd spring-boot:run (Windows)

# Backend should start on http://localhost:8081
```

### 3. Frontend Setup (3 minutes)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Frontend should start on http://localhost:3000
```

### 4. Access the Application

1. Open browser: `http://localhost:3000`
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. Start managing tasks!

## Troubleshooting

### Backend won't start
- Check PostgreSQL is running
- Verify database credentials
- Check port 8081 is not in use

### Frontend can't connect to backend
- Verify backend is running on port 8081
- Check browser console for CORS errors
- Verify API_BASE_URL in frontend

### Database connection error
- Ensure PostgreSQL is running
- Check database name is `taskmanagement`
- Verify username/password in application.properties

## Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Explore the code structure
- Customize the application to your needs

