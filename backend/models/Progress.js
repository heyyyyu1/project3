import { readDB, writeDB } from '../utils/db.js';

class Progress {
  static async create(data) {
    const progressList = readDB('progress');
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const progress = {
      _id: id,
      user: data.user,
      roadmap: data.roadmap,
      overallProgress: data.overallProgress || 0,
      completedSkills: data.completedSkills || [],
      inProgressSkills: data.inProgressSkills || [],
      completedProjects: data.completedProjects || [],
      weeklyGoals: data.weeklyGoals || [],
      studyHours: data.studyHours || [],
      notes: data.notes || [],
      lastUpdated: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    progressList.push(progress);
    writeDB('progress', progressList);
    return progress;
  }

  static async findOne(query) {
    const progressList = readDB('progress');
    return progressList.find(progress => {
      if (query.user && query.roadmap) {
        return progress.user === query.user && progress.roadmap === query.roadmap;
      }
      if (query._id) return progress._id === query._id;
      return false;
    });
  }

  static async save(progressData) {
    const progressList = readDB('progress');
    const index = progressList.findIndex(p => p._id === progressData._id);

    if (index === -1) {
      progressList.push(progressData);
    } else {
      progressList[index] = {
        ...progressData,
        lastUpdated: new Date().toISOString(),
      };
    }

    writeDB('progress', progressList);
    return progressData;
  }

  static populate(field) {
    return this;
  }
}

export default Progress;
