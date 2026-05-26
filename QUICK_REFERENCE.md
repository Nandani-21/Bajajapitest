# DeskFlow - Quick Reference

## 🚀 Getting Started (5 minutes)

### Local Development
```bash
# Terminal 1: Backend
cd backend
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/deskflow
PORT=5000
NODE_ENV=development
EOF
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
cat > .env << EOF
VITE_API_URL=http://localhost:5000
EOF
npm install
npm run dev

# Open http://localhost:5173
```

## 🔧 Essential Commands

### Backend
```bash
npm install          # Install dependencies
npm run dev         # Start development
npm run build       # Build for production
npm start           # Start production server
npm run lint        # Run linter
```

### Frontend
```bash
npm install         # Install dependencies
npm run dev         # Start development
npm run build       # Build for production
npm run preview     # Preview production build
npm run type-check  # TypeScript check
```

## 📝 API Endpoints

### Create Ticket
```bash
curl -X POST http://localhost:5000/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Issue title",
    "description": "Detailed description",
    "customerEmail": "user@example.com",
    "priority": "high"
  }'
```

### Get Tickets
```bash
# All tickets
curl http://localhost:5000/tickets

# Filter by status
curl http://localhost:5000/tickets?status=open

# Filter by priority
curl http://localhost:5000/tickets?priority=urgent

# SLA breached only
curl http://localhost:5000/tickets?breached=true
```

### Update Ticket
```bash
curl -X PATCH http://localhost:5000/tickets/TICKET_ID \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress"}'
```

### Delete Ticket
```bash
curl -X DELETE http://localhost:5000/tickets/TICKET_ID
```

### Get Stats
```bash
curl http://localhost:5000/tickets/stats
```

## 📊 Status Flow

```
open → in_progress → resolved → closed
      ← (backward) ← (backward)
```

## ⏱️ SLA Targets

- **Urgent:** 60 min
- **High:** 240 min (4h)
- **Medium:** 1440 min (24h)
- **Low:** 4320 min (72h)

## 🐳 Docker

```bash
# Start all services
docker-compose up

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Rebuild
docker-compose build
```

## 🚀 Deployment

### Vercel (Frontend)
1. Push to GitHub
2. Import repo in Vercel
3. Set build: `npm run build`
4. Set output: `dist`
5. Add env: `VITE_API_URL=<backend-url>`

### Render (Backend)
1. Push to GitHub
2. Create web service in Render
3. Set build: `npm install && npm run build`
4. Set start: `npm start`
5. Add env: `MONGODB_URI=<uri>`, `NODE_ENV=production`

## 📁 Project Structure

```
backend/
├── src/
│   ├── models/       # Mongoose schemas
│   ├── controllers/  # API handlers
│   ├── services/     # Business logic
│   ├── validators/   # Zod schemas
│   ├── routes/       # API routes
│   └── index.ts      # Entry point
├── Dockerfile
├── package.json
└── tsconfig.json

frontend/
├── src/
│   ├── components/   # React components
│   ├── pages/        # Page components
│   ├── services/     # API client
│   ├── store/        # State management
│   ├── types/        # Type definitions
│   ├── App.tsx       # Root component
│   └── main.tsx      # Entry point
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── package.json
└── tsconfig.json
```

## 🧪 Testing with Postman

1. Import: `postman-collection.json`
2. Set variable: `base_url = http://localhost:5000`
3. Run example requests
4. Test invalid transitions
5. Test validation errors

## 🔐 Environment Files

### Backend (.env)
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/deskflow
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## 📚 Documentation Files

- `README.md` - Main documentation
- `SETUP.md` - Deployment guide
- `DEPLOYMENT.md` - Architecture details
- `FINAL_SUBMISSION.md` - Submission summary
- `postman-collection.json` - API tests

## ⚡ Performance

- Backend build: ~1s
- Frontend build: ~10s (351KB gzipped)
- Database queries: Indexed
- API response: <100ms

## 🛠️ Troubleshooting

### MongoDB Connection Failed
- Check MongoDB URI
- Verify IP whitelist in MongoDB Atlas
- Check credentials

### Build Fails
```bash
rm -rf node_modules
npm install
npm run build
```

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### CORS Error
- Verify backend is running
- Check VITE_API_URL in .env
- Reload frontend

## 📞 Contact

**Email:** nandanirathore230723@acropolis.in  
**Roll:** 0827CI231087

## ✅ Checklist Before Submission

- [ ] Both apps build without errors
- [ ] Backend starts successfully
- [ ] Frontend starts successfully
- [ ] Can create tickets in UI
- [ ] Filters work correctly
- [ ] Status transitions validate
- [ ] SLA calculations display
- [ ] Responsive on mobile
- [ ] Documentation complete
- [ ] Postman collection works
- [ ] Docker configuration works
- [ ] No console errors

---

**Version:** 1.0.0  
**Last Updated:** May 2026
