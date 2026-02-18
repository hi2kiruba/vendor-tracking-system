import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { candidateApi } from '../services/api';
import type { Candidate } from '../services/types';

const FollowUpToday: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFollowUps = async () => {
      setLoading(true);
      try {
        // Get all candidates and filter for those with follow-ups today
        const response = await candidateApi.getCandidates();
        const today = new Date().toISOString().split('T')[0];

        const followUpCandidates = response.data.filter(candidate => {
          if (!candidate.nextFollowUp) return false;
          const followUpDate = new Date(candidate.nextFollowUp).toISOString().split('T')[0];
          return followUpDate === today;
        });

        setCandidates(followUpCandidates);
      } catch (error) {
        console.error('Failed to fetch follow-ups:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFollowUps();
  }, []);

  const getStatusBadge = (status: string) => {
    const statusClasses = {
      HOT: 'bg-green-100 text-green-800',
      WARM: 'bg-yellow-100 text-yellow-800',
      COLD: 'bg-gray-100 text-gray-800',
      DNC: 'bg-red-100 text-red-800',
    };
    return statusClasses[status as keyof typeof statusClasses] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Follow-ups Today</h2>
        <span className="text-lg text-gray-600">
          {candidates.length} candidate{candidates.length !== 1 ? 's' : ''} to follow up with
        </span>
      </div>

      {candidates.length === 0 ? (
        <div className="bg-white p-8 rounded-lg shadow-md text-center">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">All caught up!</h3>
          <p className="text-gray-500">No follow-ups scheduled for today.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{candidate.name}</h3>
                    <p className="text-sm text-gray-500">{candidate.currentTitle} at {candidate.currentCompany}</p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(candidate.status)}`}>
                    {candidate.status}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Last contact</p>
                  <p className="text-sm font-medium">
                    {candidate.lastContact ? formatDate(candidate.lastContact) : 'Never'}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-sm font-medium">{candidate.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-sm font-medium">{candidate.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="text-sm font-medium">{candidate.location}</p>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Link
                    to={`/candidates/${candidate.id}`}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    View Profile
                  </Link>
                  <button className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Quick Call
                  </button>
                </div>
              </div>

              {candidate.notes && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Notes:</span> {candidate.notes}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FollowUpToday;