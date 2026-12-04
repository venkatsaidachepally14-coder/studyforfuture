export type EducationLevel =
  | 'Class 10'
  | 'Class 11-12'
  | 'Undergraduate (B.Tech / B.E.)'
  | 'Undergraduate (B.Com / BBA / B.A. / B.Sc.)'
  | 'Postgraduate / Diploma';

export type LearningStyle =
  | 'Project-Based & Hands-On'
  | 'Visual & Interactive'
  | 'Structured Reading & Case Studies'
  | 'Video & Guided Courses';

export type ModuleStatus = 'not_started' | 'in_progress' | 'completed';
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface StudentProfile {
  id: string;
  name: string;
  educationLevel: EducationLevel;
  currentQualification: string;
  academicStream: string;
  interests: string[];
  existingSkills: string[];
  careerGoals: string;
  preferredLearningStyle: LearningStyle;
  updatedAt: string;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  category: string;
  fitScore: number;
  summary: string;
  whyItMatches: string;
  requiredQualifications: string[];
  technicalSkills: string[];
  softSkills: string[];
  careerOpportunities: string[];
  entrySalaryRange: string;
  timeToReadiness: string;
  nextMilestone: string;
}

export interface LearningResource {
  title: string;
  provider: string;
  url: string;
  type: 'Course' | 'Documentation' | 'Practice' | 'Video' | 'Guide';
}

export interface RoadmapModule {
  id: string;
  level: DifficultyLevel;
  title: string;
  description: string;
  skillsToLearn: string[];
  weeklyGoal: string;
  estimatedDuration: string;
  resources: LearningResource[];
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  technologies: string[];
  skillsGained: string[];
  estimatedTime: string;
  implementationSteps: string[];
}

export interface WeeklyGoalItem {
  id: string;
  title: string;
  category: 'Learning' | 'Project' | 'Career Prep';
  completed: boolean;
}

export interface GeneratedCareerPlan {
  source: 'gemini' | 'rule-engine';
  sourceNote?: string;
  headline: string;
  advisorSummary: string;
  recommendations: CareerRecommendation[];
  selectedCareerId: string;
  roadmap: RoadmapModule[];
  projects: ProjectRecommendation[];
  weeklyGoals: WeeklyGoalItem[];
  generatedAt: string;
}

export type OpportunityCategory =
  | 'Internship'
  | 'Entry-Level Job'
  | 'Hackathon'
  | 'Scholarship'
  | 'Career Event';

export interface OpportunityItem {
  id: string;
  title: string;
  organization: string;
  category: OpportunityCategory;
  tracks: string[];
  location: string;
  deadlineOrTiming: string;
  description: string;
  eligibility: string;
  url: string;
  urlLabel: string;
  listingType: 'Verified Platform Portal' | 'Sample Listing (Demo)';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  responseMode?: 'gemini' | 'demo-fallback';
  fallbackReason?: string;
}

export interface ResumeChecklistItem {
  id: string;
  section: string;
  label: string;
  tip: string;
}

export interface InterviewQuestion {
  id: string;
  type: 'Technical' | 'HR & Behavioral';
  track: 'general' | 'class10' | 'tech' | 'finance';
  question: string;
  keyPoints: string[];
  sampleAnswer: string;
}

export interface WorkspaceProgress {
  moduleStatuses: Record<string, ModuleStatus>;
  completedProjectSteps: Record<string, number[]>;
  completedChecklistIds: string[];
  savedOpportunityIds: string[];
  weeklyGoals: WeeklyGoalItem[];
}
