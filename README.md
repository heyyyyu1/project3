# SkillGap AI

**AI-Powered Career Development Platform**

SkillGap AI helps students bridge the gap between their current skills and their dream job by providing AI-powered resume analysis, skill gap identification, and personalized learning roadmaps.

## Features

### Core Features
- **User Authentication** - Secure JWT-based authentication
- **Resume Analyzer** - Upload PDF/DOCX resumes and extract skills automatically
- **Skill Gap Analysis** - AI-powered analysis comparing your skills with job requirements
- **Learning Roadmap** - Personalized phase-by-phase learning paths
- **AI Career Coach** - Chat with AI for career guidance and advice
- **Progress Tracking** - Track your learning progress and completed skills
- **Profile Management** - Manage your career goals and preferences

## Tech Stack

### Frontend
- React.js 19
- React Router v7
- Tailwind CSS 4
- Axios
- Lucide React (icons)
- React Dropzone
- Recharts (charts)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer (file uploads)
- PDF Parse & Mammoth (document processing)
- Mock AI (No API keys needed)

## Prerequisites

- Node.js (v16 or higher)

**That's it! No database, no API keys, nothing else needed!**
- ✅ No MongoDB installation required
- ✅ No API keys needed (uses mock AI)
- ✅ Works 100% offline after npm install

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd skillgap-ai
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your credentials:
# - MONGODB_URI
# - JWT_SECRET
# - ANTHROPIC_API_KEY
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### Quick Start (Recommended)
```bash
./START.sh
```
This will start both backend and frontend automatically!

### Manual Start

**Backend:**
```bash
cd backend
node server.js
```
Backend runs on `http://localhost:5000`

**Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

## Environment Variables

### Backend (.env)
```env
PORT=5000
JWT_SECRET=skillgap_ai_super_secret_key_12345
JWT_EXPIRE=7d
NODE_ENV=development
```

**No API keys needed!** The app uses intelligent mock AI responses.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Resumes
- `POST /api/resumes/upload` - Upload resume
- `GET /api/resumes` - Get all resumes
- `GET /api/resumes/:id` - Get resume by ID
- `DELETE /api/resumes/:id` - Delete resume

### Skill Analysis
- `POST /api/skill-analysis/analyze` - Analyze skill gap
- `GET /api/skill-analysis` - Get all analyses
- `GET /api/skill-analysis/:id` - Get analysis by ID

### Roadmaps
- `POST /api/roadmaps/generate` - Generate roadmap
- `GET /api/roadmaps` - Get all roadmaps
- `GET /api/roadmaps/:id` - Get roadmap by ID

### Progress
- `GET /api/progress/:roadmapId` - Get progress
- `POST /api/progress` - Update progress
- `POST /api/progress/study-hours` - Add study hours

### Chat
- `POST /api/chat` - Send chat message
- `GET /api/chat/history` - Get chat history
- `DELETE /api/chat/clear` - Clear chat history

## Project Structure

```
skillgap-ai/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── contexts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── public/
└── README.md
```

## Usage Guide

1. **Sign Up** - Create your account
2. **Upload Resume** - Upload your PDF or DOCX resume
3. **Set Dream Job** - Enter your target company and role
4. **Analyze Skills** - Get AI-powered skill gap analysis
5. **Generate Roadmap** - Create personalized learning roadmap
6. **Track Progress** - Monitor your learning journey
7. **Chat with Coach** - Get career guidance from AI

## Database Storage

Uses JSON file-based storage in `backend/data/`:
- `users.json` - User accounts and profiles
- `resumes.json` - Uploaded resumes and extracted data
- `skillAnalyses.json` - Skill gap analysis results
- `roadmaps.json` - Generated learning roadmaps
- `progress.json` - User progress tracking
- `chatHistories.json` - AI coach chat conversations

**No MongoDB installation needed!**

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using React and Node.js
