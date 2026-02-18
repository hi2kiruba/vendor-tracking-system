import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { candidateApi, interactionApi, submissionApi } from '../services/api';
import type { Candidate, Interaction, Submission } from '../services/types';
import QuickInteractionModal from '../components/QuickInteractionModal';

const CandidateDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showInteractionModal, setShowInteractionModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCandidateData(id);
    }
  }, [id]);

  const fetchCandidateData = async (candidateId: string) => {
    setLoading(true);
    try {
      const [candidateData, interactionsData, submissionsData] = await Promise.all([
        candidateApi.getCandidate(candidateId),
        interactionApi.getInteractions(candidateId),
        submissionApi.getSubmissions(candidateId),
      ]);

      setCandidate(candidateData);
      setInteractions(interactionsData);
      setSubmissions(submissionsData);
    } catch (error) {
      console.error('Failed to fetch candidate data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      HOT: 'bg-green-100 text-green-800',
      WARM: 'bg-yellow-100 text-yellow-800',
      COLD: 'bg-gray-100 text-gray-800',
      DNC: 'bg-red-100 text-red-800',
    };
    return statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800';
  };

  const getInteractionTypeColor = (type: string) => {
    const colors = {
      CALL: 'bg-blue-100 text-blue-800',
      EMAIL: 'bg-green-100 text-green-800',
      MEETING: 'bg-purple-100 text-purple-800',
      NOTE: 'bg-gray-100 text-gray-800',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getSubmissionStatusColor = (status: string) => {
    const colors = {
      SUBMITTED: 'bg-yellow-100 text-yellow-800',
      INTERVIEWING: 'bg-blue-100 text-blue-800',
      OFFERED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800',
      HIRED: 'bg-indigo-100 text-indigo-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleInteractionAdded = async () => {
    if (id) {
      // Refresh interactions
      const interactionsData = await interactionApi.getInteractions(id);
      setInteractions(interactionsData);

      // Refresh candidate data in case follow-up was updated
      const candidateData = await candidateApi.getCandidate(id);
      setCandidate(candidateData);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!candidate) {
    return <div className="text-center text-red-500">Candidate not found</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-3xl font-bold">{candidate.name}</h2>
          <p className="text-gray-600 mt-1">
            {candidate.currentTitle} at {candidate.currentCompany}
          </p>
        </div>
        <div className="flex space-x-3">
          <Link
            to={`/candidates/${candidate.id}/edit`}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Edit
          </Link>
          <button
            onClick={() => setShowInteractionModal(true)}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
          >
            Quick Interaction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Section */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Profile</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${getStatusBadge(candidate.status)}`}>
                  {candidate.status}
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Contact</label>
                <p className="text-sm text-gray-900 mt-1">{candidate.phone}</p>
                <p className="text-sm text-gray-900">{candidate.email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <p className="text-sm text-gray-900 mt-1">{candidate.location}</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Experience</label>
                <p className="text-sm text-gray-900 mt-1">{candidate.experience} years</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Skills</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {candidate.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {candidate.notes && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Notes</label>
                  <p className="text-sm text-gray-900 mt-1">{candidate.notes}</p>
                </div>
              )}

              <div className="pt-4 border-t">
                <div className="text-xs text-gray-500">
                  <p>Created: {formatDate(candidate.createdAt)}</p>
                  <p>Last updated: {formatDate(candidate.updatedAt)}</p>
                  {candidate.lastContact && (
                    <p>Last contact: {formatDate(candidate.lastContact)}</p>
                  )}
                  {candidate.nextFollowUp && (
                    <p>Next follow-up: {formatDate(candidate.nextFollowUp)}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Interaction History */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Interaction History</h3>

            {interactions.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No interactions recorded yet</p>
            ) : (
              <div className="space-y-4">
                {interactions.map((interaction) => (
                  <div key={interaction.id} className="border-l-4 border-blue-500 pl-4 py-2">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getInteractionTypeColor(interaction.type)}`}>
                          {interaction.type}
                        </span>
                        {interaction.outcome && (
                          <span className="text-sm text-gray-600">{interaction.outcome}</span>
                        )}
                      </div>
                      <span className="text-sm text-gray-500">{formatDate(interaction.date)}</span>
                    </div>
                    <p className="text-sm text-gray-900">{interaction.notes}</p>
                    {interaction.nextFollowUp && (
                      <p className="text-xs text-gray-500 mt-1">
                        Next follow-up: {formatDate(interaction.nextFollowUp)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submissions */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Submissions</h3>

            {submissions.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No submissions recorded yet</p>
            ) : (
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div key={submission.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{submission.jobTitle}</h4>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getSubmissionStatusColor(submission.status)}`}>
                        {submission.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{submission.company}</p>
                    <p className="text-xs text-gray-500">Submitted: {formatDate(submission.submittedAt)}</p>
                    {submission.notes && (
                      <p className="text-sm text-gray-900 mt-2">{submission.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Interaction Modal */}
      {candidate && (
        <QuickInteractionModal
          candidateId={candidate.id}
          candidateName={candidate.name}
          isOpen={showInteractionModal}
          onClose={() => setShowInteractionModal(false)}
          onInteractionAdded={handleInteractionAdded}
        />
      )}
    </div>
  );
};

export default CandidateDetail;