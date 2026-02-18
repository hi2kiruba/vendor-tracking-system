// API Types
export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  skills: string[];
  status: 'HOT' | 'WARM' | 'COLD' | 'DNC';
  location: string;
  experience: number;
  currentCompany?: string;
  currentTitle?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  lastContact?: string;
  nextFollowUp?: string;
}

export interface Interaction {
  id: string;
  candidateId: string;
  type: 'CALL' | 'EMAIL' | 'MEETING' | 'NOTE';
  outcome?: string;
  notes: string;
  date: string;
  nextFollowUp?: string;
}

export interface Submission {
  id: string;
  candidateId: string;
  jobTitle: string;
  company: string;
  status: 'SUBMITTED' | 'INTERVIEWING' | 'OFFERED' | 'REJECTED' | 'HIRED';
  submittedAt: string;
  notes?: string;
}

export interface DashboardMetrics {
  totalCandidates: number;
  hotCandidates: number;
  followupsToday: number;
  submissionsThisMonth: number;
}