import React from 'react';
import { TrendingUp, TrendingDown, Users, MapPin, Calendar, Clock, Award, AlertCircle } from 'lucide-react';
import { Report, DashboardStats } from '../types';

interface AnalyticsProps {
  reports: Report[];
  stats: DashboardStats;
}

const Analytics: React.FC<AnalyticsProps> = ({ reports, stats }) => {
  // Calculate additional analytics
  const categoryStats = reports.reduce((acc, report) => {
    acc[report.category] = (acc[report.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const priorityStats = reports.reduce((acc, report) => {
    acc[report.priority] = (acc[report.priority] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const monthlyReports = reports.reduce((acc, report) => {
    const month = new Date(report.createdAt).toLocaleDateString('en-US', { month: 'short' });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topLocations = Object.entries(
    reports.reduce((acc, report) => {
      const location = report.location.split(' ')[0]; // Get first part of location
      acc[location] = (acc[location] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  )
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const completionRate = ((stats.completedReports / stats.totalReports) * 100).toFixed(1);
  const avgUpvotes = (reports.reduce((sum, report) => sum + report.upvotes, 0) / reports.length).toFixed(1);

  const MetricCard = ({ title, value, change, icon: Icon, color, subtitle }: any) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${color.bg}`}>
          <Icon className={`h-6 w-6 ${color.text}`} />
        </div>
        {change && (
          <div className={`flex items-center space-x-1 text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {change > 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-gray-600 mb-1">{title}</h3>
      <p className={`text-3xl font-bold ${color.text} mb-1`}>{value}</p>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
  );

  const CategoryChart = () => (
    <div className="space-y-3">
      {Object.entries(categoryStats)
        .sort(([, a], [, b]) => b - a)
        .map(([category, count]) => {
          const percentage = ((count / reports.length) * 100).toFixed(1);
          const categoryIcons = {
            infrastructure: '🛣️',
            utilities: '💡',
            sanitation: '🗑️',
            safety: '⚠️',
            environment: '🌿'
          };
          
          return (
            <div key={category} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{categoryIcons[category as keyof typeof categoryIcons]}</span>
                <span className="font-medium capitalize text-gray-900">{category}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-600 w-12">{count}</span>
              </div>
            </div>
          );
        })}
    </div>
  );

  const PriorityChart = () => (
    <div className="space-y-3">
      {Object.entries(priorityStats)
        .sort(([, a], [, b]) => b - a)
        .map(([priority, count]) => {
          const percentage = ((count / reports.length) * 100).toFixed(1);
          const priorityColors = {
            critical: 'bg-red-600',
            high: 'bg-orange-600',
            medium: 'bg-yellow-600',
            low: 'bg-green-600'
          };
          
          return (
            <div key={priority} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${priorityColors[priority as keyof typeof priorityColors]}`}></div>
                <span className="font-medium capitalize text-gray-900">{priority}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${priorityColors[priority as keyof typeof priorityColors]}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-600 w-12">{count}</span>
              </div>
            </div>
          );
        })}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
        <p className="text-gray-600">Insights and performance metrics for civic issue management</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Completion Rate"
          value={`${completionRate}%`}
          change={12}
          icon={Award}
          color={{ bg: 'bg-green-100', text: 'text-green-600' }}
          subtitle="This month"
        />
        
        <MetricCard
          title="Avg. Resolution Time"
          value={`${stats.averageResolutionTime} days`}
          change={-8}
          icon={Clock}
          color={{ bg: 'bg-blue-100', text: 'text-blue-600' }}
          subtitle="Improved from last month"
        />
        
        <MetricCard
          title="Citizen Engagement"
          value={avgUpvotes}
          change={15}
          icon={Users}
          color={{ bg: 'bg-purple-100', text: 'text-purple-600' }}
          subtitle="Avg. upvotes per report"
        />
        
        <MetricCard
          title="Active Issues"
          value={stats.pendingReports + (reports.filter(r => r.status === 'in-progress').length)}
          icon={AlertCircle}
          color={{ bg: 'bg-orange-100', text: 'text-orange-600' }}
          subtitle="Requires attention"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Reports by Category */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Reports by Category</h2>
          <CategoryChart />
        </div>

        {/* Reports by Priority */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Reports by Priority</h2>
          <PriorityChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Locations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <MapPin className="h-5 w-5 mr-2" />
            Top Problem Areas
          </h2>
          <div className="space-y-4">
            {topLocations.map(([location, count], index) => (
              <div key={location} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-900">{location}</span>
                </div>
                <span className="text-sm font-medium text-gray-600">{count} reports</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Monthly Report Trends
          </h2>
          <div className="space-y-4">
            {Object.entries(monthlyReports)
              .slice(-6)
              .map(([month, count]) => {
                const maxCount = Math.max(...Object.values(monthlyReports));
                const percentage = ((count / maxCount) * 100).toFixed(0);
                
                return (
                  <div key={month} className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 w-12">{month}</span>
                    <div className="flex items-center space-x-3 flex-1 ml-4">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-600 w-8">{count}</span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;