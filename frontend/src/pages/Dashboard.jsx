import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { resumeAPI, skillAnalysisAPI, roadmapAPI } from '../services/api';
import { Upload, Target, Map, MessageSquare, TrendingUp, FileText, Award } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    resumes: 0,
    analyses: 0,
    roadmaps: 0,
  });
  const [loading, setLoading] = useState(true);
  const [latestAnalysis, setLatestAnalysis] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [resumesRes, analysesRes, roadmapsRes] = await Promise.all([
        resumeAPI.getAll(),
        skillAnalysisAPI.getAll(),
        roadmapAPI.getAll(),
      ]);

      setStats({
        resumes: resumesRes.data.count,
        analyses: analysesRes.data.count,
        roadmaps: roadmapsRes.data.count,
      });

      if (analysesRes.data.data.length > 0) {
        setLatestAnalysis(analysesRes.data.data[0]);
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
          <p className="text-gray-600 mt-2">Track your progress and continue your learning journey</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Resumes Uploaded</p>
                <p className="text-3xl font-bold text-blue-600">{stats.resumes}</p>
              </div>
              <FileText className="h-12 w-12 text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Skill Analyses</p>
                <p className="text-3xl font-bold text-purple-600">{stats.analyses}</p>
              </div>
              <Target className="h-12 w-12 text-purple-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Learning Roadmaps</p>
                <p className="text-3xl font-bold text-green-600">{stats.roadmaps}</p>
              </div>
              <Map className="h-12 w-12 text-green-600 opacity-20" />
            </div>
          </div>
        </div>

        {latestAnalysis && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Latest Skill Analysis</h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600">Target Role</p>
                <p className="text-2xl font-bold">{latestAnalysis.dreamRole} at {latestAnalysis.dreamCompany}</p>
              </div>
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">Match Score</p>
                <div className="relative w-24 h-24">
                  <svg className="transform -rotate-90 w-24 h-24">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#3b82f6"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - latestAnalysis.matchScore / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-blue-600">{latestAnalysis.matchScore}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <Link to="/resume" className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition group">
            <Upload className="h-12 w-12 mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-bold mb-2">Upload Resume</h3>
            <p className="opacity-90">Upload and analyze your resume to identify your current skills</p>
          </Link>

          <Link to="/analysis" className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition group">
            <Target className="h-12 w-12 mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-bold mb-2">Skill Analysis</h3>
            <p className="opacity-90">Discover your skill gaps and get personalized recommendations</p>
          </Link>

          <Link to="/roadmap" className="bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition group">
            <Map className="h-12 w-12 mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-bold mb-2">Learning Roadmap</h3>
            <p className="opacity-90">Get your personalized learning path with projects and resources</p>
          </Link>

          <Link to="/chat" className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition group">
            <MessageSquare className="h-12 w-12 mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-bold mb-2">AI Career Coach</h3>
            <p className="opacity-90">Chat with AI to get career advice and guidance</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
