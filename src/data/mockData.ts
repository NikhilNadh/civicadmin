import { Report, Admin, DashboardStats } from '../types';

export const mockAdmin: Admin = {
  id: '1',
  name: 'Admin',
  email: 'admin@city.gov',
  role: 'admin',
  department: 'Public Works',
  avatar: undefined
};

export const mockReports: Report[] = [
  {
    id: '1',
    title: 'Large pothole on Main Street',
    description: 'There\'s a dangerous pothole near the intersection of Main Street and Oak Avenue. It\'s been getting worse over the past few weeks and is now large enough to damage car tires.',
    category: 'infrastructure',
    status: 'pending',
    priority: 'high',
    upvotes: 34,
    location: 'Main Street & Oak Avenue',
    coordinates: { lat: 40.7128, lng: -74.0060 },
    images: [],
    reportedBy: {
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      phone: '+1 (555) 123-4567'
    },
    assignedTo: {
      name: 'Road Maintenance Team',
      department: 'Public Works'
    },
    createdAt: new Date('2025-01-10T09:15:00'),
    updatedAt: new Date('2025-01-10T14:30:00'),
    actionHistory: [
      {
        id: '1',
        action: 'Report Created',
        performedBy: 'Michael Chen',
        timestamp: new Date('2025-01-10T09:15:00')
      },
      {
        id: '2',
        action: 'Priority Updated to High',
        performedBy: 'Sarah Johnson',
        timestamp: new Date('2025-01-10T14:30:00'),
        details: 'Elevated due to safety concerns and community upvotes'
      }
    ],
    comments: [
      {
        id: '1',
        text: 'We\'ve scheduled this for repair within 48 hours. Road crew will be dispatched Monday morning.',
        author: 'Sarah Johnson',
        timestamp: new Date('2025-01-10T14:35:00'),
        isInternal: false
      }
    ]
  },
  {
    id: '2',
    title: 'Broken streetlight in Central Park',
    description: 'The streetlight near the main entrance of Central Park has been flickering for weeks and is now completely out. This area gets very dark at night.',
    category: 'utilities',
    status: 'in-progress',
    priority: 'medium',
    upvotes: 18,
    location: 'Central Park Main Entrance',
    coordinates: { lat: 40.7829, lng: -73.9654 },
    images: [],
    reportedBy: {
      name: 'Emma Rodriguez',
      email: 'emma.rodriguez@email.com',
      phone: '+1 (555) 987-6543'
    },
    assignedTo: {
      name: 'Electrical Services',
      department: 'Utilities'
    },
    createdAt: new Date('2025-01-08T19:22:00'),
    updatedAt: new Date('2025-01-09T11:15:00'),
    actionHistory: [
      {
        id: '1',
        action: 'Report Created',
        performedBy: 'Emma Rodriguez',
        timestamp: new Date('2025-01-08T19:22:00')
      },
      {
        id: '2',
        action: 'Assigned to Electrical Services',
        performedBy: 'Sarah Johnson',
        timestamp: new Date('2025-01-09T11:15:00')
      }
    ],
    comments: [
      {
        id: '1',
        text: 'Parts have been ordered. Installation scheduled for this week.',
        author: 'Mike Torres - Electrical Services',
        timestamp: new Date('2025-01-09T15:20:00'),
        isInternal: false
      }
    ]
  },
  {
    id: '3',
    title: 'Overflowing trash bins at City Plaza',
    description: 'The garbage bins at City Plaza have been overflowing for several days. There\'s trash scattered around the area and it\'s attracting pests.',
    category: 'sanitation',
    status: 'completed',
    priority: 'medium',
    upvotes: 12,
    location: 'City Plaza',
    coordinates: { lat: 40.7527, lng: -73.9772 },
    images: [],
    reportedBy: {
      name: 'David Park',
      email: 'david.park@email.com',
      phone: '+1 (555) 456-7890'
    },
    assignedTo: {
      name: 'Sanitation Department',
      department: 'Environmental Services'
    },
    createdAt: new Date('2025-01-05T16:45:00'),
    updatedAt: new Date('2025-01-07T09:30:00'),
    actionHistory: [
      {
        id: '1',
        action: 'Report Created',
        performedBy: 'David Park',
        timestamp: new Date('2025-01-05T16:45:00')
      },
      {
        id: '2',
        action: 'Assigned to Sanitation',
        performedBy: 'Sarah Johnson',
        timestamp: new Date('2025-01-06T08:00:00')
      },
      {
        id: '3',
        action: 'Status Updated to Completed',
        performedBy: 'Sarah Johnson',
        timestamp: new Date('2025-01-07T09:30:00'),
        details: 'Bins emptied and additional pickup schedule implemented'
      }
    ],
    comments: [
      {
        id: '1',
        text: 'Issue has been resolved. We\'ve also increased pickup frequency for this location.',
        author: 'Sarah Johnson',
        timestamp: new Date('2025-01-07T09:32:00'),
        isInternal: false
      }
    ]
  },
  {
    id: '4',
    title: 'Damaged playground equipment',
    description: 'The swing set at Riverside Park has a broken chain and one of the slides has a crack. Children could get hurt.',
    category: 'safety',
    status: 'pending',
    priority: 'critical',
    upvotes: 67,
    location: 'Riverside Park Playground',
    coordinates: { lat: 40.7614, lng: -73.9776 },
    images: [],
    reportedBy: {
      name: 'Lisa Thompson',
      email: 'lisa.thompson@email.com',
      phone: '+1 (555) 234-5678'
    },
    createdAt: new Date('2025-01-09T14:20:00'),
    updatedAt: new Date('2025-01-09T14:20:00'),
    actionHistory: [
      {
        id: '1',
        action: 'Report Created',
        performedBy: 'Lisa Thompson',
        timestamp: new Date('2025-01-09T14:20:00')
      }
    ],
    comments: []
  },
  {
    id: '5',
    title: 'Graffiti on community center wall',
    description: 'Large graffiti tags appeared on the east wall of the community center overnight. It\'s quite visible from the street.',
    category: 'environment',
    status: 'in-progress',
    priority: 'low',
    upvotes: 8,
    location: 'Downtown Community Center',
    coordinates: { lat: 40.7359, lng: -74.0014 },
    images: [],
    reportedBy: {
      name: 'Robert Kim',
      email: 'robert.kim@email.com',
      phone: '+1 (555) 345-6789'
    },
    assignedTo: {
      name: 'Maintenance Team',
      department: 'Facilities'
    },
    createdAt: new Date('2025-01-07T08:30:00'),
    updatedAt: new Date('2025-01-08T10:15:00'),
    actionHistory: [
      {
        id: '1',
        action: 'Report Created',
        performedBy: 'Robert Kim',
        timestamp: new Date('2025-01-07T08:30:00')
      },
      {
        id: '2',
        action: 'Assigned to Maintenance',
        performedBy: 'Sarah Johnson',
        timestamp: new Date('2025-01-08T10:15:00')
      }
    ],
    comments: [
      {
        id: '1',
        text: 'Scheduled for cleanup this week. We\'ll also look into security improvements.',
        author: 'Sarah Johnson',
        timestamp: new Date('2025-01-08T10:20:00'),
        isInternal: false
      }
    ]
  }
];

export const mockStats: DashboardStats = {
  totalReports: 156,
  pendingReports: 23,
  completedReports: 118,
  highPriorityReports: 8,
  reportsThisWeek: 12,
  averageResolutionTime: 4.2
};