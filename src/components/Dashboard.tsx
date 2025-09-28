import React, { useState } from 'react';
import { ArrowUpRight, Calendar, MapPin, MessageSquare, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Report, DashboardStats } from '../types';
import { getPriorityColor, getStatusColor, getCategoryIcon, formatDate } from '../utils/helpers';

interface DashboardProps {
  reports: Report[];
  stats: DashboardStats;
  onReportClick: (reportId: string) => void;
  onStatusUpdate: (reportId: string, status: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ reports, stats, onReportClick, onStatusUpdate }) => {
  const [filter, setFilter] = useState<string | null>(null); // New state to store current filter

  const filteredReports = reports
    .filter((report) => {
      if (!filter) return true; // no filter -> show all
      if (filter === 'high-priority') return report.priority === 'high';
      return report.status === filter;
    })
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const StatCard = ({ title, value, subtitle, icon: Icon, color, filterKey }: any) => (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer ${
        filter === filterKey ? 'ring-2 ring-blue-400' : ''
      }`}
      onClick={() => setFilter(filter === filterKey ? null : filterKey)}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-3xl font-bold ${color} mt-2`}>{value}</p>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-full ${color.includes('blue') ? 'bg-blue-100' : 
          color.includes('green') ? 'bg-green-100' : 
          color.includes('yellow') ? 'bg-yellow-100' : 'bg-red-100'}`}>
          <Icon className={`h-6 w-6 ${color}`} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Reports"
          value={stats.totalReports}
          icon={Calendar}
          color="text-blue-600"
          filterKey={null} // clicking shows all
        />
        <StatCard
          title="Pending"
          value={stats.pendingReports}
          icon={Clock}
          color="text-yellow-600"
          filterKey="pending"
        />
        <StatCard
          title="Completed"
          value={stats.completedReports}
          icon={CheckCircle}
          color="text-green-600"
          filterKey="completed"
        />
        <StatCard
          title="High Priority"
          value={stats.highPriorityReports}
          icon={AlertTriangle}
          color="text-red-600"
          filterKey="high-priority"
        />
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Recent Reports</h2>
          <p className="text-sm text-gray-600 mt-1">Latest citizen submissions requiring attention</p>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredReports.length === 0 && (
            <div className="p-6 text-gray-500 text-sm">No reports to display</div>
          )}
          {filteredReports.map((report) => (
            <div
              key={report.id}
              className="p-6 hover:bg-gray-50 transition-colors duration-150 cursor-pointer"
              onClick={() => onReportClick(report.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Report Image */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">{getCategoryIcon(report.category)}</span>
                    </div>
                  </div>

                  {/* Report Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-medium text-gray-900 truncate pr-2">
                        {report.title}
                      </h3>
                      <div className="flex items-center space-x-2 ml-4">
                        <ArrowUpRight className="h-4 w-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-600">{report.upvotes}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{report.description}</p>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{report.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(report.createdAt)}</span>
                      </div>
                      {report.comments.length > 0 && (
                        <div className="flex items-center space-x-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{report.comments.length} comments</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status and Priority Tags */}
                <div className="flex flex-col space-y-2 ml-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(report.priority)}`}>
                    {report.priority.charAt(0).toUpperCase() + report.priority.slice(1)}
                  </span>
                  
                  <select
                    value={report.status}
                    onChange={(e) => {
                      e.stopPropagation();
                      onStatusUpdate(report.id, e.target.value);
                    }}
                    className={`text-xs font-medium px-2.5 py-1 rounded-full border-0 cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${getStatusColor(report.status)}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
