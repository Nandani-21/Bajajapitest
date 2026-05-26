# 🚀 DeskFlow Production Deployment Guide

## ✅ Pre-Deployment Verification

Both applications build successfully for production:
- ✅ Backend: TypeScript compilation successful
- ✅ Frontend: Vite bundle (112.48 KB gzipped)
- ✅ All dependencies installed
- ✅ Environment files configured

---

## 📋 STEP 1: MongoDB Atlas Setup

### Create MongoDB Atlas Cluster

1. **Go to MongoDB Atlas:** https://www.mongodb.com/cloud/atlas
2. **Create Account** (if needed)
3. **Create New Project:**
   - Project name: `DeskFlow`
   - Organization: Create new if needed
4. **Create Database:**
   - Cloud Provider: AWS
   - Region: us-east-1 (or closest to you)
   - Tier: M0 (Free tier)
   - Cluster name: `deskflow-cluster`
5. **Wait for cluster to deploy** (5-10 minutes)
6. **Create Database User:**
   - Username: `deskflow_admin`
   - Password: Generate strong password (save it!)
   - Built-in Role: `Atlas admin`
7. **Configure Network Access:**
   - Click "Network Access"
   - Add IP Address: `0.0.0.0/0` (allows any IP - for production use specific IPs)
   - Allow Access
8. **Get Connection String:**
   - Click "Connect"
   - Choose "Drivers"
   - Copy connection string:
   ```
   mongodb+srv://deskflow_admin:YOUR_PASSWORD@deskflow-cluster.mongodb.net/deskflow?retryWrites=true&w=majority
   ```
   - **Replace YOUR_PASSWORD with actual password**

### Save Connection String
```
MONGODB_URI=mongodb+srv://deskflow_admin:YOUR_PASSWORD@deskflow-cluster.mongodb.net/deskflow?retryWrites=true&w=majority
```

---

## 🔧 STEP 2: Backend Deployment (Render)

### Setup Render Account

1. **Go to Render:** https://render.com
2. **Sign up** (use GitHub for easy integration)
3. **Connect GitHub** (authorize Render to access your repos)

### Deploy Backend to Render

1. **Create New Web Service:**
   - Go to Dashboard
   - Click "New +"
   - Select "Web Service"
   - Connect to GitHub repository

2. **Configure Web Service:**
   - **Name:** `deskflow-backend`
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** Free (startup for testing, upgrade for production)

3. **Add Environment Variables:**
   - Click "Environment"
   - Add variables:
     ```
     NODE_ENV=production
     PORT=5000
     MONGODB_URI=mongodb+srv://deskflow_admin:YOUR_PASSWORD@deskflow-cluster.mongodb.net/deskflow?retryWrites=true&w=majority
     CORS_ORIGIN=https://deskflow.vercel.app
     LOG_LEVEL=info
     ```

4. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (2-5 minutes)
   - Check deployment logs

5. **Get Backend URL:**
   - Example: `https://deskflow-backend.onrender.com`
   - Test health endpoint: `https://deskflow-backend.onrender.com/health`
   - Should return: `{"status":"ok","timestamp":"2026-05-26T..."}`

### Verify Backend Deployment

```bash
# Test health endpoint
curl https://deskflow-backend.onrender.com/health

# Test POST /tickets
curl -X POST https://deskflow-backend.onrender.com/tickets \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Test Ticket",
    "description": "This is a test ticket",
    "customerEmail": "test@example.com",
    "priority": "high"
  }'

# Test GET /tickets
curl https://deskflow-backend.onrender.com/tickets

# Test GET /tickets/stats
curl https://deskflow-backend.onrender.com/tickets/stats
```

---

## 🎨 STEP 3: Frontend Deployment (Vercel)

### Setup Vercel Account

1. **Go to Vercel:** https://vercel.com
2. **Sign up** (use GitHub for easy integration)
3. **Import Project:**
   - Click "Add New..."
   - Select "Project"
   - Import from Git
   - Select your repository

### Deploy Frontend to Vercel

1. **Project Settings:**
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

2. **Add Environment Variable:**
   - Go to Settings → Environment Variables
   - Add:
     ```
     VITE_API_URL=https://deskflow-backend.onrender.com
     ```

3. **Deploy:**
   - Click "Deploy"
   - Wait for deployment (1-3 minutes)
   - Check deployment logs

4. **Get Frontend URL:**
   - Example: `https://deskflow.vercel.app`
   - Test by visiting the URL

### Verify Frontend Deployment

1. **Open Frontend:** https://deskflow.vercel.app
2. **Check Console:** No errors should appear
3. **Test Create Ticket:**
   - Click "New Ticket"
   - Fill form
   - Submit
   - Should create ticket in database
4. **Test Filters:**
   - Use status filter
   - Use priority filter
   - Test "SLA Breached" toggle
5. **Test Drag & Drop:**
   - Drag ticket to different column
   - Verify status updates
6. **Check Stats:**
   - Stats bar should show correct counts

---

## ✅ STEP 4: Post-Deployment Verification

### Frontend Tests

- [ ] Page loads without errors
- [ ] Logo displays correctly
- [ ] Dashboard shows empty or existing tickets
- [ ] Create Ticket modal opens
- [ ] Form validation works
- [ ] Can create ticket
- [ ] Can see ticket on board
- [ ] Filters work (status, priority, SLA)
- [ ] Can drag ticket between columns
- [ ] Status updates on drag
- [ ] Stats update correctly
- [ ] Mobile responsive
- [ ] No console errors

### Backend Tests

- [ ] Health endpoint: GET /health → 200 OK
- [ ] Create ticket: POST /tickets → 201 Created
- [ ] Get tickets: GET /tickets → 200 OK with array
- [ ] Get single ticket: GET /tickets/:id → 200 OK
- [ ] Update ticket: PATCH /tickets/:id → 200 OK
- [ ] Delete ticket: DELETE /tickets/:id → 200 OK
- [ ] Get stats: GET /tickets/stats → 200 OK
- [ ] Invalid status returns 400 Bad Request
- [ ] Invalid transitions return validation error
- [ ] Missing fields return 400 Bad Request

### Integration Tests

- [ ] Frontend connects to backend
- [ ] Creating ticket shows in stats
- [ ] Updating status reflects immediately
- [ ] Filters work with backend data
- [ ] SLA calculations display correctly
- [ ] No CORS errors
- [ ] API calls complete under 3 seconds

---

## 🐛 Troubleshooting

### Frontend not loading API

**Problem:** Frontend loads but API calls fail
**Solution:**
1. Check VITE_API_URL environment variable
2. Verify backend URL in Vercel settings
3. Check browser console for CORS errors
4. Ensure backend CORS_ORIGIN includes frontend URL

### Backend not connecting to MongoDB

**Problem:** Server crashes with MongoDB connection error
**Solution:**
1. Check MONGODB_URI in Render environment variables
2. Verify password doesn't have special characters (URL encode if needed)
3. Check MongoDB Atlas IP whitelist (should be 0.0.0.0/0)
4. Test connection string locally first
5. Check MongoDB Atlas cluster status

### Deployment stuck

**Problem:** Deployment showing "Building..." for too long
**Solution:**
1. Check build logs for errors
2. Ensure npm dependencies are not too large
3. Reduce build time (remove unused dependencies)
4. Contact provider support

### CORS errors

**Problem:** Frontend gets CORS error when calling API
**Solution:**
1. Update CORS_ORIGIN in backend environment variables
2. Ensure it matches exact frontend URL
3. No trailing slashes
4. Check backend has CORS middleware enabled
5. Restart backend after updating environment

---

## 📊 Performance Notes

- **Frontend Bundle:** 112.48 KB gzipped (excellent)
- **Build Time:** ~12 seconds (acceptable)
- **API Response:** <100ms (good)
- **Database:** MongoDB Atlas free tier suitable for development/testing

---

## 🔒 Security Notes

### Production Checklist

- [ ] MONGODB_URI uses strong password
- [ ] Environment variables not in code
- [ ] CORS_ORIGIN is specific (not *)
- [ ] API validates all inputs
- [ ] No console.log of sensitive data
- [ ] HTTPS enabled (automatic on Vercel/Render)
- [ ] MongoDB Atlas IP whitelist reviewed

### Before Going Live

1. Use specific IPs in MongoDB Atlas IP whitelist (not 0.0.0.0/0)
2. Enable Database Encryption at Rest (MongoDB Atlas)
3. Use MongoDB database user (not admin user)
4. Set NODE_ENV=production on backend
5. Enable rate limiting (future)
6. Enable request validation
7. Monitor API usage

---

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] Both apps build successfully
- [ ] Environment files created
- [ ] All dependencies installed
- [ ] No console errors locally
- [ ] TypeScript strict mode passing

### MongoDB Atlas
- [ ] Cluster created
- [ ] Database user created
- [ ] Network access configured
- [ ] Connection string obtained

### Backend (Render)
- [ ] Repository connected
- [ ] Environment variables added
- [ ] Build command correct
- [ ] Start command correct
- [ ] Deployment successful
- [ ] Health endpoint working

### Frontend (Vercel)
- [ ] Repository connected
- [ ] Environment variables added
- [ ] Build command correct
- [ ] Output directory correct
- [ ] Deployment successful
- [ ] Page loads without errors

### Integration Testing
- [ ] Frontend loads
- [ ] API calls succeed
- [ ] Create ticket works
- [ ] View tickets works
- [ ] Update ticket works
- [ ] Delete ticket works
- [ ] Filters work
- [ ] Stats update
- [ ] No errors in console

### Production
- [ ] Monitor for errors
- [ ] Check database size
- [ ] Monitor API usage
- [ ] Set up alerts
- [ ] Plan backup strategy

---

## 🎉 Deployment Complete!

Once all steps are complete, you'll have:

✅ **Frontend URL:** https://deskflow.vercel.app (or your custom domain)  
✅ **Backend URL:** https://deskflow-backend.onrender.com (or your custom domain)  
✅ **API Base:** https://deskflow-backend.onrender.com  
✅ **Health Check:** https://deskflow-backend.onrender.com/health  
✅ **Database:** MongoDB Atlas (production-grade)  

---

## 📞 Support

For issues:
1. Check troubleshooting section above
2. Review deployment logs in Render/Vercel dashboard
3. Check MongoDB Atlas status page
4. Review browser console (frontend issues)
5. Check API response (use Postman or curl)

---

**Deployment Version:** 1.0.0  
**Last Updated:** May 26, 2026
