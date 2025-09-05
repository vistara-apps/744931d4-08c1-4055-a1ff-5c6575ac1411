'use client';

import { useState } from 'react';
import { DeliveryCard } from './DeliveryCard';
import { Button } from './Button';
import { Card } from './Card';
import { Search, Filter, TrendingUp, Clock, MapPin } from 'lucide-react';
import { DeliveryRequest } from '@/lib/types';
import { MOCK_DELIVERY_REQUESTS } from '@/lib/constants';

interface MarketplaceViewProps {
  onAcceptDelivery: (requestId: string) => void;
}

export function MarketplaceView({ onAcceptDelivery }: MarketplaceViewProps) {
  const [deliveries] = useState<DeliveryRequest[]>(MOCK_DELIVERY_REQUESTS);
  const [filter, setFilter] = useState<'all' | 'open' | 'high-bounty'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDeliveries = deliveries.filter(delivery => {
    const matchesSearch = delivery.itemDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         delivery.pickupLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         delivery.dropoffLocation.toLowerCase().includes(searchTerm.toLowerCase());
    
    switch (filter) {
      case 'open':
        return delivery.status === 'open' && matchesSearch;
      case 'high-bounty':
        return delivery.currentBounty >= 0.015 && matchesSearch;
      default:
        return matchesSearch;
    }
  });

  const openDeliveries = deliveries.filter(d => d.status === 'open').length;
  const totalBounties = deliveries.reduce((sum, d) => sum + d.currentBounty, 0);
  const avgBounty = totalBounties / deliveries.length;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="text-center">
          <div className="flex items-center justify-center space-x-1 text-blue-300 mb-1">
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">{openDeliveries}</div>
          <div className="text-xs text-blue-200">Open Requests</div>
        </Card>
        
        <Card className="text-center">
          <div className="flex items-center justify-center space-x-1 text-green-300 mb-1">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">${(avgBounty * 3000).toFixed(0)}</div>
          <div className="text-xs text-green-200">Avg Bounty</div>
        </Card>
        
        <Card className="text-center">
          <div className="flex items-center justify-center space-x-1 text-purple-300 mb-1">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="text-2xl font-bold text-white">{deliveries.length}</div>
          <div className="text-xs text-purple-200">Total Requests</div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white text-opacity-60" />
            <input
              type="text"
              placeholder="Search deliveries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-10"
            />
          </div>
          
          <div className="flex space-x-2">
            <Button
              variant={filter === 'all' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All
            </Button>
            <Button
              variant={filter === 'open' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('open')}
            >
              Open
            </Button>
            <Button
              variant={filter === 'high-bounty' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilter('high-bounty')}
            >
              High Bounty
            </Button>
          </div>
        </div>
      </Card>

      {/* Delivery Listings */}
      <div className="space-y-4">
        {filteredDeliveries.length === 0 ? (
          <Card className="text-center py-8">
            <div className="text-white text-opacity-60">
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No deliveries found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          </Card>
        ) : (
          filteredDeliveries.map((delivery) => (
            <DeliveryCard
              key={delivery.requestId}
              delivery={delivery}
              onAccept={onAcceptDelivery}
              showActions={true}
            />
          ))
        )}
      </div>
    </div>
  );
}
