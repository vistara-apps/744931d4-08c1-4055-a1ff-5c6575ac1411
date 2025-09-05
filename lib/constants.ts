export const APP_NAME = 'BaseDeliver';
export const APP_TAGLINE = 'Decentralize your deliveries, earn on Base';

export const DELIVERY_STATUSES = {
  OPEN: 'open',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const USER_ROLES = {
  REQUESTER: 'requester',
  CARRIER: 'carrier',
  BOTH: 'both',
} as const;

export const VERIFICATION_STATUSES = {
  UNVERIFIED: 'unverified',
  PENDING: 'pending',
  VERIFIED: 'verified',
} as const;

export const URGENCY_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export const PLATFORM_FEE_PERCENTAGE = 0.05; // 5%
export const MIN_BOUNTY = 0.001; // 0.001 ETH minimum
export const MAX_BOUNTY = 10; // 10 ETH maximum

export const MOCK_USERS = [
  {
    userId: '0x1234...5678',
    username: 'FastRunner',
    profilePictureUrl: '/avatars/runner1.jpg',
    role: 'carrier' as const,
    verificationStatus: 'verified' as const,
    createdAt: new Date('2024-01-15'),
  },
  {
    userId: '0x2345...6789',
    username: 'QuickDeliver',
    profilePictureUrl: '/avatars/runner2.jpg',
    role: 'carrier' as const,
    verificationStatus: 'verified' as const,
    createdAt: new Date('2024-01-20'),
  },
  {
    userId: '0x3456...7890',
    username: 'CityExpress',
    profilePictureUrl: '/avatars/runner3.jpg',
    role: 'both' as const,
    verificationStatus: 'pending' as const,
    createdAt: new Date('2024-02-01'),
  },
];

export const MOCK_DELIVERY_REQUESTS = [
  {
    requestId: 'req_001',
    requesterId: '0x1111...2222',
    pickupLocation: '123 Main St, Downtown',
    dropoffLocation: '456 Oak Ave, Uptown',
    itemDescription: 'Small package - documents',
    initialBounty: 0.01,
    currentBounty: 0.015,
    status: 'open' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
    estimatedDistance: 2500,
    urgency: 'medium' as const,
  },
  {
    requestId: 'req_002',
    requesterId: '0x2222...3333',
    pickupLocation: '789 Pine St, Westside',
    dropoffLocation: '321 Elm Dr, Eastside',
    itemDescription: 'Food delivery - hot meal',
    initialBounty: 0.008,
    currentBounty: 0.008,
    status: 'in_progress' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    assignedCarrierId: '0x1234...5678',
    estimatedDistance: 1800,
    urgency: 'high' as const,
  },
  {
    requestId: 'req_003',
    requesterId: '0x3333...4444',
    pickupLocation: '555 Cedar Blvd, Northside',
    dropoffLocation: '777 Maple St, Southside',
    itemDescription: 'Electronics - smartphone',
    initialBounty: 0.02,
    currentBounty: 0.02,
    status: 'open' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 10), // 10 minutes ago
    estimatedDistance: 3200,
    urgency: 'low' as const,
  },
  {
    requestId: 'req_004',
    requesterId: '0x1111...2222',
    pickupLocation: '100 First St, Downtown',
    dropoffLocation: '200 Second Ave, Midtown',
    itemDescription: 'Books - textbooks',
    initialBounty: 0.012,
    currentBounty: 0.012,
    status: 'completed' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 23), // 23 hours ago
    assignedCarrierId: '0x1234...5678',
    estimatedDistance: 1500,
    urgency: 'medium' as const,
  },
  {
    requestId: 'req_005',
    requesterId: '0x2222...3333',
    pickupLocation: '300 Third St, Westside',
    dropoffLocation: '400 Fourth Ave, Eastside',
    itemDescription: 'Groceries - fresh produce',
    initialBounty: 0.015,
    currentBounty: 0.015,
    status: 'completed' as const,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 47), // 47 hours ago
    assignedCarrierId: '0x2345...6789',
    estimatedDistance: 2200,
    urgency: 'high' as const,
  },
];
