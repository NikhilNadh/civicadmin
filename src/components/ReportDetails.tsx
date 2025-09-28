import React, { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, User, MessageSquare, ArrowUpRight, Clock, CreditCard as Edit, Save } from 'lucide-react';
import { Report } from '../types';
import { getPriorityColor, getStatusColor, getCategoryIcon, formatDate } from '../utils/helpers';

interface ReportDetailsProps {
  report: Report;
  onBack: () => void;
  onStatusUpdate: (reportId: string, status: string) => void;
  onPriorityUpdate: (reportId: string, priority: string) => void;
  onAddComment: (reportId: string, comment: string) => void;
}

const ReportDetails: React.FC<ReportDetailsProps> = ({ 
  report, 
  onBack, 
  onStatusUpdate, 
  onPriorityUpdate,
  onAddComment 
}) => {
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const handleAddComment = () => {
    if (newComment.trim()) {
      onAddComment(report.id, newComment.trim());
      setNewComment('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Dashboard
        </button>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{getCategoryIcon(report.category)}</div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{report.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{report.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(report.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ArrowUpRight className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">{report.upvotes} upvotes</span>
                  </div>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="flex items-center space-x-2 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              {isEditing ? <Save className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
              <span>{isEditing ? 'Save' : 'Edit'}</span>
            </button>
          </div>

          {/* Status and Priority Controls */}
          <div className="flex items-center space-x-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={report.status}
                onChange={(e) => onStatusUpdate(report.id, e.target.value)}
                disabled={!isEditing}
                className={`px-3 py-2 rounded-lg text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  getStatusColor(report.status)
                } ${!isEditing ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                value={report.priority}
                onChange={(e) => onPriorityUpdate(report.id, e.target.value)}
                disabled={!isEditing}
                className={`px-3 py-2 rounded-lg text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  getPriorityColor(report.priority)
                } ${!isEditing ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">{report.description}</p>
          </div>

          {/* Images */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Images</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <span className="text-4xl mb-2 block">{getCategoryIcon(report.category)}</span>
                  <span className="text-sm">No image available</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Comments & Updates</h2>
            
            <div className="space-y-4 mb-6">
              {report.comments.length > 0 ? (
                report.comments.map((comment) => (
                  <div key={comment.id} className="border-l-4 border-blue-200 pl-4 py-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium text-gray-900">{comment.author}</span>
                      <span className="text-sm text-gray-500">{formatDate(comment.timestamp)}</span>
                      {comment.isInternal && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                          Internal
                        </span>
                      )}
                    </div>
                    <p className="text-gray-700">{comment.text}</p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">No comments yet</p>
              )}
            </div>

            {/* Add Comment */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex space-x-3">
                <div className="flex-1">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment or update..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    rows={3}
                  />
                </div>
                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Comment</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Reporter Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <User className="h-5 w-5 mr-2" />
              Reporter Information
            </h3>
            <div className="space-y-3">
              <div>
                <span className="text-sm font-medium text-gray-600">Name:</span>
                <p className="text-gray-900">{report.reportedBy.name}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-600">Email:</span>
                <p className="text-gray-900">{report.reportedBy.email}</p>
              </div>
              <div>
                <span className="text-sm font-medium text-gray-600">Phone:</span>
                <p className="text-gray-900">{report.reportedBy.phone}</p>
              </div>
            </div>
          </div>

          {/* Assignment */}
          {report.assignedTo && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned To</h3>
              <div className="space-y-2">
                <p className="font-medium text-gray-900">{report.assignedTo.name}</p>
                <p className="text-sm text-gray-600">{report.assignedTo.department}</p>
              </div>
            </div>
          )}

          {/* Action History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Action History
            </h3>
            <div className="space-y-3">
              {report.actionHistory.map((action) => (
                <div key={action.id} className="text-sm">
                  <p className="font-medium text-gray-900">{action.action}</p>
                  <p className="text-gray-600">by {action.performedBy}</p>
                  <p className="text-gray-500">{formatDate(action.timestamp)}</p>
                  {action.details && (
                    <p className="text-gray-700 mt-1">{action.details}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportDetails;