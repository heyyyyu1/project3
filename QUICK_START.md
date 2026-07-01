# 🚀 SkillGap AI - Quick Start Guide

## What is SkillGap AI?

An AI-powered career development platform that helps students:
- Upload resumes and extract skills automatically
- Get skill gap analysis for dream jobs
- Generate personalized learning roadmaps
- Chat with an AI career coach
- Track learning progress

## ✨ What Makes This Special?

- ✅ **No Database Required** - Uses simple JSON files
- ✅ **No API Keys Needed** - Uses intelligent mock AI
- ✅ **Works Offline** - After initial npm install
- ✅ **Zero Configuration** - Just install and run!

## 🏃 Quick Start (2 Steps)

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 2: Run the App

**Option A: Use Start Script (Easiest)**
```bash
cd skillgap-ai
./START.sh
```

**Option B: Manual Start**

Terminal 1 - Backend:
```bash
cd backend
node server.js
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

## 🌐 Access the App

Open your browser:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

## 📝 How to Use

1. **Sign Up** - Create your account (no email verification needed)
2. **Upload Resume** - Upload a PDF or DOCX file
3. **Set Goals** - Enter dream company (e.g., "Google") and role (e.g., "Frontend Developer")
4. **Analyze Skills** - Get AI-powered skill gap analysis
5. **Generate Roadmap** - Get a personalized learning path
6. **Chat with Coach** - Ask the AI career coach questions
7. **Track Progress** - Monitor your learning journey

## 💡 Demo Features

The app includes intelligent mock AI that provides:

### Resume Analysis
- Automatically extracts skills, education, experience, projects
- Categorizes skills by type and proficiency

### Skill Gap Analysis
- Match score (0-100) for target role
- List of current skills
- Missing critical skills with learning time estimates
- Recommended technologies
- Strength and improvement areas

### Learning Roadmap
- Phase-by-phase learning plan (3-12 months)
- Detailed skills with resources
- Project recommendations for each phase
- Clear milestones and objectives

### AI Career Coach
Responds to questions like:
- "What should I learn next?"
- "Am I ready for my dream job?"
- "Suggest some projects for me"
- General career guidance

## 🗂️ Data Storage

All data is stored in `backend/data/` as JSON files:
- `users.json` - User accounts
- `resumes.json` - Uploaded resumes
- `skillAnalyses.json` - Skill analyses
- `roadmaps.json` - Learning roadmaps
- `progress.json` - Progress tracking
- `chatHistories.json` - Chat conversations

You can view/edit these files directly!

## 🛠️ Troubleshooting

### Backend Won't Start
```bash
# Kill any existing process
pkill -f "node server.js"

# Start fresh
cd backend
node server.js
```

### Frontend Won't Start
```bash
# Clear cache and reinstall
cd frontend
rm -rf node_modules
npm install
npm run dev
```

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill
```

## 📦 What's Included

### Frontend Features
- Modern React 19 with Tailwind CSS
- Responsive design for all devices
- Beautiful UI with smooth animations
- File upload with drag & drop
- Real-time progress tracking
- Interactive chat interface

### Backend Features
- RESTful API with Express.js
- JWT authentication
- File upload handling (PDF/DOCX)
- Resume text extraction
- Mock AI with realistic responses
- JSON file-based database

## 🎯 Perfect For

- Students learning web development
- Developers building portfolios
- Anyone preparing for job interviews
- Career switchers planning their path
- Educators teaching full-stack development

## 🔒 Security Notes

- Passwords are hashed with bcrypt
- JWT tokens for authentication
- File uploads validated by type
- All data stored locally

## 🚀 Next Steps

1. Try uploading a resume
2. Explore the skill analysis
3. Generate a learning roadmap
4. Chat with the AI coach
5. Track your progress

## 📚 Learn More

- See `README.md` for detailed documentation
- Check `SETUP.md` for advanced configuration
- View source code to learn React + Node.js

---

**Made with ❤️ - No API Keys, No Database, Just Code!**
