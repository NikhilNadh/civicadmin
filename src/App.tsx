import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ReportDetails from './components/ReportDetails';
import History from './components/History';
import Analytics from './components/Analytics';
import Profile from './components/Profile';
import Login from './components/Login';
import { mockReports, mockAdmin, mockStats } from './data/mockData';
import { Report, Admin, DashboardStats, ActionHistoryItem, Comment } from './types';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [admin, setAdmin] = useState<Admin>(mockAdmin);
  const [stats, setStats] = useState<DashboardStats>(mockStats);

  // Auto-login for demo purposes (remove in production)


  const handleLogin = (email: string, name: string) => {
  setIsAuthenticated(true);
  setAdmin(prev => ({
    ...prev,
    email,
    name,
  }));
};



  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
    setSelectedReportId(null);
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setSelectedReportId(null);
  };

  const handleReportClick = (reportId: string) => {
    setSelectedReportId(reportId);
    setCurrentView('report-details');
  };

  const handleStatusUpdate = (reportId: string, status: string) => {
    setReports(prevReports =>
      prevReports.map(report => {
        if (report.id === reportId) {
          const updatedReport = {
            ...report,
            status: status as any,
            updatedAt: new Date()
          };
          
          // Add action history entry
          const newAction: ActionHistoryItem = {
            id: Date.now().toString(),
            action: `Status Updated to ${status.replace('-', ' ').split(' ').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ')}`,
            performedBy: admin.name,
            timestamp: new Date()
          };
          
          updatedReport.actionHistory = [...report.actionHistory, newAction];
          return updatedReport;
        }
        return report;
      })
    );

    // Update stats
    const updatedReports = reports.map(r => 
      r.id === reportId ? { ...r, status: status as any } : r
    );
    
    const newStats = {
      ...stats,
      pendingReports: updatedReports.filter(r => r.status === 'pending').length,
      completedReports: updatedReports.filter(r => r.status === 'completed').length
    };
    
    setStats(newStats);
  };

  const handlePriorityUpdate = (reportId: string, priority: string) => {
    setReports(prevReports =>
      prevReports.map(report => {
        if (report.id === reportId) {
          const updatedReport = {
            ...report,
            priority: priority as any,
            updatedAt: new Date()
          };
          
          const newAction: ActionHistoryItem = {
            id: Date.now().toString(),
            action: `Priority Updated to ${priority.charAt(0).toUpperCase() + priority.slice(1)}`,
            performedBy: admin.name,
            timestamp: new Date()
          };
          
          updatedReport.actionHistory = [...report.actionHistory, newAction];
          return updatedReport;
        }
        return report;
      })
    );
  };

  const handleAddComment = (reportId: string, commentText: string) => {
    setReports(prevReports =>
      prevReports.map(report => {
        if (report.id === reportId) {
          const newComment: Comment = {
            id: Date.now().toString(),
            text: commentText,
            author: admin.name,
            timestamp: new Date(),
            isInternal: false
          };
          
          const newAction: ActionHistoryItem = {
            id: Date.now().toString(),
            action: 'Comment Added',
            performedBy: admin.name,
            timestamp: new Date()
          };
          
          return {
            ...report,
            comments: [...report.comments, newComment],
            actionHistory: [...report.actionHistory, newAction],
            updatedAt: new Date()
          };
        }
        return report;
      })
    );
  };

  const handleUpdateProfile = (updates: Partial<Admin>) => {
    setAdmin(prevAdmin => ({ ...prevAdmin, ...updates }));
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const selectedReport = selectedReportId ? reports.find(r => r.id === selectedReportId) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        currentView={currentView}
        onViewChange={handleViewChange}
        admin={admin}
        onLogout={handleLogout}
      />
      
      <main>
        {currentView === 'dashboard' && (
          <Dashboard
            reports={reports}
            stats={stats}
            onReportClick={handleReportClick}
            onStatusUpdate={handleStatusUpdate}
          />
        )}
        
        {currentView === 'report-details' && selectedReport && (
          <ReportDetails
            report={selectedReport}
            onBack={() => setCurrentView('dashboard')}
            onStatusUpdate={handleStatusUpdate}
            onPriorityUpdate={handlePriorityUpdate}
            onAddComment={handleAddComment}
          />
        )}
        
        {currentView === 'history' && (
          <History
            reports={reports}
            onReportClick={handleReportClick}
          />
        )}
        
        {currentView === 'analytics' && (
          <Analytics
            reports={reports}
            stats={stats}
          />
        )}
        
        {currentView === 'profile' && (
          <Profile
            admin={admin}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </main>
    </div>
  );
}

export default App;