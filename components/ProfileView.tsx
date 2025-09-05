'use client';

import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Avatar } from './Avatar';
import { ProgressBadge } from './ProgressBadge';
import { User, Star, Package, Truck, Shield, Settings2 } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export function ProfileView() {
  const [userRole, setUserRole] = useState<'requester' | 'carrier' | 'both'>('both');
  
  // Mock user data
  const userData = {
    address: '0x1234...5678',
    username: 'DeliveryPro',
    verificationStatus: 'verified' as const,
    rating: 4.8,
    totalDeliveries: 47,
    totalRequests: 12,
    totalEarned: 0.234, // ETH
    totalSpent: 0.089, // ETH
    joinedDate: new Date('2024-01-15'),
  };

  const stats = [
    {
      label: 'Total Deliveries',
      value: userData.totalDeliveries,
      icon: Truck,
      color: 'text-blue-400',
    },
    {
      label: 'Requests Made',
      value: userData.totalRequests,
      icon: Package,
      color: 'text-green-400',
    },
    {
      label: 'Rating',
      value: userData.rating.toFixed(1),
      icon: Star,
      color: 'text-yellow-400',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card variant="elevated">
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <Avatar size="lg" />
            {userData.verificationStatus === 'verified' && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <Shield className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-white">{userData.username}</h2>
            <p className="text-blue-200">{userData.address}</p>
            <div className="flex items-center justify-center space-x-2 mt-2">
              <ProgressBadge variant="delivered" />
              <span className="text-sm text-green-300">Verified Carrier</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Role Selection */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Active Role</h3>
          <div className="grid grid-cols-3 gap-2">
            {(['requester', 'carrier', 'both'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setUserRole(role)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  userRole === role
                    ? 'bg-blue-500 bg-opacity-30 text-blue-200 border border-blue-400'
                    : 'bg-white bg-opacity-10 text-white hover:bg-opacity-20'
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="text-center">
              <div className={`flex items-center justify-center space-x-1 ${stat.color} mb-1`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-blue-200">{stat.label}</div>
            </Card>
          );
        })}
      </div>

      {/* Earnings */}
      <Card variant="elevated">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Earnings Overview</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">
                {formatCurrency(userData.totalEarned * 3000)}
              </div>
              <div className="text-sm text-green-300">Total Earned</div>
              <div className="text-xs text-white text-opacity-60">
                {userData.totalEarned.toFixed(4)} ETH
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">
                {formatCurrency(userData.totalSpent * 3000)}
              </div>
              <div className="text-sm text-blue-300">Total Spent</div>
              <div className="text-xs text-white text-opacity-60">
                {userData.totalSpent.toFixed(4)} ETH
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card variant="elevated">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-green-500 bg-opacity-20 rounded-full flex items-center justify-center">
                  <Truck className="w-4 h-4 text-green-400" />
                </div>
                <div>
                  <p className="text-white text-sm">Completed delivery</p>
                  <p className="text-blue-200 text-xs">2 hours ago</p>
                </div>
              </div>
              <div className="text-green-400 font-medium">+$15.00</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 bg-opacity-20 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-blue-400" />
                </div>
                <div>
                  <p className="text-white text-sm">Created delivery request</p>
                  <p className="text-blue-200 text-xs">1 day ago</p>
                </div>
              </div>
              <div className="text-blue-400 font-medium">-$12.00</div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-yellow-500 bg-opacity-20 rounded-full flex items-center justify-center">
                  <Star className="w-4 h-4 text-yellow-400" />
                </div>
                <div>
                  <p className="text-white text-sm">Received 5-star rating</p>
                  <p className="text-blue-200 text-xs">2 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Settings */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Settings</h3>
          
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Settings2 className="w-4 h-4 mr-3" />
              Notification Preferences
            </Button>
            
            <Button variant="outline" className="w-full justify-start">
              <Shield className="w-4 h-4 mr-3" />
              Verification Documents
            </Button>
            
            <Button variant="outline" className="w-full justify-start">
              <User className="w-4 h-4 mr-3" />
              Edit Profile
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
