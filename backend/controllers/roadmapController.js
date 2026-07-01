import Roadmap from '../models/Roadmap.js';
import SkillAnalysis from '../models/SkillAnalysis.js';
import { callAnthropicAPI, extractJSON } from '../utils/ai.js';

export const generateRoadmap = async (req, res) => {
  try {
    const { skillAnalysisId } = req.body;

    const skillAnalysis = await SkillAnalysis.findOne({
      _id: skillAnalysisId,
      user: (req.user._id || req.user.id)
    });

    if (!skillAnalysis) {
      return res.status(404).json({
        success: false,
        message: 'Skill analysis not found'
      });
    }

    const prompt = `Create a detailed learning roadmap for becoming a ${skillAnalysis.dreamRole} at ${skillAnalysis.dreamCompany}.

Experience Level: ${skillAnalysis.experienceLevel}
Target Timeframe: ${skillAnalysis.targetTimeframe}
Match Score: ${skillAnalysis.matchScore}%

Missing Skills to Learn:
${JSON.stringify(skillAnalysis.missingSkills, null, 2)}

Current Skills:
${JSON.stringify(skillAnalysis.currentSkills, null, 2)}

Create a phase-by-phase roadmap with:
- Clear learning objectives for each phase
- Specific skills to learn with "why" explanations
- Project recommendations for each phase
- Learning resources
- Milestones

Return ONLY valid JSON in this format:
{
  "title": "Frontend Developer Roadmap for Google",
  "description": "Complete learning path",
  "totalDuration": "6 months",
  "phases": [
    {
      "phaseNumber": 1,
      "title": "Foundation Phase",
      "duration": "2 months",
      "description": "Build strong fundamentals",
      "learningObjectives": ["Master JavaScript ES6+", "Learn React basics"],
      "skills": [
        {
          "name": "React",
          "why": "Core requirement for frontend roles",
          "learningTime": "4 weeks",
          "resources": [
            {"type": "video", "title": "React Course", "url": "link", "description": "desc"},
            {"type": "documentation", "title": "React Docs", "url": "link", "description": "desc"}
          ]
        }
      ],
      "projects": [
        {
          "name": "Todo App with React",
          "description": "Build a todo application",
          "technologies": ["React", "CSS"],
          "difficulty": "beginner",
          "estimatedTime": "1 week",
          "portfolioValue": "Good starter project"
        }
      ],
      "milestones": ["Complete React fundamentals", "Build 2 projects"]
    }
  ]
}`;

    const aiResponse = await callAnthropicAPI(prompt, 'You are an expert career coach and learning path designer. Create detailed, actionable learning roadmaps.');
    const roadmapData = extractJSON(aiResponse);

    if (!roadmapData) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate roadmap'
      });
    }

    const roadmap = await Roadmap.create({
      user: (req.user._id || req.user.id),
      skillAnalysis: skillAnalysisId,
      title: roadmapData.title || `${skillAnalysis.dreamRole} Learning Path`,
      description: roadmapData.description || '',
      totalDuration: roadmapData.totalDuration || skillAnalysis.targetTimeframe,
      phases: roadmapData.phases || []
    });

    res.status(201).json({
      success: true,
      data: roadmap
    });
  } catch (error) {
    console.error('Roadmap generation error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find({ user: (req.user._id || req.user.id) });

    res.status(200).json({
      success: true,
      count: roadmaps.length,
      data: roadmaps
    });
  } catch (error) {
    console.error('Get roadmaps error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getRoadmapById = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({
      _id: req.params.id,
      user: (req.user._id || req.user.id)
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }

    res.status(200).json({
      success: true,
      data: roadmap
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
