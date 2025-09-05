'use client';

import { DeliveryRequest } from '@/lib/types';
import { Card } from './Card';
import { Button } from './Button';
import { ProgressBadge } from './ProgressBadge';
import { Avatar } from './Avatar';
import { MapPin, Clock, DollarSign } from 'lucide-react';
import { formatCurrency, getTimeAgo, formatDistance, calculateEstimatedTime, getUrgencyColor } from '@/lib/utils';

interface DeliveryCardProps {
  delivery: DeliveryRequest;
  onAccept?: (requestId: string) => void;
  onIncreaseBounty?: (requestId: string) => void;
  showActions?: boolean;
  isOwner?: boolean;
}

export function DeliveryCard({ 
  delivery, 
  onAccept, 
  onIncreaseBounty, 
  showActions = true,
  isOwner = false 
}: DeliveryCardProps) {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'open':
        return 'open';
      case 'in_progress':
        return 'pickup';
      case 'completed':
        return 'delivered';
      default:
        return 'open';
    }
  };

  return (
    <Card variant="elevated" className="space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <Avatar size="sm" />
          <div>
            <p className="text-white font-medium">Delivery Request</p>
            <p className="text-sm text-blue-200">{getTimeAgo(delivery.createdAt)}</p>
          </div>
        </div>
        <ProgressBadge variant={getStatusVariant(delivery.status)} />
      </div>

      {/* Item Description */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-white">{delivery.itemDescription}</h3>
        <div className={`text-sm font-medium ${getUrgencyColor(delivery.urgency)}`}>
          {delivery.urgency.toUpperCase()} PRIORITY
        </div>
      </div>

      {/* Locations */}
      <div className="space-y-3">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <div>
            <p className="text-sm text-green-300 font-medium">Pickup</p>
            <p className="text-white">{delivery.pickupLocation}</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <div>
            <p className="text-sm text-red-300 font-medium">Dropoff</p>
            <p className="text-white">{delivery.dropoffLocation}</p>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-blue-300">
            <DollarSign className="w-4 h-4" />
            <span className="text-lg font-bold text-white">{formatCurrency(delivery.currentBounty * 3000)}</span>
          </div>
          <p className="text-xs text-blue-200">Bounty</p>
        </div>
        
        {delivery.estimatedDistance && (
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-blue-300">
              <MapPin className="w-4 h-4" />
              <span className="text-lg font-bold text-white">{formatDistance(delivery.estimatedDistance)}</span>
            </div>
            <p className="text-xs text-blue-200">Distance</p>
          </div>
        )}
        
        {delivery.estimatedDistance && (
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-blue-300">
              <Clock className="w-4 h-4" />
              <span className="text-lg font-bold text-white">{calculateEstimatedTime(delivery.estimatedDistance)}</span>
            </div>
            <p className="text-xs text-blue-200">Est. Time</p>
          </div>
        )}
      </div>

      {/* Actions */}
      {showActions && (
        <div className="flex space-x-3 pt-2">
          {delivery.status === 'open' && !isOwner && (
            <Button 
              variant="primary" 
              className="flex-1"
              onClick={() => onAccept?.(delivery.requestId)}
            >
              Accept Delivery
            </Button>
          )}
          
          {isOwner && delivery.status === 'open' && (
            <Button 
              variant="secondary" 
              className="flex-1"
              onClick={() => onIncreaseBounty?.(delivery.requestId)}
            >
              Increase Bounty
            </Button>
          )}
          
          {delivery.status === 'in_progress' && (
            <Button variant="outline" className="flex-1" disabled>
              In Progress
            </Button>
          )}
          
          {delivery.status === 'completed' && (
            <Button variant="outline" className="flex-1" disabled>
              Completed
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
