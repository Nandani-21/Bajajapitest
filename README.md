# DeskFlow - Support Ticket Triage Board

A production-grade MERN application for managing and triaging support tickets with real-time SLA tracking, drag-and-drop board interface, and advanced filtering capabilities.

**Candidate:** Nandani Rathore  
**Email:** nandanirathore230723@acropolis.in  
**Roll Number:** 0827CI231087

## 🎯 Features

- ✅ **Ticket Management** - Create, read, update, and delete support tickets
- ✅ **4-Column Board** - Kanban-style board with Open, In Progress, Resolved, and Closed columns
- ✅ **SLA Tracking** - Automatic SLA calculation based on priority levels
- ✅ **Smart Transitions** - Enforce valid status transitions with one-step backward moves
- ✅ **Advanced Filters** - Filter by status, priority, and SLA breach status
- ✅ **Real-time Stats** - Dashboard statistics with ticket count and breach metrics
- ✅ **Responsive Design** - Works seamlessly on desktop and mobile devices
- ✅ **Modern UI** - Premium glassmorphism design with smooth animations
- ✅ **Drag & Drop** - Drag tickets between columns (when implemented)
- ✅ **Form Validation** - Client and server-side validation with helpful error messages

## 🏗️ Architecture

### Project Structure

```
DeskFlow/
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── validators/      # Zod validation schemas
│   │   ├── utils/           # Utility functions (SLA logic)
│   │   └── index.ts         # Server entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   ├── store/           # Zustand state management
│   │   ├── types/           # TypeScript interfaces
│   │   ├── utils/           # Helper functions
│   │   ├── animations/      # Animation utilities
│   │   ├── App.tsx          # Root component
│   │   └── main.tsx         # Entry point
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

```bash
cd backend

# Create .env file with MongoDB URI
echo "MONGODB_URI=your_mongodb_uri" > .env
echo "PORT=5000" >> .env

# Install dependencies
npm install

# Build TypeScript
npm run build

# Start development server
npm run dev

# Or start production server
npm start
```

**Backend runs on:** `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Or build for production
npm run build
```

**Frontend runs on:** `http://localhost:5173`

## 🔌 API Endpoints

### Create Ticket
```http
POST /tickets
Content-Type: application/json

{
  "subject": "Login not working",
  "description": "Users are unable to log in with their email",
  "customerEmail": "user@example.com",
  "priority": "high"
}
```

### Get All Tickets
```http
GET /tickets?status=open&priority=high&breached=false
```

**Query Parameters:**
- `status`: Filter by status (open, in_progress, resolved, closed)
- `priority`: Filter by priority (low, medium, high, urgent)
- `breached`: Filter by SLA breach status (true/false)

### Get Single Ticket
```http
GET /tickets/{id}
```

### Update Ticket
```http
PATCH /tickets/{id}
Content-Type: application/json

{
  "status": "in_progress",
  "priority": "high"
}
```

### Delete Ticket
```http
DELETE /tickets/{id}
```

### Get Statistics
```http
GET /tickets/stats
```

**Response:**
```json
{
  "total": 25,
  "byStatus": {
    "open": 10,
    "in_progress": 8,
    "resolved": 5,
    "closed": 2
  },
  "breached": 3
}
```

## 📋 Ticket Schema

### Fields

| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | Unique identifier |
| `subject` | String | Ticket subject (3-200 chars) |
| `description` | String | Detailed description (min 10 chars) |
| `customerEmail` | String | Valid email address |
| `priority` | Enum | low, medium, high, urgent |
| `status` | Enum | open, in_progress, resolved, closed |
| `createdAt` | Date | Auto-set creation time |
| `resolvedAt` | Date | Set when status becomes "resolved" |

### Virtual Fields

- `ageMinutes`: Time elapsed since creation (in minutes)
- `slaBreached`: Boolean indicating if SLA target exceeded

## ⚙️ SLA Configuration

| Priority | Target | Duration |
|----------|--------|----------|
| Urgent | 1 hour | 60 minutes |
| High | 4 hours | 240 minutes |
| Medium | 24 hours | 1440 minutes |
| Low | 72 hours | 4320 minutes |

**SLA Calculation:**
- Age stops accumulating once a ticket is resolved
- Resolved late tickets remain marked as breached
- SLA breach status updates in real-time

## 🔄 Status Transition Rules

### Valid Transitions

```
open → in_progress
in_progress → resolved
resolved → closed

in_progress → open (backward)
resolved → in_progress (backward)
closed → resolved (backward)
```

### Invalid Transitions (Blocked)

- open → resolved
- open → closed
- in_progress → closed

**Note:** Only one step backward is allowed

## 🎨 Design System

### Colors & Theme

- **Primary:** Blue (#3B82F6)
- **Surface:** Dark with glassmorphism effects
- **Accent:** Red for breached SLAs, Green for resolved

### Animations

- Smooth micro-interactions on hover
- Card slide-in animations
- Stat counter transitions
- Progress bar animations
- Modal spring transitions

### Typography

- **Headers:** Gradient text (Blue to Light Blue)
- **Body:** Gray-300 on dark background
- **Mono:** System font stack for code

## 🛠️ Tech Stack

### Backend
- **Runtime:** Node.js with TypeScript
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Validation:** Zod
- **CORS:** Enabled for frontend

### Frontend
- **Library:** React 18
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion, GSAP
- **State:** Zustand
- **Data Fetching:** TanStack Query
- **UI Icons:** Lucide React
- **Drag & Drop:** dnd-kit

### DevTools
- ESLint & Prettier
- TypeScript with strict mode
- Tailwind CSS
- PostCSS

## 📦 Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deskflow
PORT=5000
NODE_ENV=development
```

### Frontend (.env)

```
VITE_API_URL=http://localhost:5000
```

## 🔒 Validation

### Server-side Validation

- ✅ Email format validation
- ✅ Required field validation
- ✅ Priority enum validation
- ✅ Status enum validation
- ✅ Status transition validation
- ✅ String length constraints
- ✅ Centralized error handling

### Client-side Validation

- ✅ Form field validation
- ✅ Real-time error feedback
- ✅ Email format checking
- ✅ Required field checking

## 📊 API Response Format

### Success Response

```json
{
  "success": true,
  "data": { /* ticket or array of tickets */ }
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

## 🧪 Testing

### Create Sample Tickets

```bash
curl -X POST http://localhost:5000/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Database connection error",
    "description": "The application is unable to connect to the production database",
    "customerEmail": "support@example.com",
    "priority": "urgent"
  }'
```

## 📝 API Documentation

See [Postman Collection](./postman-collection.json) for complete API documentation with examples.

## 🚀 Deployment

### Backend Deployment (Render)

1. Create account on [Render](https://render.com)
2. Connect GitHub repository
3. Create new Web Service
4. Set environment variables:
   - `MONGODB_URI`: Your MongoDB Atlas URI
   - `NODE_ENV`: production
5. Deploy

### Frontend Deployment (Vercel)

1. Create account on [Vercel](https://vercel.com)
2. Connect GitHub repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Set environment variables:
   - `VITE_API_URL`: Your backend URL
6. Deploy

## 📞 Support

For questions or issues, contact:
- **Name:** Nandani Rathore
- **Email:** nandanirathore230723@acropolis.in
- **Roll:** 0827CI231087

## 📄 License

This project is submitted as part of an assessment and is proprietary.

---

**Last Updated:** May 2026  
**Version:** 1.0.0
