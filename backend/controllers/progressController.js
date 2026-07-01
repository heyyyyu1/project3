import Progress from '../models/Progress.js';
import Roadmap from '../models/Roadmap.js';

export const getProgress = async (req, res) => {
  try {
    const progress = await Progress.findOne({
      user: (req.user._id || req.user.id),
      roadmap: req.params.roadmapId
    });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress not found'
      });
    }

    res.status(200).json({
      success: true,
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const createOrUpdateProgress = async (req, res) => {
  try {
    const { roadmapId, completedSkills, inProgressSkills, completedProjects, weeklyGoals, studyHours, notes } = req.body;

    const roadmap = await Roadmap.findOne({
      _id: roadmapId,
      user: (req.user._id || req.user.id)
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: 'Roadmap not found'
      });
    }

    let progress = await Progress.findOne({
      user: (req.user._id || req.user.id),
      roadmap: roadmapId
    });

    const totalSkills = roadmap.phases.reduce((acc, phase) => acc + phase.skills.length, 0);
    const completedCount = completedSkills?.length || progress?.completedSkills?.length || 0;
    const overallProgress = totalSkills > 0 ? Math.round((completedCount / totalSkills) * 100) : 0;

    if (progress) {
      progress.overallProgress = overallProgress;
      if (completedSkills) progress.completedSkills = completedSkills;
      if (inProgressSkills) progress.inProgressSkills = inProgressSkills;
      if (completedProjects) progress.completedProjects = completedProjects;
      if (weeklyGoals) progress.weeklyGoals = weeklyGoals;
      if (studyHours) progress.studyHours = [...(progress.studyHours || []), ...studyHours];
      if (notes) progress.notes = [...(progress.notes || []), ...notes];
      progress.lastUpdated = Date.now();

      await Progress.save(progress);
    } else {
      progress = await Progress.create({
        user: (req.user._id || req.user.id),
        roadmap: roadmapId,
        overallProgress,
        completedSkills: completedSkills || [],
        inProgressSkills: inProgressSkills || [],
        completedProjects: completedProjects || [],
        weeklyGoals: weeklyGoals || [],
        studyHours: studyHours || [],
        notes: notes || []
      });
    }

    res.status(200).json({
      success: true,
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const addStudyHours = async (req, res) => {
  try {
    const { roadmapId, hours, topic } = req.body;

    const progress = await Progress.findOne({
      user: (req.user._id || req.user.id),
      roadmap: roadmapId
    });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Progress not found'
      });
    }

    progress.studyHours.push({
      date: new Date(),
      hours,
      topic
    });

    progress.lastUpdated = Date.now();
    await Progress.save(progress);

    res.status(200).json({
      success: true,
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
