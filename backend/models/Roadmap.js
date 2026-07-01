import { readDB, writeDB } from '../utils/db.js';

class Roadmap {
  static async create(data) {
    const roadmaps = readDB('roadmaps');
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const roadmap = {
      _id: id,
      user: data.user,
      skillAnalysis: data.skillAnalysis,
      title: data.title,
      description: data.description,
      totalDuration: data.totalDuration,
      phases: data.phases || [],
      createdAt: new Date().toISOString(),
    };

    roadmaps.push(roadmap);
    writeDB('roadmaps', roadmaps);
    return roadmap;
  }

  static async find(query) {
    const roadmaps = readDB('roadmaps');
    if (query.user) {
      return roadmaps
        .filter(roadmap => roadmap.user === query.user)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return roadmaps;
  }

  static async findOne(query) {
    const roadmaps = readDB('roadmaps');
    return roadmaps.find(roadmap => {
      if (query._id && query.user) {
        return roadmap._id === query._id && roadmap.user === query.user;
      }
      if (query._id) return roadmap._id === query._id;
      return false;
    });
  }

  static populate(field) {
    return this;
  }
}

export default Roadmap;
