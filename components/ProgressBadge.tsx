'use client';

import { Package, Truck, CheckCircle } from 'lucide-react';

interface ProgressBadgeProps {
  variant: 'pickup' | 'delivered' | 'open';
  className?: string;
}

export function ProgressBadge({ variant, className = '' }: ProgressBadgeProps) {
  const variants = {
    open: {
      icon: Package,
      label: 'Open',
      classes: 'status-open',
    },
    pickup: {
      icon: Truck,
      label: 'In Transit',
      classes: 'status-progress',
    },
    delivered: {
      icon: CheckCircle,
      label: 'Delivered',
      classes: 'status-completed',
    },
  };

  const config = variants[variant];
  const Icon = config.icon;

  return (
    <div className={`status-badge ${config.classes} inline-flex items-center space-x-1 ${className}`}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </div>
  );
}
