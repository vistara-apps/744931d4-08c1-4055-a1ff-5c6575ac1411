# BaseDeliver - Decentralized Delivery Marketplace

A decentralized bounty marketplace on Base for fast, flexible deliveries, connecting users needing items moved with verified carriers.

## Features

### Core Functionality
- **Instant Delivery Post**: Create delivery requests with pickup, dropoff, item description, and bounty
- **Dynamic Bounty Adjustment**: Increase bounty for urgent or difficult deliveries
- **Verified Carrier Network**: Onboard and verify delivery carriers for trust and reliability
- **Milestone-Based Payouts**: Automatic payment release on pickup and delivery confirmation

### User Experience
- Mobile-first design optimized for Base Mini Apps
- Real-time delivery tracking and status updates
- Integrated wallet connection with OnchainKit
- Social features through Farcaster integration

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet Integration**: OnchainKit + MiniKit
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set environment variables**:
   ```bash
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:3000`

## Architecture

### Data Models
- **User**: Wallet address, username, role (requester/carrier), verification status
- **DeliveryRequest**: Pickup/dropoff locations, item description, bounty, status
- **Delivery**: Assigned carrier, timestamps, payout information
- **CarrierVerification**: Document verification for trusted carriers

### Key Components
- **AppShell**: Main navigation and layout
- **MarketplaceView**: Browse and filter delivery requests
- **CreateDeliveryForm**: Post new delivery requests
- **DeliveryCard**: Display delivery information and actions
- **ProfileView**: User profile and earnings overview

### Smart Contract Integration
- Bounty escrow and milestone-based payouts
- Carrier verification and reputation system
- Platform fee collection (5% of successful deliveries)
- Integration with Base's low-cost transactions

## Design System

### Colors
- **Primary**: Deep blue (`hsl(210 40% 30%)`)
- **Accent**: Bright blue (`hsl(210 70% 50%)`)
- **Success**: Green (`hsl(140 50% 45%)`)
- **Warning**: Orange (`hsl(35 70% 50%)`)

### Components
- Glass morphism cards with backdrop blur
- Gradient buttons and interactive elements
- Status badges for delivery progress
- Mobile-optimized navigation

## Business Model

**Micro-transactions**: 5-10% fee on successful deliveries, leveraging Base's low gas fees for frequent small-value transactions.

## Deployment

Built for deployment on Base network with MiniKit integration for seamless Farcaster frame interactions.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
