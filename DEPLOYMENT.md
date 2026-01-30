# Deployment Guide - Render + GitHub + MongoDB Atlas

## Step 1: Prepare MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster (free tier available)
3. Create a database user with password
4. Whitelist IP addresses (or allow all)
5. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/valentine`

## Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/valentine-love-app.git
git push -u origin main
```

## Step 3: Deploy on Render

### Option A: Using render.yaml (Recommended)
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **New +** → **Web Service**
3. Select **Public Git repository** and paste your GitHub repo URL
4. Connect your GitHub account if prompted
5. Fill in:
   - **Name**: `valentine-backend`
   - **Environment**: `Node`
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `cd backend && node server.js`
6. Click **Advanced** and add environment variable:
   - **Key**: `MONGO_URI`
   - **Value**: `mongodb+srv://username:password@cluster.mongodb.net/valentine`
7. Click **Create Web Service**

### Option B: Using Render Dashboard
1. Deploy the backend service as above
2. After deployment, Render will give you a URL like: `https://valentine-backend.onrender.com`
3. Your frontend will automatically use this URL in production

## Step 4: Deploy Frontend (Optional - if you need separate hosting)

If you want to host frontend separately:

### Deploy on Netlify:
1. Go to [Netlify](https://netlify.com)
2. Connect your GitHub repo
3. Set build command: (leave empty or set to a build tool if using one)
4. Set publish directory: `frontend`
5. Deploy
6. Update backend CORS to allow your Netlify domain

## Important Notes

✅ **Frontend URLs are now dynamic**
- Automatically detects production vs localhost
- No manual URL changes needed

✅ **Environment Variables**
- Backend expects `MONGO_URI` environment variable
- Port is automatically set by Render (default 5000)

⚠️ **CORS Configuration**
- Backend has CORS enabled for all origins
- In production, update `server.js` to restrict CORS:
  ```javascript
  app.use(cors({
    origin: ['https://your-frontend-url.netlify.app', 'https://your-domain.com']
  }));
  ```

## Troubleshooting

**"Cannot connect to MongoDB"**
- Check MONGO_URI in Render environment variables
- Verify IP whitelist in MongoDB Atlas
- Test connection string locally first

**"Frontend 404 errors"**
- Ensure API URLs are correct
- Check that your Render service is running
- Look at Render logs for errors

**"CORS errors"**
- Backend is configured to accept all origins
- If you restrict CORS, update the origin list

## Local Testing

To test locally before deploying:
```bash
cd backend
npm install
MONGO_URI="your-connection-string" npm start
```

Then open `frontend/index.html` in your browser.
