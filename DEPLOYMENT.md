# DeskFlow - Support Ticket Triage Board

## Project Overview

DeskFlow is a full-stack MERN application built as a technical assessment for managing support tickets with real-time SLA tracking and a modern kanban-style board interface.

**Candidate:** Nandani Rathore  
**Email:** nandanirathore230723@acropolis.in  
**Roll Number:** 0827CI231087

## What's Included

### Backend
- Express.js REST API with TypeScript
- MongoDB with Mongoose schemas
- Zod validation with error handling
- SLA calculation and tracking logic
- Status transition validation
- Full CRUD operations for tickets

### Frontend
- React 18 with Vite
- TanStack Query for data fetching
- Zustand for state management
- Tailwind CSS for styling
- Framer Motion for animations
- dnd-kit for drag-and-drop
- Responsive mobile-first design

### DevOps & Deployment
- Docker & Docker Compose
- Vercel configuration (frontend)
- Render.yaml configuration (backend)
- GitHub Actions ready
- Production-ready build optimization

### Documentation
- Complete README with API docs
- Postman collection with all endpoints
- Validation test cases
- Environment setup guides

## Quick Start

### Development

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev

# Open http://localhost:5173
```

### Docker

```bash
docker-compose up
```

## Key Features

✅ Real-time SLA tracking with age calculations  
✅ Smart status transition rules  
✅ Advanced filtering (status, priority, SLA breach)  
✅ Responsive kanban board  
✅ Form validation (client & server)  
✅ Beautiful dark theme UI  
✅ Toast notifications  
✅ Loading states & skeletons  
✅ Drag-and-drop support  
✅ Mobile responsive  

## File Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── models/Ticket.ts
│   │   ├── controllers/ticketController.ts
│   │   ├── services/ticketService.ts
│   │   ├── validators/ticket.ts
│   │   ├── utils/sla.ts
│   │   ├── routes/tickets.ts
│   │   └── index.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/Dashboard.tsx
│   │   ├── services/api.ts
│   │   ├── store/useStore.ts
│   │   └── types/index.ts
│   ├── Dockerfile
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── docker-compose.yml
├── postman-collection.json
└── README.md
```

## Tech Stack Details

### Backend
- Node.js 20 LTS
- Express 4.18
- MongoDB with Mongoose 8
- Zod 3.22 (validation)
- TypeScript 5.3
- CORS enabled

### Frontend  
- React 18.2
- Vite 5.0 (build)
- TypeScript 5.3
- Tailwind CSS 3.3
- Framer Motion 10.16
- TanStack Query 5.28
- Zustand 4.4

## Environment Setup

### Backend .env
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/deskflow
PORT=5000
NODE_ENV=development
```

### Frontend .env
```
VITE_API_URL=http://localhost:5000
```

## API Endpoints

### Tickets
- `POST /tickets` - Create ticket
- `GET /tickets` - List tickets (with filters)
- `GET /tickets/:id` - Get single ticket
- `PATCH /tickets/:id` - Update ticket
- `DELETE /tickets/:id` - Delete ticket
- `GET /tickets/stats` - Get statistics

## Validation Rules

- Subject: 3-200 characters
- Description: Minimum 10 characters
- Email: Valid email format
- Priority: low | medium | high | urgent
- Status: open | in_progress | resolved | closed

## SLA Targets

| Priority | Target |
|----------|--------|
| Urgent   | 1h     |
| High     | 4h     |
| Medium   | 24h    |
| Low      | 72h    |

## Status Transitions

Valid: open → in_progress → resolved → closed  
Backward: One step back allowed  
Invalid: Direct open→resolved, open→closed, in_progress→closed  

## Deployment

### Frontend (Vercel)
1. Connect GitHub repo
2. Build: `npm run build`
3. Output: `dist`
4. Environment: `VITE_API_URL`

### Backend (Render)
1. Connect GitHub repo
2. Build command: `npm install && npm run build`
3. Start: `npm start`
4. Environment: `MONGODB_URI`, `NODE_ENV`

## Testing

Use included Postman collection to test all endpoints with example requests and validation tests.

## Performance Notes

- Frontend: ~112KB gzipped (optimized Vite build)
- Real-time SLA calculations
- Optimistic UI updates with React Query
- Debounced filters
- Lazy loading support ready

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Next Steps

1. Configure MongoDB Atlas
2. Deploy backend to Render/Railway
3. Deploy frontend to Vercel
4. Update API URLs in environment variables
5. Test with Postman collection
6. Monitor with provided dashboards

---

Built with ❤️ as a technical assessment  
Version 1.0.0 - May 2026
