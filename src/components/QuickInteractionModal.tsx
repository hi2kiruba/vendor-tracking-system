import React, { useState } from 'react';
import { interactionApi } from '../services/api';

interface QuickInteractionModalProps {
  candidateId: string;
  candidateName: string;
  isOpen: boolean;
  onClose: () => void;
  onInteractionAdded: () => void;
}

const QuickInteractionModal: React.FC<QuickInteractionModalProps> = ({
  candidateId,
  candidateName,
  isOpen,
  onClose,
  onInteractionAdded,
}) => {
  const [formData, setFormData] = useState({
    type: 'CALL' as 'CALL' | 'EMAIL' | 'MEETING' | 'NOTE',
    outcome: '',
    notes: '',
    nextFollowUp: '',
  });
  const [saving, setSaving] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.notes.trim()) {
      alert('Notes are required');
      return;
    }

    setSaving(true);
    try {
      await interactionApi.addInteraction({
        candidateId,
        type: formData.type,
        outcome: formData.outcome || undefined,
        notes: formData.notes,
        date: new Date().toISOString(),
        nextFollowUp: formData.nextFollowUp || undefined,
      });

      onInteractionAdded();
      onClose();
      setFormData({
        type: 'CALL',
        outcome: '',
        notes: '',
        nextFollowUp: '',
      });
    } catch (error) {
      console.error('Failed to add interaction:', error);
      alert('Failed to add interaction');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <div className="mt-3">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Quick Interaction - {candidateName}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Interaction Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="CALL">Call</option>
                <option value="EMAIL">Email</option>
                <option value="MEETING">Meeting</option>
                <option value="NOTE">Note</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Outcome
              </label>
              <input
                type="text"
                name="outcome"
                value={formData.outcome}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Positive response, Voicemail left"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes *
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Details about the interaction"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Next Follow-up Date
              </label>
              <input
                type="datetime-local"
                name="nextFollowUp"
                value={formData.nextFollowUp}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? 'Saving...' : 'Add Interaction'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuickInteractionModal;