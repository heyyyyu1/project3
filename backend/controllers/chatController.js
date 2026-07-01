import ChatHistory from '../models/ChatHistory.js';
import Resume from '../models/Resume.js';
import SkillAnalysis from '../models/SkillAnalysis.js';
import Roadmap from '../models/Roadmap.js';
import { callAnthropicAPI } from '../utils/ai.js';

export const chat = async (req, res) => {
  try {
    const { message } = req.body;

    const userId = req.user._id || req.user.id;
    const resumes = await Resume.find({ user: userId });
    const analyses = await SkillAnalysis.find({ user: userId });
    const roadmaps = await Roadmap.find({ user: userId });

    const resume = resumes[0];
    const skillAnalysis = analyses[0];
    const roadmap = roadmaps[0];

    const context = {
      hasResume: !!resume,
      hasSkillAnalysis: !!skillAnalysis,
      hasRoadmap: !!roadmap,
      dreamRole: skillAnalysis?.dreamRole || '',
      dreamCompany: skillAnalysis?.dreamCompany || ''
    };

    let chatHistory = await ChatHistory.findOne({ user: (req.user._id || req.user.id) });

    if (!chatHistory) {
      chatHistory = await ChatHistory.create({
        user: (req.user._id || req.user.id),
        messages: [],
        context
      });
    }

    chatHistory.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    const conversationContext = chatHistory.messages.slice(-10).map(m => `${m.role}: ${m.content}`).join('\n');

    let systemPrompt = `You are an AI Career Coach for SkillGap AI. Help users with their career development.

User Context:
- Has Resume: ${context.hasResume}
- Has Skill Analysis: ${context.hasSkillAnalysis}
- Has Learning Roadmap: ${context.hasRoadmap}
${context.dreamRole ? `- Dream Role: ${context.dreamRole}` : ''}
${context.dreamCompany ? `- Dream Company: ${context.dreamCompany}` : ''}

You can help with:
- Career advice and guidance
- Learning path recommendations
- Resume feedback
- Interview preparation
- Project suggestions
- Skill development tips
- Motivation and support

Be encouraging, specific, and actionable in your responses.`;

    if (resume && skillAnalysis) {
      systemPrompt += `\n\nUser's Current Skills: ${resume.skills.map(s => s.name).join(', ')}`;
      systemPrompt += `\n\nMissing Skills: ${skillAnalysis.missingSkills.map(s => s.name).join(', ')}`;
      systemPrompt += `\n\nMatch Score: ${skillAnalysis.matchScore}%`;
    }

    const aiPrompt = `Conversation History:\n${conversationContext}\n\nUser's Latest Message: ${message}`;

    const aiResponse = await callAnthropicAPI(aiPrompt, systemPrompt);

    chatHistory.messages.push({
      role: 'assistant',
      content: aiResponse,
      timestamp: new Date()
    });

    chatHistory.context = context;
    await ChatHistory.save(chatHistory);

    res.status(200).json({
      success: true,
      data: {
        message: aiResponse,
        context
      }
    });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getChatHistory = async (req, res) => {
  try {
    const chatHistory = await ChatHistory.findOne({ user: (req.user._id || req.user.id) });

    if (!chatHistory) {
      return res.status(200).json({
        success: true,
        data: {
          messages: [],
          context: {}
        }
      });
    }

    res.status(200).json({
      success: true,
      data: chatHistory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const clearChatHistory = async (req, res) => {
  try {
    await ChatHistory.findOneAndDelete({ user: (req.user._id || req.user.id) });

    res.status(200).json({
      success: true,
      message: 'Chat history cleared'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
