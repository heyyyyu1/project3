import { readDB, writeDB } from '../utils/db.js';

class Resume {
  static async create(resumeData) {
    const resumes = readDB('resumes');
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);

    const resume = {
      _id: id,
      user: resumeData.user,
      fileName: resumeData.fileName,
      filePath: resumeData.filePath,
      extractedText: resumeData.extractedText,
      skills: resumeData.skills || [],
      education: resumeData.education || [],
      experience: resumeData.experience || [],
      projects: resumeData.projects || [],
      certifications: resumeData.certifications || [],
      createdAt: new Date().toISOString(),
    };

    resumes.push(resume);
    writeDB('resumes', resumes);
    return resume;
  }

  static async find(query) {
    const resumes = readDB('resumes');
    if (query.user) {
      return resumes
        .filter(resume => resume.user === query.user)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return resumes;
  }

  static async findOne(query) {
    const resumes = readDB('resumes');
    return resumes.find(resume => {
      if (query._id && query.user) {
        return resume._id === query._id && resume.user === query.user;
      }
      if (query._id) return resume._id === query._id;
      if (query.user) return resume.user === query.user;
      return false;
    });
  }

  static async deleteOne(query) {
    const resumes = readDB('resumes');
    const resume = resumes.find(r => {
      if (query._id && query.user) {
        return r._id === query._id && r.user === query.user;
      }
      return false;
    });

    if (!resume) return null;

    const filtered = resumes.filter(r => r._id !== resume._id);
    writeDB('resumes', filtered);
    return resume;
  }
}

export default Resume;
