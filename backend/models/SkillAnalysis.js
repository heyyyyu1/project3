import { readDB, writeDB } from '../utils/db.js';

class SkillAnalysis {
  static async create(data) {
    const analyses = readDB('skillAnalyses');
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const analysis = {
      _id: id,
      user: data.user,
      resume: data.resume,
      dreamCompany: data.dreamCompany,
      dreamRole: data.dreamRole,
      experienceLevel: data.experienceLevel,
      targetTimeframe: data.targetTimeframe,
      matchScore: data.matchScore || 0,
      currentSkills: data.currentSkills || [],
      missingSkills: data.missingSkills || [],
      requiredSkills: data.requiredSkills || [],
      recommendedTechnologies: data.recommendedTechnologies || [],
      strengthAreas: data.strengthAreas || [],
      improvementAreas: data.improvementAreas || [],
      createdAt: new Date().toISOString(),
    };

    analyses.push(analysis);
    writeDB('skillAnalyses', analyses);
    return analysis;
  }

  static async find(query) {
    const analyses = readDB('skillAnalyses');
    if (query.user) {
      return analyses
        .filter(analysis => analysis.user === query.user)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return analyses;
  }

  static async findOne(query) {
    const analyses = readDB('skillAnalyses');
    return analyses.find(analysis => {
      if (query._id && query.user) {
        return analysis._id === query._id && analysis.user === query.user;
      }
      if (query._id) return analysis._id === query._id;
      return false;
    });
  }

  static populate(field) {
    return this;
  }
}

export default SkillAnalysis;
