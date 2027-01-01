// This file provides context about the portfolio for the AI chatbot.
// It only repeats what the site already shows.

import {
  about,
  atAGlance,
  certificationsData,
  educationData,
  email,
  experienceData,
  highlights,
  strengths,
  projectsData,
  skillsData,
  socialLinks,
} from '@/lib/data';

const fullPortfolio = {
  about,
  atAGlance,
  highlights,
  strengths,
  experience: experienceData,
  projects: projectsData.map((p) => ({ title: p.title, result: p.metric, description: p.summary, tags: p.tags, github: p.githubUrl })),
  skills: skillsData,
  education: educationData,
  certifications: certificationsData.map((c) => ({ title: c.title, issuer: c.issuer })),
  contact: { email, links: socialLinks },
};

// Convert the JSON object to a string format that's easy for the LLM to parse.
export const portfolioContext = JSON.stringify(fullPortfolio, null, 2);
