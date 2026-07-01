import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { skillAnalysisAPI, roadmapAPI } from '../services/api';
import { Map, Rocket, Book, Clock, CheckCircle } from 'lucide-react';

export default function Roadmap() {
  const location = useLocation();
  const [analyses, setAnalyses] = useState([]);
  const [roadmaps, setRoadmaps] = useState([]);
  const [selectedAnalysis, setSelectedAnalysis] = useState('');
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (location.state?.analysisId) {
      setSelectedAnalysis(location.state.analysisId);
    }
  }, [location.state]);

  const loadData = async () => {
    try {
      const [analysesRes, roadmapsRes] = await Promise.all([
        skillAnalysisAPI.getAll(),
        roadmapAPI.getAll(),
      ]);
      setAnalyses(analysesRes.data.data);
      setRoadmaps(roadmapsRes.data.data);
      if (roadmapsRes.data.data.length > 0) {
        setSelectedRoadmap(roadmapsRes.data.data[0]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!selectedAnalysis) {
      alert('Please select a skill analysis');
      return;
    }

    setGenerating(true);
    try {
      const response = await roadmapAPI.generate({ skillAnalysisId: selectedAnalysis });
      setRoadmaps([response.data.data, ...roadmaps]);
      setSelectedRoadmap(response.data.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Generation failed');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Learning Roadmap</h1>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold mb-4">Generate Roadmap</h2>
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Analysis
                  </label>
                  <select
                    value={selectedAnalysis}
                    onChange={(e) => setSelectedAnalysis(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    required
                  >
                    <option value="">Choose analysis</option>
                    {analyses.map((analysis) => (
                      <option key={analysis._id} value={analysis._id}>
                        {analysis.dreamRole} - {analysis.dreamCompany}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={generating}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-2 rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition disabled:opacity-50"
                >
                  {generating ? 'Generating...' : 'Generate Roadmap'}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Your Roadmaps</h3>
              <div className="space-y-2">
                {roadmaps.map((roadmap) => (
                  <div
                    key={roadmap._id}
                    onClick={() => setSelectedRoadmap(roadmap)}
                    className={`p-3 rounded-lg cursor-pointer transition ${selectedRoadmap?._id === roadmap._id ? 'bg-blue-50 border-2 border-blue-600' : 'bg-gray-50 hover:bg-gray-100'}`}
                  >
                    <p className="font-medium text-sm">{roadmap.title}</p>
                    <p className="text-xs text-gray-600">{roadmap.totalDuration}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {selectedRoadmap ? (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-md p-8">
                  <h2 className="text-2xl font-bold mb-2">{selectedRoadmap.title}</h2>
                  <p className="text-gray-600 mb-4">{selectedRoadmap.description}</p>
                  <div className="flex items-center space-x-2 text-blue-600">
                    <Clock className="h-5 w-5" />
                    <span className="font-semibold">{selectedRoadmap.totalDuration}</span>
                  </div>
                </div>

                {selectedRoadmap.phases?.map((phase, phaseIndex) => (
                  <div key={phaseIndex} className="bg-white rounded-xl shadow-md p-8">
                    <div className="flex items-start mb-6">
                      <div className="bg-blue-600 text-white rounded-full h-12 w-12 flex items-center justify-center font-bold text-xl mr-4 flex-shrink-0">
                        {phase.phaseNumber}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{phase.title}</h3>
                        <p className="text-gray-600 mb-2">{phase.description}</p>
                        <p className="text-sm text-blue-600 font-semibold">Duration: {phase.duration}</p>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                        Learning Objectives
                      </h4>
                      <ul className="space-y-1">
                        {phase.learningObjectives?.map((obj, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-blue-600 mr-2">•</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 flex items-center">
                        <Book className="h-5 w-5 text-purple-600 mr-2" />
                        Skills to Learn
                      </h4>
                      <div className="space-y-4">
                        {phase.skills?.map((skill, i) => (
                          <div key={i} className="border-l-4 border-purple-600 pl-4">
                            <p className="font-semibold">{skill.name}</p>
                            <p className="text-sm text-gray-600 mb-1">{skill.why}</p>
                            <p className="text-xs text-gray-500">Learning Time: {skill.learningTime}</p>
                            {skill.resources && skill.resources.length > 0 && (
                              <div className="mt-2 space-y-1">
                                {skill.resources.slice(0, 3).map((resource, ri) => (
                                  <a
                                    key={ri}
                                    href={resource.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block text-sm text-blue-600 hover:underline"
                                  >
                                    {resource.title}
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {phase.projects && phase.projects.length > 0 && (
                      <div className="mb-6">
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Rocket className="h-5 w-5 text-orange-600 mr-2" />
                          Projects
                        </h4>
                        <div className="grid md:grid-cols-2 gap-4">
                          {phase.projects.map((project, i) => (
                            <div key={i} className="border border-gray-200 rounded-lg p-4">
                              <p className="font-semibold mb-2">{project.name}</p>
                              <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                              <div className="flex flex-wrap gap-1 mb-2">
                                {project.technologies?.map((tech, ti) => (
                                  <span key={ti} className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                              <p className="text-xs text-gray-500">
                                {project.difficulty} • {project.estimatedTime}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h4 className="font-semibold mb-3">Milestones</h4>
                      <div className="flex flex-wrap gap-2">
                        {phase.milestones?.map((milestone, i) => (
                          <span key={i} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                            {milestone}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <Map className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Generate a roadmap to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
