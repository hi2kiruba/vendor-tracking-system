import axios from 'axios';
import type { Candidate, Interaction, Submission, DashboardMetrics } from './types';
import { mockCandidates, mockInteractions, mockSubmissions, mockDashboardMetrics } from './mockData';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 10000,
});

// Mock API functions (replace with real API calls later)
export const candidateApi = {
  // Get all candidates with optional filters
  getCandidates: async (params?: {
    search?: string;
    status?: string;
    page?: number;
    size?: number;
  }): Promise<{ data: Candidate[]; total: number }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    let filteredCandidates = [...mockCandidates];

    // Apply search filter
    if (params?.search) {
      const searchLower = params.search.toLowerCase();
      filteredCandidates = filteredCandidates.filter(candidate =>
        candidate.name.toLowerCase().includes(searchLower) ||
        candidate.email.toLowerCase().includes(searchLower) ||
        candidate.phone.includes(searchLower) ||
        candidate.skills.some(skill => skill.toLowerCase().includes(searchLower))
      );
    }

    // Apply status filter
    if (params?.status && params.status !== 'ALL') {
      filteredCandidates = filteredCandidates.filter(candidate =>
        candidate.status === params.status
      );
    }

    // Apply pagination
    const page = params?.page || 0;
    const size = params?.size || 10;
    const startIndex = page * size;
    const paginatedCandidates = filteredCandidates.slice(startIndex, startIndex + size);

    return {
      data: paginatedCandidates,
      total: filteredCandidates.length,
    };
  },

  // Get candidate by ID
  getCandidate: async (id: string): Promise<Candidate> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const candidate = mockCandidates.find(c => c.id === id);
    if (!candidate) {
      throw new Error('Candidate not found');
    }
    return candidate;
  },

  // Create new candidate
  createCandidate: async (candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>): Promise<Candidate> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newCandidate: Candidate = {
      ...candidate,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockCandidates.push(newCandidate);
    return newCandidate;
  },

  // Update candidate
  updateCandidate: async (id: string, updates: Partial<Candidate>): Promise<Candidate> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const index = mockCandidates.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Candidate not found');
    }
    mockCandidates[index] = {
      ...mockCandidates[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return mockCandidates[index];
  },

  // Delete candidate
  deleteCandidate: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const index = mockCandidates.findIndex(c => c.id === id);
    if (index === -1) {
      throw new Error('Candidate not found');
    }
    mockCandidates.splice(index, 1);
  },
};

export const interactionApi = {
  // Get interactions for a candidate
  getInteractions: async (candidateId: string): Promise<Interaction[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockInteractions.filter(i => i.candidateId === candidateId);
  },

  // Add new interaction
  addInteraction: async (interaction: Omit<Interaction, 'id'>): Promise<Interaction> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newInteraction: Interaction = {
      ...interaction,
      id: Date.now().toString(),
    };
    mockInteractions.push(newInteraction);
    return newInteraction;
  },
};

export const submissionApi = {
  // Get submissions for a candidate
  getSubmissions: async (candidateId: string): Promise<Submission[]> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockSubmissions.filter(s => s.candidateId === candidateId);
  },

  // Add new submission
  addSubmission: async (submission: Omit<Submission, 'id'>): Promise<Submission> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newSubmission: Submission = {
      ...submission,
      id: Date.now().toString(),
    };
    mockSubmissions.push(newSubmission);
    return newSubmission;
  },
};

export const dashboardApi = {
  // Get dashboard metrics
  getMetrics: async (): Promise<DashboardMetrics> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockDashboardMetrics;
  },
};

export default api;