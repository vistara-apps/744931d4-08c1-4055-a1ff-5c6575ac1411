export interface User {
  userId: string; // wallet address
  username: string;
  profilePictureUrl?: string;
  role: 'requester' | 'carrier' | 'both';
  verificationStatus: 'unverified' | 'pending' | 'verified';
  createdAt: Date;
}

export interface DeliveryRequest {
  requestId: string;
  requesterId: string;
  pickupLocation: string;
  dropoffLocation: string;
  itemDescription: string;
  initialBounty: number;
  currentBounty: number;
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
  assignedCarrierId?: string;
  estimatedDistance?: number;
  urgency: 'low' | 'medium' | 'high';
}

export interface Delivery {
  deliveryId: string;
  requestId: string;
  carrierId: string;
  pickupTimestamp?: Date;
  deliveryTimestamp?: Date;
  status: 'assigned' | 'pickup_confirmed' | 'delivered';
  finalPayout: number;
  createdAt: Date;
}

export interface CarrierVerification {
  verificationId: string;
  carrierId: string;
  documentUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
  reviewedAt?: Date;
}

export interface BidOffer {
  bidId: string;
  requestId: string;
  carrierId: string;
  proposedBounty: number;
  message?: string;
  createdAt: Date;
  status: 'pending' | 'accepted' | 'rejected';
}

export type DeliveryStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
export type UserRole = 'requester' | 'carrier' | 'both';
export type VerificationStatus = 'unverified' | 'pending' | 'verified';
