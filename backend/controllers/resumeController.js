import Resume from '../models/Resume.js';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import fs from 'fs';
import { callAnthropicAPI, extractJSON } from '../utils/ai.js';

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }

    let extractedText = '';

    if (req.file.mimetype === 'application/pdf') {
      const dataBuffer = fs.readFileSync(req.file.path);
      const data = await pdfParse(dataBuffer);
      extractedText = data.text;
    } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const result = await mammoth.extractRawText({ path: req.file.path });
      extractedText = result.value;
    } else {
      return res.status(400).json({
        success: false,
        message: 'Unsupported file format. Please upload PDF or DOCX'
      });
    }

    const prompt = `Analyze this resume and extract structured information. Return ONLY valid JSON with no additional text.

Resume Text:
${extractedText}

Return in this exact JSON format:
{
  "skills": [{"name": "skill name", "category": "Programming/Framework/Tool/etc", "proficiency": "beginner/intermediate/advanced"}],
  "education": [{"degree": "degree name", "institution": "school name", "year": "year", "field": "field of study"}],
  "experience": [{"title": "job title", "company": "company name", "duration": "duration", "description": "brief description"}],
  "projects": [{"name": "project name", "description": "description", "technologies": ["tech1", "tech2"]}],
  "certifications": [{"name": "cert name", "issuer": "issuer", "date": "date"}]
}`;

    const aiResponse = await callAnthropicAPI(prompt, 'You are a resume parser. Extract structured information and return ONLY valid JSON.');
    const parsedData = extractJSON(aiResponse);

    if (!parsedData) {
      return res.status(500).json({
        success: false,
        message: 'Failed to parse resume data'
      });
    }

    const userId = req.user._id || req.user.id;
    const resume = await Resume.create({
      user: userId,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedText,
      skills: parsedData.skills || [],
      education: parsedData.education || [],
      experience: parsedData.experience || [],
      projects: parsedData.projects || [],
      certifications: parsedData.certifications || []
    });

    res.status(201).json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error('Resume upload error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getResumes = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const resumes = await Resume.find({ user: userId });

    res.status(200).json({
      success: true,
      count: resumes.length,
      data: resumes
    });
  } catch (error) {
    console.error('Get resumes error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getResumeById = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: userId
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    res.status(200).json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error('Get resume by id error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const userId = req.user._id || req.user.id;
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: userId
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    if (fs.existsSync(resume.filePath)) {
      fs.unlinkSync(resume.filePath);
    }

    await Resume.deleteOne({ _id: req.params.id, user: userId });

    res.status(200).json({
      success: true,
      message: 'Resume deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
