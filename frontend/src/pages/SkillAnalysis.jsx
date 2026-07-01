import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { resumeAPI, skillAnalysisAPI } from '../services/api';
import { Target, TrendingUp, AlertCircle, CheckCircle, Zap } from 'lucide-react';

export default function SkillAnalysis() {
  const [resumes, setResumes] = useState([]);
  const [analyses, setAnalyses] = useState([]);
  const [selectedResume, setSelectedResume] = useState('');
  const [dreamCompany, setDreamCompany] = useState('');
  const [dreamRole, setDreamRole] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('intermediate');
  const [targetTimeframe, setTargetTimeframe] = useState('6months');
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [resumesRes, analysesRes] = await Promise.all([
        resumeAPI.getAll(),
        skillAnalysisAPI.getAll(),
      ]);
      setResumes(resumesRes.data.data);
      setAnalyses(analysesRes.data.data);
      if (analysesRes.data.data.length > 0) {
        setSelectedAnalysis(analysesRes.data.data[0]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!selectedResume) {
      alert('Please select a resume');
      return;
    }

    setAnalyzing(true);
    try {
      const response = await skillAnalysisAPI.analyze({
        resumeId: selectedResume,
        dreamCompany,
        dreamRole,
        experienceLevel,
        targetTimeframe,
      });
      setAnalyses([response.data.data, ...analyses]);
      setSelectedAnalysis(response.data.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Skill Gap Analysis</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold mb-4">New Analysis</h2>
              <form onSubmit={handleAnalyze} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Resume
                  </label>
                  <select
                    value={selectedResume}
                    onChange={(e) => setSelectedResume(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  >
                    <option value="">Choose resume</option>
                    {resumes.map((resume) => (
                      <option key={resume._id} value={resume._id}>
                        {resume.fileName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dream Company
                  </label>
                  <input
                    type="text"
                    value={dreamCompany}
                    onChange={(e) => setDreamCompany(e.target.value)}
                    placeholder="e.g., Google, Microsoft"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dream Role
                  </label>
                  <input
                    type="text"
                    value={dreamRole}
                    onChange={(e) => setDreamRole(e.target.value)}
                    placeholder="e.g., Frontend Developer"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience Level
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Timeframe
                  </label>
                  <select
                    value={targetTimeframe}
                    onChange={(e) => setTargetTimeframe(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  >
                    <option value="3months">3 Months</option>
                    <option value="6months">6 Months</option>
                    <option value="1year">1 Year</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={analyzing}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition disabled:opacity-50"
                >
                  {analyzing ? 'Analyzing...' : 'Analyze Skills'}
                </button>
              </form>

              <div className="mt-6 space-y-2">
                <h3 className="font-semibold text-gray-900 mb-3">Past Analyses</h3>
                {analyses.map((analysis) => (
                  <div
                    key={analysis._id}
                    onClick={() => setSelectedAnalysis(analysis)}
                    className={`p-3 rounded-lg cursor-pointer transition ${selectedAnalysis?._id === analysis._id ? 'bg-blue-50 border-2 border-blue-600' : 'bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <p className="font-medium text-sm">{analysis.dreamRole}</p>
                    <p className="text-xs text-gray-600">{analysis.dreamCompany}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedAnalysis ? (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-md p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold">{selectedAnalysis.dreamRole}</h2>
                      <p className="text-gray-600">{selectedAnalysis.dreamCompany}</p>
                    </div>
                    <div className="text-center">
                      <div className="relative w-24 h-24">
                        <svg className="transform -rotate-90 w-24 h-24">
                          <circle cx="48" cy="48" r="40" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                          <circle
                            cx="48"
                            cy="48"
                            r="40"
                            stroke="#3b82f6"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 40}`}
                            strokeDashoffset={`${2 * Math.PI * 40 * (1 - selectedAnalysis.matchScore / 100)}`}
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold text-blue-600">{selectedAnalysis.matchScore}%</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mt-2">Match Score</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8">
                  <h3 className="flex items-center text-xl font-bold mb-4">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                    Current Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAnalysis.currentSkills?.slice(0, 10).map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8">
                  <h3 className="flex items-center text-xl font-bold mb-4">
                    <AlertCircle className="h-6 w-6 text-red-600 mr-2" />
                    Missing Skills
                  </h3>
                  <div className="space-y-3">
                    {selectedAnalysis.missingSkills?.slice(0, 5).map((skill, index) => (
                      <div key={index} className="border-l-4 border-red-600 pl-4">
                        <p className="font-semibold">{skill.name}</p>
                        <p className="text-sm text-gray-600">{skill.importance}</p>
                        <p className="text-xs text-gray-500">Est. {skill.estimatedLearningTime}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-md p-8">
                  <h3 className="flex items-center text-xl font-bold mb-4">
                    <Zap className="h-6 w-6 text-yellow-600 mr-2" />
                    Recommended Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedAnalysis.recommendedTechnologies?.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => navigate('/roadmap', { state: { analysisId: selectedAnalysis._id } })}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition"
                >
                  Generate Learning Roadmap
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Create a skill analysis to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
