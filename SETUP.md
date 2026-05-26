# DeskFlow Setup & Deployment Guide

## Table of Contents

1. [Local Development Setup](#local-development-setup)
2. [Backend Deployment (Render)](#backend-deployment-render)
3. [Frontend Deployment (Vercel)](#frontend-deployment-vercel)
4. [MongoDB Atlas Setup](#mongodb-atlas-setup)
5. [Environment Configuration](#environment-configuration)
6. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+
- Git
- MongoDB Atlas account (free tier available)

### Step 1: Clone & Navigate

```bash
git clone <repository-url>
cd Bajajapitest
```

### Step 2: MongoDB Atlas Setup (Skip if using local MongoDB)

See [MongoDB Atlas Setup](#mongodb-atlas-setup) section below

### Step 3: Backend Setup

```bash
cd backend

# Create environment file
cat > .env << EOF
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/deskflow
PORT=5000
NODE_ENV=development
EOF

# Install dependencies
npm install

# Build TypeScript (optional for development)
npm run build

# Start development server
npm run dev
```

Backend will be available at: **http://localhost:5000**

### Step 4: Frontend Setup

In a new terminal:

```bash
cd frontend

# Create environment file  
cat > .env << EOF
VITE_API_URL=http://localhost:5000
EOF

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at: **http://localhost:5173**

### Step 5: Test the Application

1. Open http://localhost:5173 in your browser
2. Click "New Ticket" button
3. Create a test ticket
4. Verify ticket appears in the "Open" column
5. Try dragging or changing ticket status

---

## MongoDB Atlas Setup

### Step 1: Create Account

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new project named "deskflow"

### Step 2: Create Cluster

1. Click "Create a Deployment"
2. Select "Free" tier
3. Choose cloud provider and region (default is fine)
4. Click "Create Deployment"
5. Wait for cluster to be created

### Step 3: Create Database User

1. In left sidebar, go to "Database Access"
2. Click "Add New Database User"
3. Set username: `deskflow`
4. Set password: (use strong password)
5. Click "Add User"

### Step 4: Configure IP Whitelist

1. In left sidebar, go to "Network Access"
2. Click "Add IP Address"
3. For development: Click "Add Current IP Address"
4. For production: Add "0.0.0.0/0" (if deploying to cloud)
5. Click "Confirm"

### Step 5: Get Connection String

1. Back to "Clusters" tab
2. Click "Connect" button
3. Click "Connect your application"
4. Copy the connection string
5. Replace `<username>`, `<password>`, and `<password>` with your credentials
6. Replace `myFirstDatabase` with `deskflow`

Example:
```
mongodb+srv://deskflow:MyPassword123@cluster0.mongodb.net/deskflow
```

---

## Backend Deployment (Render)

### Prerequisites

- GitHub account with repository
- MongoDB URI from Atlas

### Step 1: Push Code to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Create Render Account

1. Go to https://render.com
2. Sign up with GitHub
3. Authorize Render to access your repositories

### Step 3: Create Backend Web Service

1. Click "New" → "Web Service"
2. Select your repository
3. Configure:
   - **Name:** deskflow-api
   - **Environment:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** Free (or Starter for production)

### Step 4: Add Environment Variables

In the "Environment" section, add:

```
MONGODB_URI = <your-mongodb-uri>
NODE_ENV = production
PORT = 5000
```

### Step 5: Deploy

Click "Create Web Service" and wait for deployment to complete.

**Your backend URL will be:** `https://<service-name>.onrender.com`

**Note:** Save this URL for frontend configuration!

---

## Frontend Deployment (Vercel)

### Prerequisites

- GitHub account with repository
- Backend URL from Render

### Step 1: Deploy to Vercel

1. Go to https://vercel.com
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Select "frontend" as root directory (if monorepo)
5. Configure:
   - **Project Name:** deskflow-frontend
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

### Step 2: Add Environment Variables

Before deploying, add environment variables:

```
VITE_API_URL = https://<backend-url>.onrender.com
```

Example:
```
VITE_API_URL = https://deskflow-api.onrender.com
```

### Step 3: Deploy

Click "Deploy" and wait for the build to complete.

**Your frontend URL will be:** `https://deskflow-frontend.vercel.app`

---

## Environment Configuration

### Backend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` or `production` |

### Frontend Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` or `https://api.example.com` |

### Creating .env Files

**Backend (.env):**
```bash
MONGODB_URI=mongodb+srv://deskflow:YourPassword@cluster0.mongodb.net/deskflow
PORT=5000
NODE_ENV=development
```

**Frontend (.env):**
```bash
VITE_API_URL=http://localhost:5000
```

---

## Docker Deployment (Optional)

### Using Docker Compose (Local)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Access services
# Frontend: http://localhost
# Backend: http://localhost:5000
```

### Building Docker Images

```bash
# Backend production image
docker build -f backend/Dockerfile.prod -t deskflow-backend .

# Frontend image
docker build -f frontend/Dockerfile -t deskflow-frontend .

# Run containers
docker run -p 5000:5000 deskflow-backend
docker run -p 80:80 deskflow-frontend
```

---

## Troubleshooting

### Backend Issues

#### MongoDB Connection Failed

```
Error: querySrv ECONNREFUSED
```

**Solutions:**
1. Verify MongoDB URI is correct
2. Check IP whitelist in MongoDB Atlas
3. Ensure database user credentials are correct
4. Test with MongoDB compass

#### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

#### Port Already in Use

```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port
PORT=5001 npm run dev
```

### Frontend Issues

#### API Calls Fail with CORS Error

**Check:**
1. Backend is running
2. VITE_API_URL is correct in .env
3. Backend has CORS enabled (it should)

**Solution:**
```bash
# Restart frontend with new env var
npm run dev
```

#### Build Fails

```bash
# Clear build cache
rm -rf dist node_modules
npm install
npm run build
```

#### Blank Page in Browser

1. Check browser console for JavaScript errors
2. Verify API_URL environment variable is set
3. Try incognito mode (clear cache)

### Deployment Issues

#### Vercel Build Fails

1. Check build logs in Vercel dashboard
2. Ensure root directory is set to "frontend"
3. Verify all dependencies are in package.json
4. Check Node.js version (should support ESM)

#### Render Build Fails

1. Check logs: `render logs`
2. Ensure build command completes successfully
3. Verify environment variables are set
4. Check disk space and memory limits

#### API URL Shows localhost in Production

**Frontend (.env.production):**
```
VITE_API_URL=https://your-backend-url.onrender.com
```

---

## Verification Checklist

- [ ] Backend builds without errors: `npm run build`
- [ ] Frontend builds without errors: `npm run build`
- [ ] MongoDB connection works
- [ ] Create ticket endpoint works
- [ ] Get tickets endpoint works
- [ ] Frontend connects to backend
- [ ] Can create tickets in UI
- [ ] Filters work correctly
- [ ] SLA calculations work
- [ ] Status transitions validate
- [ ] Backend deployed to Render
- [ ] Frontend deployed to Vercel
- [ ] Production URLs work
- [ ] CORS not blocking requests
- [ ] No console errors
- [ ] Responsive on mobile

---

## Performance Optimization

### Frontend
- Minified bundle: ~112KB gzipped
- Code splitting enabled
- Image lazy loading ready
- Service worker ready (PWA)

### Backend
- Connection pooling enabled
- Query optimization
- Index-friendly database design
- Rate limiting ready

---

## Security Notes

- Never commit .env files
- Use strong passwords for MongoDB
- Restrict IP whitelist in production
- Use HTTPS for production URLs
- Keep dependencies updated
- Monitor for vulnerabilities

---

## Support

For issues or questions:

**Email:** nandanirathore230723@acropolis.in  
**Roll Number:** 0827CI231087

---

**Last Updated:** May 2026  
**Version:** 1.0.0
