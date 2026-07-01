# SkillGap AI - Quick Setup Guide

## Prerequisites
- Node.js (v16+)
- MongoDB running on `localhost:27017`
- Anthropic API Key (get from https://console.anthropic.com/)

## Quick Start

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillgap-ai
JWT_SECRET=your_secure_secret_key_here
JWT_EXPIRE=7d
ANTHROPIC_API_KEY=your_anthropic_api_key_here
NODE_ENV=development
```

### 3. Start MongoDB

```bash
# If using local MongoDB
mongod
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend runs on http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on http://localhost:5173

### 5. Access the Application

Open your browser and go to:
```
http://localhost:5173
```

## Features to Test

1. **Sign Up** - Create a new account
2. **Upload Resume** - Upload a PDF or DOCX file
3. **Skill Analysis** - Enter dream company/role and analyze
4. **Generate Roadmap** - Create learning roadmap from analysis
5. **AI Coach** - Chat with AI career coach
6. **Profile** - Update your profile and goals

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Check connection string in `.env`

### Frontend Not Loading
- Clear browser cache
- Check console for errors
- Ensure backend is running

### Build Errors
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Make sure all dependencies are installed

## Production Deployment

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist folder with your preferred hosting
```

## API Testing

Test backend health:
```bash
curl http://localhost:5000/
```

Expected response:
```json
{
  "message": "SkillGap AI API is running",
  "version": "1.0.0",
  "endpoints": {...}
}
```

## Need Help?

- Check README.md for detailed documentation
- Review error logs in console
- Ensure all environment variables are set correctly
