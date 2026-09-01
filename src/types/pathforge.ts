export type Difficulty = string;

export interface Resource {
  title: string;
  url: string;
}

export interface RoadmapNode {
  order: number;
  skill: string;
  why_important: string;
  estimated_time: string;
  difficulty: Difficulty;
  resources: Resource[];
}

export interface CareerRoadmap {
  career: string;
  roadmap: RoadmapNode[];
}

export interface ReverseItem {
  name: string;
  why_needed: string;
  difficulty: Difficulty;
  estimated_time: string;
}

export interface ReverseCategory {
  order: number;
  category: string;
  items: ReverseItem[];
}

export interface ReverseRoadmap {
  product_idea: string;
  overview: string;
  relevance_score: number;
  relevance_verdict: string;
  relevance_reasoning: string;
  practical_recommendations: string[];
  skills_and_tech: ReverseCategory[];
  learning_sequence: string[];
  total_estimated_time: string;
  overall_difficulty: string;
}

export interface StackChoice {
  suggested_technologies: string[];
  reasoning: string;
}

export interface ProjectApi {
  name: string;
  purpose: string;
}

export interface ExecutionStep {
  step: number;
  title: string;
  details: string;
  estimated_duration: string;
}

export interface AiModelRecommendation {
  name: string;
  provider: string;
  use_case: string;
  why_this_model: string;
  cost_note: string;
}

export interface ProjectBreakdown {
  project_name: string;
  description: string;
  frontend: StackChoice;
  backend: StackChoice;
  database: StackChoice;
  apis: ProjectApi[];
  required_skills: string[];
  execution_plan: ExecutionStep[];
  total_estimated_duration: string;
  requires_ai: boolean;
  ai_models: AiModelRecommendation[];
}