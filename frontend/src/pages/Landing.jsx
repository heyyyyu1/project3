import { Link } from 'react-router-dom';
import { Target, Upload, Brain, Map, Rocket, TrendingUp, Sparkles, Award, Zap } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="w-full pt-6 pb-8 text-center relative z-10" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)'}}>
          <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-4">
            <Sparkles className="h-5 w-5 text-blue-600 mr-2" />
            <span className="text-sm font-semibold text-blue-600 pr-3">AI-Powered Career Growth</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-4 leading-tight px-4">
            Bridge Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Skill Gap
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-6 max-w-3xl mx-auto leading-relaxed px-4">
            Transform your career dreams into reality with personalized AI-powered learning roadmaps tailored to your goals
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <Link
              to="/register"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-200 flex items-center"
            >
              Get Started Free
              <Rocket className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-semibold hover:border-blue-300 hover:shadow-lg transition-all duration-200"
            >
              Sign In
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10 text-xs md:text-sm text-gray-500 mt-6 px-4">
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Free Forever</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="font-medium">AI-Powered</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Instant Results</span>
            </div>
          </div>
        </div>

        <div className="w-full px-8 grid md:grid-cols-3 gap-6 mb-12 relative z-10">
          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Upload Resume</h3>
            <p className="text-gray-600 leading-relaxed">
              AI instantly extracts your skills, experience, and education from PDF or DOCX files
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-purple-200">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">AI Analysis</h3>
            <p className="text-gray-600 leading-relaxed">
              Get detailed skill gap analysis with personalized recommendations for your dream job
            </p>
          </div>

          <div className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-green-200">
            <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform">
              <Map className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-900">Learning Roadmap</h3>
            <p className="text-gray-600 leading-relaxed">
              Receive a complete phase-by-phase plan with projects, resources, and milestones
            </p>
          </div>
        </div>

        <div className="w-full px-8 mx-0 relative z-10">
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-12 border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">How It Works</h2>
            <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Four simple steps to transform your career journey
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative text-center">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl h-16 w-16 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-900">Sign Up</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Create your free account in seconds</p>
            </div>

            <div className="relative text-center">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl h-16 w-16 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-900">Upload Resume</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Upload your PDF or DOCX resume file</p>
            </div>

            <div className="relative text-center">
              <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl h-16 w-16 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-900">Set Goals</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Enter your dream company and job role</p>
            </div>

            <div className="relative text-center">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl h-16 w-16 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-2xl font-bold">4</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-gray-900">Learn & Grow</h4>
              <p className="text-gray-600 text-sm leading-relaxed">Follow your personalized learning path</p>
            </div>
          </div>
          </div>
        </div>

        <div className="w-full px-8 relative z-10 mb-8">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-10 text-center text-white shadow-2xl">
          <Zap className="h-12 w-12 mx-auto mb-4 opacity-90" />
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Ready to Bridge Your Skill Gap?</h2>
          <p className="text-base md:text-xl mb-6 opacity-90 max-w-2xl mx-auto">
            Join thousands of students achieving their career goals with personalized AI guidance
          </p>
          <Link
            to="/register"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-200"
          >
            Start Your Journey Free
            <Award className="ml-2 h-5 w-5" />
          </Link>
          </div>
        </div>

    </div>
  );
}
