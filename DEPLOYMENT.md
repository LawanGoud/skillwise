# 🚀 Deployment Guide

This guide will help you deploy the Inventory Management System to production.

## 📋 Prerequisites

- GitHub account
- Render account (for backend) or Railway/Heroku
- Netlify/Vercel account (for frontend)

## 🔧 Backend Deployment (Render)

### Step 1: Prepare Backend for Deployment

1. **Update package.json** (already done)
   - Ensure `"start": "node server.js"` is in scripts

2. **Create render.yaml** (optional but recommended)

### Step 2: Deploy to Render

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Create New Web Service on Render**
   - Go to [Render Dashboard](https://dashboard.render.com/)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name**: inventory-backend
     - **Root Directory**: `backend`
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Plan**: Free

3. **Set Environment Variables**
   - Add environment variable:
     - `PORT`: 5000 (or leave empty, Render will set it)
     - `NODE_ENV`: production

4. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy the deployment URL (e.g., `https://inventory-backend.onrender.com`)

### Important Notes for Render:
- **Database Persistence**: SQLite files may not persist on Render's free tier. Consider:
  - Upgrading to a paid plan with persistent disk
  - Using PostgreSQL instead (Render offers free PostgreSQL)
  - Using an external database service

## 🌐 Frontend Deployment (Netlify)

### Step 1: Prepare Frontend

1. **Update API URL**
   - Create `.env.production` in frontend folder:
   ```env
   REACT_APP_API_URL=https://your-backend-url.onrender.com/api
   ```

2. **Build the app locally (optional test)**
   ```bash
   cd frontend
   npm run build
   ```

### Step 2: Deploy to Netlify

#### Option A: Deploy via Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Deploy**
   ```bash
   cd frontend
   netlify deploy --prod
   ```
   - Choose "Create & configure a new site"
   - Build directory: `build`

#### Option B: Deploy via Netlify Dashboard

1. **Build the app**
   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy on Netlify**
   - Go to [Netlify](https://app.netlify.com/)
   - Drag and drop the `build` folder
   - Or connect GitHub repository:
     - Click "New site from Git"
     - Choose your repository
     - Configure:
       - **Base directory**: `frontend`
       - **Build command**: `npm run build`
       - **Publish directory**: `frontend/build`
     - Add environment variable:
       - `REACT_APP_API_URL`: Your backend URL

3. **Configure CORS**
   - Make sure your backend allows requests from your Netlify domain
   - The current CORS setup allows all origins (good for development)
   - For production, update backend CORS:
   ```javascript
   app.use(cors({
     origin: 'https://your-app.netlify.app'
   }));
   ```

## 🔄 Alternative: Deploy Frontend to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd frontend
   vercel --prod
   ```

3. **Or via Vercel Dashboard**
   - Go to [Vercel](https://vercel.com/)
   - Import your GitHub repository
   - Configure:
     - **Framework Preset**: Create React App
     - **Root Directory**: `frontend`
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`
   - Add environment variable:
     - `REACT_APP_API_URL`: Your backend URL

## 🗄️ Database Considerations

### SQLite Limitations in Production

SQLite is great for development but has limitations in cloud environments:
- File-based database may not persist on free tiers
- Not ideal for concurrent writes
- Limited scalability

### Recommended Production Databases

#### Option 1: PostgreSQL (Recommended)

1. **Create PostgreSQL database on Render**
   - Free tier available
   - Automatic backups
   - Better for production

2. **Update backend to use PostgreSQL**
   ```bash
   npm install pg
   ```

3. **Update database.js** to use PostgreSQL instead of SQLite

#### Option 2: MongoDB Atlas

1. **Create free cluster** on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. **Install mongoose**
   ```bash
   npm install mongoose
   ```
3. **Update backend** to use MongoDB

## 📝 Post-Deployment Checklist

### Backend
- [ ] Server is running without errors
- [ ] Database is initialized
- [ ] API endpoints are accessible
- [ ] CORS is properly configured
- [ ] Environment variables are set
- [ ] Health check endpoint works: `/api/health`

### Frontend
- [ ] App loads without errors
- [ ] API connection works
- [ ] All features functional:
  - [ ] Add product
  - [ ] Edit product
  - [ ] Delete product
  - [ ] Search products
  - [ ] Filter by category
  - [ ] Import CSV
  - [ ] Export CSV
  - [ ] View history
- [ ] Responsive design works on mobile
- [ ] No console errors

## 🔒 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` files
   - Use platform-specific environment variable settings

2. **CORS**
   - Restrict to specific origins in production
   ```javascript
   app.use(cors({
     origin: process.env.FRONTEND_URL || 'http://localhost:3000'
   }));
   ```

3. **Input Validation**
   - Already implemented with express-validator
   - Add more validation as needed

4. **Rate Limiting** (Future Enhancement)
   ```bash
   npm install express-rate-limit
   ```

## 🐛 Troubleshooting

### Backend Issues

**Problem**: Server crashes on startup
- Check logs in Render dashboard
- Verify all dependencies are installed
- Check environment variables

**Problem**: Database not persisting
- Upgrade to paid plan with persistent disk
- Or migrate to PostgreSQL

**Problem**: CORS errors
- Update CORS configuration
- Add frontend URL to allowed origins

### Frontend Issues

**Problem**: API calls failing
- Check `REACT_APP_API_URL` is correct
- Verify backend is running
- Check browser console for errors

**Problem**: Build fails
- Clear node_modules and reinstall
- Check for any missing dependencies
- Verify Node version compatibility

## 📊 Monitoring

### Backend Monitoring
- Use Render's built-in logs
- Set up error tracking (e.g., Sentry)
- Monitor API response times

### Frontend Monitoring
- Use Netlify Analytics
- Set up error tracking
- Monitor Core Web Vitals

## 🔄 Continuous Deployment

### Auto-deploy on Git Push

Both Render and Netlify support automatic deployments:

1. **Connect GitHub repository**
2. **Enable auto-deploy**
3. **Push to main branch** → Automatic deployment

### Branch Deployments

- **Main branch** → Production
- **Develop branch** → Staging
- **Feature branches** → Preview deployments

## 📈 Scaling Considerations

As your app grows:

1. **Database**: Migrate to PostgreSQL or MongoDB
2. **File Storage**: Use AWS S3 for images
3. **Caching**: Implement Redis for caching
4. **CDN**: Use Cloudflare for static assets
5. **Load Balancing**: Use multiple server instances

## 🎉 Success!

Your Inventory Management System is now live!

**Backend URL**: `https://your-backend.onrender.com`
**Frontend URL**: `https://your-app.netlify.app`

---

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section
2. Review platform-specific documentation
3. Check GitHub issues
4. Contact support

**Happy Deploying! 🚀**
