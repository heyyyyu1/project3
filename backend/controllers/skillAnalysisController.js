import SkillAnalysis from '../models/SkillAnalysis.js';
import Resume from '../models/Resume.js';
import { callAnthropicAPI, extractJSON } from '../utils/ai.js';

export const analyzeSkillGap = async (req, res) => {
  try {
    const { resumeId, dreamCompany, dreamRole, experienceLevel, targetTimeframe } = req.body;

    const resume = await Resume.findOne({
      _id: resumeId,
      user: (req.user._id || req.user.id)
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    const currentSkillsStr = resume.skills.map(s => s.name).join(', ');

    const prompt = `Perform a comprehensive skill gap analysis for a candidate targeting the role of ${dreamRole} at ${dreamCompany}.

Current Experience Level: ${experienceLevel}
Target Timeframe: ${targetTimeframe}

Current Skills from Resume:
${currentSkillsStr}

Complete Resume Data:
${JSON.stringify({
  skills: resume.skills,
  education: resume.education,
  experience: resume.experience,
  projects: resume.projects
}, null, 2)}

Analyze and return ONLY valid JSON with:
1. Match score (0-100) for role readiness
2. Current skills they have
3. Missing critical skills
4. Required skills for the role
5. Recommended technologies
6. Strength areas
7. Improvement areas

JSON Format:
{
  "matchScore": 75,
  "currentSkills": [{"name": "JavaScript", "category": "Programming", "proficiency": "intermediate"}],
  "missingSkills": [{"name": "React", "category": "Framework", "priority": "high", "estimatedLearningTime": "2 months", "importance": "Essential for frontend development"}],
  "requiredSkills": [{"name": "TypeScript", "category": "Programming", "description": "Type-safe JavaScript"}],
  "recommendedTechnologies": ["Next.js", "GraphQL", "Docker"],
  "strengthAreas": ["Problem Solving", "JavaScript Fundamentals"],
  "improvementAreas": ["System Design", "Testing", "DevOps"]
}`;

    const aiResponse = await callAnthropicAPI(prompt, 'You are an expert technical recruiter and career advisor. Provide detailed skill gap analysis.');
    const analysisData = extractJSON(aiResponse);

    if (!analysisData) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate skill analysis'
      });
    }

    const skillAnalysis = await SkillAnalysis.create({
      user: (req.user._id || req.user.id),
      resume: resumeId,
      dreamCompany,
      dreamRole,
      experienceLevel,
      targetTimeframe,
      matchScore: analysisData.matchScore || 0,
      currentSkills: analysisData.currentSkills || [],
      missingSkills: analysisData.missingSkills || [],
      requiredSkills: analysisData.requiredSkills || [],
      recommendedTechnologies: analysisData.recommendedTechnologies || [],
      strengthAreas: analysisData.strengthAreas || [],
      improvementAreas: analysisData.improvementAreas || []
    });

    res.status(201).json({
      success: true,
      data: skillAnalysis
    });
  } catch (error) {
    console.error('Skill analysis error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getSkillAnalyses = async (req, res) => {
  try {
    const analyses = await SkillAnalysis.find({ user: (req.user._id || req.user.id) });

    res.status(200).json({
      success: true,
      count: analyses.length,
      data: analyses
    });
  } catch (error) {
    console.error('Get skill analyses error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getSkillAnalysisById = async (req, res) => {
  try {
    const analysis = await SkillAnalysis.findOne({
      _id: req.params.id,
      user: (req.user._id || req.user.id)
    });

    if (!analysis) {
      return res.status(404).json({
        success: false,
        message: 'Skill analysis not found'
      });
    }

    res.status(200).json({
      success: true,
      data: analysis
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
