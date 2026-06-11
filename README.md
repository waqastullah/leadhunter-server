# LeadHunter Pro — Setup Guide

## Step 1: Upload to GitHub (Free)
1. Go to github.com → Sign up free
2. Click "New Repository"
3. Name it: leadhunter-server
4. Click "Create Repository"
5. Upload these 3 files:
   - server.js
   - package.json
   - render.yaml

## Step 2: Deploy to Render (Free)
1. Go to render.com → Sign up free with GitHub
2. Click "New" → "Web Service"
3. Connect your GitHub repo: leadhunter-server
4. Render auto-detects settings from render.yaml
5. Click "Advanced" → "Add Environment Variable"
   - Key:   GOOGLE_API_KEY
   - Value: (paste your real Google API key here)
6. Click "Create Web Service"
7. Wait 2-3 minutes → your server is live

## Step 3: Use the Tool
1. Copy your Render URL (looks like: https://leadhunter-server.onrender.com)
2. Open index.html in your browser
3. Paste the Render URL in the server bar
4. Click Connect
5. Search any city → get real leads!

## Files
- server.js     → Backend API server
- package.json  → Node.js dependencies  
- render.yaml   → Render deployment config
- public/index.html → Frontend tool (open this in browser)
