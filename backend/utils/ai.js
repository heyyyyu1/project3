const generateMockResumeAnalysis = (resumeText) => {
  const skills = [];
  const education = [];
  const experience = [];
  const projects = [];
  const certifications = [];

  const text = resumeText || "";
  const lines = text.split('\n');

  const techKeywords = {
    'Java': 'Programming',
    'Python': 'Programming',
    'C': 'Programming',
    'C++': 'Programming',
    'JavaScript': 'Programming',
    'TypeScript': 'Programming',
    'SQL': 'Database',
    'React': 'Framework',
    'React.js': 'Framework',
    'Node.js': 'Backend',
    'Express': 'Backend',
    'Express.js': 'Backend',
    'PostgreSQL': 'Database',
    'MySQL': 'Database',
    'MongoDB': 'Database',
    'SQLite': 'Database',
    'HTML': 'Frontend',
    'CSS': 'Frontend',
    'Git': 'Tool',
    'GitHub': 'Tool',
    'Docker': 'Tool',
    'REST API': 'Backend',
    'GraphQL': 'Backend'
  };

  for (const [keyword, category] of Object.entries(techKeywords)) {
    if (text.includes(keyword)) {
      skills.push({
        name: keyword,
        category: category,
        proficiency: "intermediate"
      });
    }
  }

  const eduSection = text.match(/Education([\s\S]*?)Projects/i);
  if (eduSection) {
    const univMatch = eduSection[1].match(/([A-Z][A-Za-z\s]+(?:University|Institute|College))/);
    const degreeMatch = eduSection[1].match(/Bachelor.*?(?:Engineering|Technology|Science)|B\.?E\.?|B\.?Tech/i);
    const yearMatch = eduSection[1].match(/20\d{2}\s*[-–]\s*20\d{2}/);
    const cgpaMatch = eduSection[1].match(/CGPA[:\s]+(\d+\.?\d*)/i);

    education.push({
      degree: degreeMatch ? degreeMatch[0] : "Bachelor of Engineering",
      institution: univMatch ? univMatch[1].trim() : "University",
      year: yearMatch ? yearMatch[0] : "2023-2027",
      field: "Computer Science"
    });
  }

  const projectMatches = [...text.matchAll(/\n([A-Z][A-Za-z\s]+(?:System|Management|Construction))\n◦([◦\s\S]*?)(?=\n[A-Z][A-Za-z\s]+(?:System|Management|Construction)|\nKaran Kumar -|\nSkills\n)/gi)];

  for (const match of projectMatches) {
    let projectName = match[1].trim();
    projectName = projectName.replace(/^Projects\s+/i, '');

    const projectContent = match[2];

    const descriptions = [];
    const technologies = new Set();

    const bulletLines = projectContent.split('\n').filter(line => line.trim().startsWith('◦'));

    for (const bullet of bulletLines) {
      const cleaned = bullet.replace(/^[◦•\-*]\s*/, '').trim();

      if (cleaned.length > 30) {
        descriptions.push(cleaned);
      }

      for (const [tech] of Object.entries(techKeywords)) {
        if (cleaned.toLowerCase().includes(tech.toLowerCase())) {
          technologies.add(tech);
        }
      }
    }

    if (projectName && projectName !== 'Projects') {
      projects.push({
        name: projectName,
        description: descriptions[0] || "",
        technologies: Array.from(technologies)
      });
    }
  }

  const certMatches = text.matchAll(/◦\s*NPTEL\s+Certification\s+in\s+([A-Za-z\s]+)/gi);
  for (const match of certMatches) {
    certifications.push({
      name: `NPTEL Certification in ${match[1].trim()}`,
      issuer: 'NPTEL',
      date: "2023"
    });
  }

  return JSON.stringify({
    skills: skills,
    education: education,
    experience: experience,
    projects: projects,
    certifications: certifications
  });
};

const generateMockSkillAnalysis = (dreamRole, dreamCompany) => {
  return JSON.stringify({
    "matchScore": 65,
    "currentSkills": [
      {"name": "JavaScript", "category": "Programming", "proficiency": "intermediate"},
      {"name": "React", "category": "Framework", "proficiency": "intermediate"},
      {"name": "HTML/CSS", "category": "Frontend", "proficiency": "advanced"}
    ],
    "missingSkills": [
      {"name": "TypeScript", "category": "Programming", "priority": "high", "estimatedLearningTime": "2 months", "importance": "Essential for modern development at " + dreamCompany},
      {"name": "Next.js", "category": "Framework", "priority": "high", "estimatedLearningTime": "1 month", "importance": "Required for " + dreamRole + " positions"},
      {"name": "GraphQL", "category": "API", "priority": "medium", "estimatedLearningTime": "3 weeks", "importance": "Commonly used in modern applications"},
      {"name": "Testing (Jest)", "category": "Testing", "priority": "high", "estimatedLearningTime": "2 weeks", "importance": "Critical for production code"},
      {"name": "Docker", "category": "DevOps", "priority": "medium", "estimatedLearningTime": "1 month", "importance": "Important for deployment"}
    ],
    "requiredSkills": [
      {"name": "TypeScript", "category": "Programming", "description": "Strongly typed JavaScript"},
      {"name": "React/Next.js", "category": "Framework", "description": "Modern frontend frameworks"},
      {"name": "REST APIs", "category": "Backend", "description": "API development"}
    ],
    "recommendedTechnologies": ["Next.js", "TypeScript", "Tailwind CSS", "GraphQL", "PostgreSQL", "Docker"],
    "strengthAreas": ["Frontend Development", "JavaScript Fundamentals", "UI/UX Implementation"],
    "improvementAreas": ["Backend Development", "System Design", "Testing", "DevOps", "TypeScript"]
  });
};

const generateMockRoadmap = (dreamRole, dreamCompany, targetTimeframe) => {
  const months = targetTimeframe === '3months' ? 3 : targetTimeframe === '1year' ? 12 : 6;

  return JSON.stringify({
    "title": dreamRole + " Roadmap for " + dreamCompany,
    "description": "Complete learning path to become a " + dreamRole + " at " + dreamCompany,
    "totalDuration": targetTimeframe.replace('months', ' months').replace('year', ' year'),
    "phases": [
      {
        "phaseNumber": 1,
        "title": "Foundation Phase",
        "duration": "2 months",
        "description": "Build strong fundamentals in TypeScript and modern development",
        "learningObjectives": [
          "Master TypeScript fundamentals",
          "Understand type systems and generics",
          "Learn modern JavaScript ES6+ features"
        ],
        "skills": [
          {
            "name": "TypeScript",
            "why": "Essential for type-safe development at " + dreamCompany,
            "learningTime": "4 weeks",
            "resources": [
              {"type": "video", "title": "TypeScript Complete Course", "url": "#", "description": "Comprehensive TypeScript tutorial"},
              {"type": "documentation", "title": "Official TypeScript Docs", "url": "https://www.typescriptlang.org/docs/", "description": "Official documentation"}
            ]
          },
          {
            "name": "Advanced React Patterns",
            "why": "Required for senior frontend development",
            "learningTime": "3 weeks",
            "resources": [
              {"type": "video", "title": "React Advanced Patterns", "url": "#", "description": "Learn hooks, context, and performance optimization"}
            ]
          }
        ],
        "projects": [
          {
            "name": "TypeScript Task Manager",
            "description": "Build a task management app with TypeScript and React",
            "technologies": ["TypeScript", "React", "Tailwind CSS"],
            "difficulty": "intermediate",
            "estimatedTime": "2 weeks",
            "portfolioValue": "Great for demonstrating TypeScript skills"
          }
        ],
        "milestones": ["Complete TypeScript course", "Build 2 TypeScript projects", "Pass TypeScript certification"]
      },
      {
        "phaseNumber": 2,
        "title": "Framework Mastery",
        "duration": "2 months",
        "description": "Master Next.js and modern frontend frameworks",
        "learningObjectives": [
          "Learn Next.js App Router",
          "Master Server Components",
          "Understand SSR and SSG"
        ],
        "skills": [
          {
            "name": "Next.js",
            "why": "Industry standard for React applications",
            "learningTime": "4 weeks",
            "resources": [
              {"type": "video", "title": "Next.js 14 Complete Guide", "url": "#", "description": "Latest Next.js features"},
              {"type": "documentation", "title": "Next.js Official Docs", "url": "https://nextjs.org/docs", "description": "Official Next.js documentation"}
            ]
          },
          {
            "name": "State Management",
            "why": "Essential for complex applications",
            "learningTime": "2 weeks",
            "resources": [
              {"type": "video", "title": "Redux Toolkit & Zustand", "url": "#", "description": "Modern state management"}
            ]
          }
        ],
        "projects": [
          {
            "name": "E-commerce Platform",
            "description": "Full-featured e-commerce site with Next.js",
            "technologies": ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
            "difficulty": "advanced",
            "estimatedTime": "4 weeks",
            "portfolioValue": "Excellent portfolio project showing full-stack skills"
          }
        ],
        "milestones": ["Deploy Next.js app", "Implement SSR/SSG", "Build full-stack application"]
      },
      {
        "phaseNumber": 3,
        "title": "Advanced Topics",
        "duration": "2 months",
        "description": "Testing, performance, and system design",
        "learningObjectives": [
          "Write comprehensive tests",
          "Optimize application performance",
          "Design scalable systems"
        ],
        "skills": [
          {
            "name": "Testing",
            "why": "Critical for production code quality",
            "learningTime": "3 weeks",
            "resources": [
              {"type": "video", "title": "Jest & React Testing Library", "url": "#", "description": "Complete testing guide"}
            ]
          },
          {
            "name": "System Design",
            "why": "Required for senior positions",
            "learningTime": "4 weeks",
            "resources": [
              {"type": "video", "title": "System Design Fundamentals", "url": "#", "description": "Learn to design scalable systems"}
            ]
          }
        ],
        "projects": [
          {
            "name": "Real-time Collaboration App",
            "description": "Build a real-time app like Notion or Figma",
            "technologies": ["Next.js", "WebSockets", "Redis", "PostgreSQL"],
            "difficulty": "advanced",
            "estimatedTime": "6 weeks",
            "portfolioValue": "Top-tier portfolio project"
          }
        ],
        "milestones": ["Achieve 80%+ test coverage", "Complete system design course", "Build complex full-stack app"]
      }
    ]
  });
};

const generateMockChatResponse = (message, context) => {
  const responses = {
    'what should i learn next': `Based on your profile, I recommend focusing on TypeScript next. It's essential for modern development and will significantly boost your employability. After that, dive into Next.js to build production-ready applications.`,
    'am i ready': `Looking at your current skills, you're about 65% ready for your target role. You have a solid foundation, but you need to strengthen your TypeScript, testing, and system design skills. With 3-6 months of focused learning, you'll be very competitive!`,
    'suggest projects': `Here are some great projects for you:

1. **Full-Stack E-commerce Platform** - Build with Next.js, TypeScript, and PostgreSQL
2. **Real-time Chat Application** - Use WebSockets and Redis
3. **Task Management System** - Similar to Jira, with drag-and-drop
4. **Blog Platform with CMS** - Next.js with MDX support
5. **Weather Dashboard** - API integration with beautiful UI

Start with the task management system - it's a great portfolio piece!`,
    'default': `Great question! ${context.dreamRole ? 'As someone targeting a ' + context.dreamRole + ' role' : 'Based on your profile'}, I'd recommend focusing on building real projects while learning. Theory is important, but hands-on experience is what will set you apart in interviews. What specific area would you like guidance on?`
  };

  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('learn next') || lowerMessage.includes('what should')) {
    return responses['what should i learn next'];
  } else if (lowerMessage.includes('ready') || lowerMessage.includes('am i')) {
    return responses['am i ready'];
  } else if (lowerMessage.includes('project') || lowerMessage.includes('suggest')) {
    return responses['suggest projects'];
  }

  return responses['default'];
};

export const callAnthropicAPI = async (prompt, systemPrompt = '') => {
  console.log('🤖 Using Mock AI (No API Key Required)');

  await new Promise(resolve => setTimeout(resolve, 1000));

  if (prompt.includes('Analyze this resume')) {
    return generateMockResumeAnalysis(prompt);
  }

  if (prompt.includes('skill gap analysis')) {
    const companyMatch = prompt.match(/at (.+?)\./);
    const roleMatch = prompt.match(/role of (.+?) at/);
    const company = companyMatch ? companyMatch[1] : 'Top Tech Company';
    const role = roleMatch ? roleMatch[1] : 'Software Engineer';
    return generateMockSkillAnalysis(role, company);
  }

  if (prompt.includes('learning roadmap')) {
    const companyMatch = prompt.match(/at (.+?)\./);
    const roleMatch = prompt.match(/becoming a (.+?) at/);
    const timeframeMatch = prompt.match(/Target Timeframe: (.+)/);
    const company = companyMatch ? companyMatch[1] : 'Top Tech Company';
    const role = roleMatch ? roleMatch[1] : 'Software Engineer';
    const timeframe = timeframeMatch ? timeframeMatch[1] : '6months';
    return generateMockRoadmap(role, company, timeframe);
  }

  if (systemPrompt.includes('Career Coach')) {
    const messageMatch = prompt.match(/User's Latest Message: (.+)/);
    const message = messageMatch ? messageMatch[1] : prompt;
    const context = { dreamRole: 'Frontend Developer', dreamCompany: 'Google' };
    return generateMockChatResponse(message, context);
  }

  return JSON.stringify({ message: "Mock AI response generated successfully" });
};

export const extractJSON = (text) => {
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch (e) {
      console.error('JSON parse error:', e);
      return null;
    }
  }
  return null;
};
