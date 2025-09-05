'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { MarketplaceView } from '@/components/MarketplaceView';
import { CreateDeliveryForm } from '@/components/CreateDeliveryForm';
import { DeliveriesView } from '@/components/DeliveriesView';
import { ProfileView } from '@/components/ProfileView';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { DeliveryRequest } from '@/lib/types';
import { generateId } from '@/lib/utils';

export default function BaseDeliverApp() {
  const [currentView, setCurrentView] = useState('marketplace');
  const [deliveries, setDeliveries] = useState<DeliveryRequest[]>([]);
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleCreateDelivery = (deliveryData: Omit<DeliveryRequest, 'requestId' | 'createdAt' | 'updatedAt'>) => {
    const newDelivery: DeliveryRequest = {
      ...deliveryData,
      requestId: generateId(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setDeliveries(prev => [newDelivery, ...prev]);
    setCurrentView('marketplace');
    
    // In a real app, this would make an API call to create the delivery
    console.log('Created new delivery:', newDelivery);
  };

  const handleAcceptDelivery = (requestId: string) => {
    setDeliveries(prev => 
      prev.map(delivery => 
        delivery.requestId === requestId 
          ? { ...delivery, status: 'in_progress' as const, assignedCarrierId: '0x1234...5678' }
          : delivery
      )
    );
    
    // In a real app, this would make an API call and handle wallet transactions
    console.log('Accepted delivery:', requestId);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'marketplace':
        return <MarketplaceView onAcceptDelivery={handleAcceptDelivery} />;
      case 'create':
        return (
          <CreateDeliveryForm 
            onSubmit={handleCreateDelivery}
            onCancel={() => setCurrentView('marketplace')}
          />
        );
      case 'deliveries':
        return <DeliveriesView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <MarketplaceView onAcceptDelivery={handleAcceptDelivery} />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {/* Wallet Connection */}
      <div className="mb-6">
        <Wallet>
          <ConnectWallet>
            <Avatar className="h-6 w-6" />
            <Name />
          </ConnectWallet>
        </Wallet>
      </div>

      {/* Main Content */}
      {renderCurrentView()}
    </AppShell>
  );
}
