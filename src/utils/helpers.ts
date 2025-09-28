import { Report } from '../types';

export const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'critical':
      return 'bg-red-100 text-red-800';
    case 'high':
      return 'bg-orange-100 text-orange-800';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800';
    case 'low':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800';
    case 'in-progress':
      return 'bg-blue-100 text-blue-800';
    case 'pending':
      return 'bg-yellow-100 text-yellow-800';
    case 'rejected':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export const getCategoryIcon = (category: string): string => {
  switch (category) {
    case 'infrastructure':
      return '🛣️';
    case 'utilities':
      return '💡';
    case 'sanitation':
      return '🗑️';
    case 'safety':
      return '⚠️';
    case 'environment':
      return '🌿';
    default:
      return '📋';
  }
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export const exportToCSV = (reports: Report[]): void => {
  const headers = [
    'ID', 'Title', 'Category', 'Status', 'Priority', 'Upvotes', 
    'Location', 'Created Date', 'Assigned To', 'Reporter Name'
  ];
  
  const csvContent = [
    headers.join(','),
    ...reports.map(report => [
      report.id,
      `"${report.title}"`,
      report.category,
      report.status,
      report.priority,
      report.upvotes,
      `"${report.location}"`,
      report.createdAt.toISOString().split('T')[0],
      report.assignedTo?.name || 'Unassigned',
      report.reportedBy.name
    ].join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `civic-reports-${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};