export interface Job {
  job_id: string;
  title: string;
  industry: string;
  summary: string;
  match_score: number;
  company?: string;
}

export const mockJobs: Job[] = [
  {
    job_id: "j01",
    title: "Data Analyst",
    industry: "Finance",
    summary: "Analyzes business metrics and builds dashboards to drive strategic decisions.",
    match_score: 0.87,
    company: "FinTech Solutions"
  },
  {
    job_id: "j02",
    title: "AI Product Associate",
    industry: "Tech",
    summary: "Bridges AI research and product deployment, working with engineering teams.",
    match_score: 0.73,
    company: "TechVision AI"
  },
  {
    job_id: "j03",
    title: "Consulting Trainee",
    industry: "Business",
    summary: "Assists consultants with strategic projects and client deliverables.",
    match_score: 0.65,
    company: "Global Strategy Group"
  }
];

export type JobFeedback = 'apply' | 'save' | 'dislike';

export interface JobWithFeedback extends Job {
  feedback?: JobFeedback;
}
