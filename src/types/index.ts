export interface Report {
  id: string;
  title: string;
  description: string;
  category: 'infrastructure' | 'utilities' | 'sanitation' | 'safety' | 'environment';
  status: 'pending' | 'in-progress' | 'completed' | 'rejected';
  priority: 'low' | 'medium' | 'high' | 'critical';
  upvotes: number;
  location: string;
  coordinates: { lat: number; lng: number };
  images: string[];
  reportedBy: {
    name: string;
    email: string;
    phone: string;
  };
  assignedTo?: {
    name: string;
    department: string;
  };
  createdAt: Date;
  updatedAt: Date;
  actionHistory: ActionHistoryItem[];
  comments: Comment[];
}

export interface ActionHistoryItem {
  id: string;
  action: string;
  performedBy: string;
  timestamp: Date;
  details?: string;
}

export interface Comment {
  id: string;
  text: string;
  author: string;
  timestamp: Date;
  isInternal: boolean;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: 'super-admin' | 'admin' | 'moderator';
  department: string;
  avatar?: string;
}

export interface DashboardStats {
  totalReports: number;
  pendingReports: number;
  completedReports: number;
  highPriorityReports: number;
  reportsThisWeek: number;
  averageResolutionTime: number;
}