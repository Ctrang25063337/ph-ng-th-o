export type PageRoute =
  | 'cover'
  | 'home'
  | 'projects'
  | 'project-detail'
  | 'reflection';

export interface ProfileData {
  name: string;
  studentId: string;
  major: string;
  universityShort: string;
  universityFull: string;
  courseName: string;
  courseCode: string;
  classCode: string;
  sealChar: string;
  portraitUrl?: string;
  welcomeLead: string;
  aboutParagraph: string;
  learningGoalsIntro: string;
  learningGoals: string[];
  longTermDirection: string;
  portfolioPurposeParagraph: string;
}

export interface StepLink {
  id: string;
  label: string;
  url: string;
}

export interface StepTable {
  headers: string[];
  rows: string[][];
}

export interface EvidenceImage {
  src: string;
  caption?: string;
  layout?: 'wide' | 'portrait' | 'compact';
}

export interface PracticeStep {
  id: string;
  number: string;
  title: string;
  description: string;
  table?: StepTable;
  tableNote?: string;
  references?: string[];
  evidenceImage?: string;
  evidenceCaption?: string;
  evidenceImages?: EvidenceImage[];
  links?: StepLink[];
}

export type ProjectArtKey =
  | 'files'
  | 'search'
  | 'prompt'
  | 'collab'
  | 'media'
  | 'ethics';

export interface ProjectItem {
  id: string;
  week: number;
  code: string;
  shortNavTitle: string;
  shortCategory: string;
  title: string;
  subtitle: string;
  artKey: ProjectArtKey;
  coverCaption?: string;
  objectives: string[];
  steps: PracticeStep[];
  conclusion: string;
  toolsUsed: string[];
  reportPdfUrl?: string;
  reportPdfName?: string;
  docLink?: string;
  docLinkLabel?: string;
}

export interface SkillInsight {
  id: string;
  weekCode: string;
  skill: string;
  insight: string;
}

export interface ChallengeItem {
  id: string;
  challenge: string;
  solution: string;
}

export interface ReflectionData {
  experienceParagraphs: string[];
  favoriteHighlightTitle: string;
  favoriteHighlightBody: string;
  keySkills: SkillInsight[];
  challenges: ChallengeItem[];
  futureDirection: string;
}

export interface ToolItem {
  name: string;
  projectId: string;
  weekCode: string;
}

export interface RadarMetric {
  labelLines: string[];
  value: number;
  weekCode: string;
  projectId: string;
  description: string;
}

export interface AcademicBarMetric {
  label: string;
  value: number;
  barClass: string;
  note: string;
}
