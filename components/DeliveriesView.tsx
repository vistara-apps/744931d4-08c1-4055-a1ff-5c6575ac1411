'use client';

import { useState } from 'react';
import { DeliveryCard } from './DeliveryCard';
import { Card } from './Card';
import { Button } from './Button';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';
import { DeliveryRequest } from '@/lib/types';
import { MOCK_DELIVERY_REQUESTS } from '@/lib/constants';

export function DeliveriesView() {
  const [activeTab, setActiveTab] = useState<'requests' | 'deliveries'>('requests');
  
  // Mock user's deliveries - in real app, filter by user ID
  const userRequests = MOCK_DELIVERY_REQUESTS.filter(d => d.requesterId === '0x1111...2222' || d.requesterId === '0x2222...3333');
  const userDeliveries = MOCK_DELIVERY_REQUESTS.filter(d => d.assignedCarrierId === '0x1234...5678');

  const handleIncreaseBounty = (requestId: string) => {
    console.log('Increasing bounty for:', requestId);
    // In real app, this would open a modal or form to increase bounty
  };

  const handleConfirmPickup = (requestId: string) => {
    console.log('Confirming pickup for:', requestId);
    // In real app, this would update delivery status
  };

  const handleConfirmDelivery = (requestId: string) => {
    console.log('Confirming delivery for:', requestId);
    // In real app, this would complete the delivery and trigger payout
  };

  const getRequestStats = () => {
    const open = userRequests.filter(r => r.status === 'open').length;
    const inProgress = userRequests.filter(r => r.status === 'in_progress').length;
    const completed = userRequests.filter(r => r.status === 'completed').length;
    
    return { open, inProgress, completed };
  };

  const getDeliveryStats = () => {
    const assigned = userDeliveries.filter(d => d.status === 'in_progress').length;
    const completed = userDeliveries.filter(d => d.status === 'completed').length;
    
    return { assigned, completed };
  };

  const requestStats = getRequestStats();
  const deliveryStats = getDeliveryStats();

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <Card>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setActiveTab('requests')}
            className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'requests'
                ? 'bg-blue-500 bg-opacity-30 text-blue-200 border border-blue-400'
                : 'bg-white bg-opacity-10 text-white hover:bg-opacity-20'
            }`}
          >
            <Package className="w-4 h-4 mx-auto mb-1" />
            My Requests
          </button>
          <button
            onClick={() => setActiveTab('deliveries')}
            className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'deliveries'
                ? 'bg-blue-500 bg-opacity-30 text-blue-200 border border-blue-400'
                : 'bg-white bg-opacity-10 text-white hover:bg-opacity-20'
            }`}
          >
            <Truck className="w-4 h-4 mx-auto mb-1" />
            My Deliveries
          </button>
        </div>
      </Card>

      {/* Stats */}
      {activeTab === 'requests' ? (
        <div className="grid grid-cols-3 gap-4">
          <Card className="text-center">
            <div className="flex items-center justify-center space-x-1 text-blue-300 mb-1">
              <Clock className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-white">{requestStats.open}</div>
            <div className="text-xs text-blue-200">Open</div>
          </Card>
          
          <Card className="text-center">
            <div className="flex items-center justify-center space-x-1 text-yellow-300 mb-1">
              <Truck className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-white">{requestStats.inProgress}</div>
            <div className="text-xs text-yellow-200">In Progress</div>
          </Card>
          
          <Card className="text-center">
            <div className="flex items-center justify-center space-x-1 text-green-300 mb-1">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-white">{requestStats.completed}</div>
            <div className="text-xs text-green-200">Completed</div>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          <Card className="text-center">
            <div className="flex items-center justify-center space-x-1 text-yellow-300 mb-1">
              <Truck className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-white">{deliveryStats.assigned}</div>
            <div className="text-xs text-yellow-200">Active</div>
          </Card>
          
          <Card className="text-center">
            <div className="flex items-center justify-center space-x-1 text-green-300 mb-1">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div className="text-2xl font-bold text-white">{deliveryStats.completed}</div>
            <div className="text-xs text-green-200">Completed</div>
          </Card>
        </div>
      )}

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'requests' ? (
          <>
            {userRequests.length === 0 ? (
              <Card className="text-center py-8">
                <div className="text-white text-opacity-60">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No delivery requests</p>
                  <p className="text-sm">Create your first delivery request to get started</p>
                </div>
              </Card>
            ) : (
              userRequests.map((request) => (
                <div key={request.requestId} className="space-y-3">
                  <DeliveryCard
                    delivery={request}
                    onIncreaseBounty={handleIncreaseBounty}
                    showActions={true}
                    isOwner={true}
                  />
                  
                  {request.status === 'in_progress' && (
                    <Card>
                      <div className="space-y-3">
                        <h4 className="text-white font-medium">Delivery Actions</h4>
                        <div className="flex space-x-3">
                          <Button 
                            variant="secondary" 
                            size="sm"
                            onClick={() => handleConfirmPickup(request.requestId)}
                          >
                            Confirm Pickup
                          </Button>
                          <Button 
                            variant="primary" 
                            size="sm"
                            onClick={() => handleConfirmDelivery(request.requestId)}
                          >
                            Confirm Delivery
                          </Button>
                        </div>
                      </div>
                    </Card>
                  )}
                </div>
              ))
            )}
          </>
        ) : (
          <>
            {userDeliveries.length === 0 ? (
              <Card className="text-center py-8">
                <div className="text-white text-opacity-60">
                  <Truck className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">No active deliveries</p>
                  <p className="text-sm">Accept delivery requests from the marketplace</p>
                </div>
              </Card>
            ) : (
              userDeliveries.map((delivery) => (
                <div key={delivery.requestId} className="space-y-3">
                  <DeliveryCard
                    delivery={delivery}
                    showActions={false}
                  />
                  
                  {delivery.status === 'in_progress' && (
                    <Card>
                      <div className="space-y-3">
                        <h4 className="text-white font-medium">Delivery Progress</h4>
                        <div className="flex space-x-3">
                          <Button 
                            variant="secondary" 
                            size="sm"
                            onClick={() => handleConfirmPickup(delivery.requestId)}
                          >
                            Confirm Pickup
                          </Button>
                          <Button 
                            variant="primary" 
                            size="sm"
                            onClick={() => handleConfirmDelivery(delivery.requestId)}
                          >
                            Confirm Delivery
                          </Button>
                        </div>
                      </div>
                    </Card>
                  )}
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  );
}
