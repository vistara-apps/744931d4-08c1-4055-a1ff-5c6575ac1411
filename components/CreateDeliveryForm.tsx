'use client';

import { useState } from 'react';
import { Input } from './Input';
import { Button } from './Button';
import { Card } from './Card';
import { MapPin, Package, DollarSign } from 'lucide-react';
import { DeliveryRequest } from '@/lib/types';
import { generateId } from '@/lib/utils';

interface CreateDeliveryFormProps {
  onSubmit: (delivery: Omit<DeliveryRequest, 'requestId' | 'createdAt' | 'updatedAt'>) => void;
  onCancel?: () => void;
}

export function CreateDeliveryForm({ onSubmit, onCancel }: CreateDeliveryFormProps) {
  const [formData, setFormData] = useState<{
    pickupLocation: string;
    dropoffLocation: string;
    itemDescription: string;
    initialBounty: string;
    urgency: 'low' | 'medium' | 'high';
  }>({
    pickupLocation: '',
    dropoffLocation: '',
    itemDescription: '',
    initialBounty: '',
    urgency: 'medium',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.pickupLocation.trim()) {
      newErrors.pickupLocation = 'Pickup location is required';
    }
    
    if (!formData.dropoffLocation.trim()) {
      newErrors.dropoffLocation = 'Dropoff location is required';
    }
    
    if (!formData.itemDescription.trim()) {
      newErrors.itemDescription = 'Item description is required';
    }
    
    if (!formData.initialBounty || parseFloat(formData.initialBounty) <= 0) {
      newErrors.initialBounty = 'Valid bounty amount is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const bountyAmount = parseFloat(formData.initialBounty);
      
      const deliveryRequest: Omit<DeliveryRequest, 'requestId' | 'createdAt' | 'updatedAt'> = {
        requesterId: '0x1234...5678', // This would come from wallet connection
        pickupLocation: formData.pickupLocation.trim(),
        dropoffLocation: formData.dropoffLocation.trim(),
        itemDescription: formData.itemDescription.trim(),
        initialBounty: bountyAmount / 3000, // Convert USD to ETH (mock rate)
        currentBounty: bountyAmount / 3000,
        status: 'open',
        urgency: formData.urgency,
        estimatedDistance: Math.floor(Math.random() * 5000) + 1000, // Mock distance
      };
      
      onSubmit(deliveryRequest);
      
      // Reset form
      setFormData({
        pickupLocation: '',
        dropoffLocation: '',
        itemDescription: '',
        initialBounty: '',
        urgency: 'medium',
      });
      
    } catch (error) {
      console.error('Error creating delivery request:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card variant="elevated">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Create Delivery Request</h2>
          <p className="text-blue-200">Post your delivery and set a bounty</p>
        </div>

        {/* Pickup Location */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-green-300">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Pickup Location</span>
          </div>
          <Input
            placeholder="Enter pickup address..."
            value={formData.pickupLocation}
            onChange={(e) => setFormData(prev => ({ ...prev, pickupLocation: e.target.value }))}
            error={errors.pickupLocation}
          />
        </div>

        {/* Dropoff Location */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-red-300">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-medium">Dropoff Location</span>
          </div>
          <Input
            placeholder="Enter dropoff address..."
            value={formData.dropoffLocation}
            onChange={(e) => setFormData(prev => ({ ...prev, dropoffLocation: e.target.value }))}
            error={errors.dropoffLocation}
          />
        </div>

        {/* Item Description */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-blue-300">
            <Package className="w-4 h-4" />
            <span className="text-sm font-medium">Item Description</span>
          </div>
          <Input
            placeholder="What needs to be delivered?"
            value={formData.itemDescription}
            onChange={(e) => setFormData(prev => ({ ...prev, itemDescription: e.target.value }))}
            error={errors.itemDescription}
          />
        </div>

        {/* Bounty Amount */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-yellow-300">
            <DollarSign className="w-4 h-4" />
            <span className="text-sm font-medium">Bounty Amount (USD)</span>
          </div>
          <Input
            type="number"
            step="0.01"
            min="1"
            placeholder="Enter bounty amount..."
            value={formData.initialBounty}
            onChange={(e) => setFormData(prev => ({ ...prev, initialBounty: e.target.value }))}
            error={errors.initialBounty}
            helperText="Minimum $1.00"
          />
        </div>

        {/* Urgency */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-white">Priority Level</label>
          <div className="grid grid-cols-3 gap-2">
            {(['low', 'medium', 'high'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, urgency: level }))}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  formData.urgency === level
                    ? 'bg-blue-500 bg-opacity-30 text-blue-200 border border-blue-400'
                    : 'bg-white bg-opacity-10 text-white hover:bg-opacity-20'
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3 pt-4">
          {onCancel && (
            <Button 
              type="button" 
              variant="outline" 
              className="flex-1"
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
          <Button 
            type="submit" 
            variant="primary" 
            className="flex-1"
            loading={isSubmitting}
          >
            Create Request
          </Button>
        </div>
      </form>
    </Card>
  );
}
