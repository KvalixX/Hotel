# Hotel Bouchra Management System

A comprehensive hotel management platform designed to streamline operations, track assets, and maintain exceptional guest experiences through intelligent automation and data-driven insights.

## Features

### Core Capabilities
- **Asset Management**: Track lifecycles, maintenance history, and exact locations of every piece of equipment in the hotel
- **AI Diagnostics**: Instant AI-powered troubleshooting steps for complex machinery, reducing downtime significantly
- **Smart Inventory**: Automated low-stock alerts and seamless tracking for spare parts and essential hotel supplies
- **Vendor Budgets**: Manage external contractors, track maintenance spending, and keep your operational budget in check
- **Ticket System**: Comprehensive issue tracking and resolution workflow
- **Analytics Dashboard**: Real-time visibility into maintenance costs, vendor performance, and asset longevity

### Platform Features
- **One Clear View**: Know what needs attention before it becomes a disruption
- **Built for Trust**: Every update is clear, accountable, and easy to find
- **Calm by Design**: Less noise for your team. More presence for your guests

## Tech Stack

- **Framework**: Next.js 14.2.34
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Charts**: Recharts
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Theme**: next-themes for dark mode support

## Installation

1. Clone the repository:
```bash
git clone https://github.com/KvalixX/Hotel.git
cd Hotel
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Accessing the Workspace
- Navigate to the login page to access the management dashboard
- The platform provides different views for various operational needs

### Dashboard Sections
- **Assets**: Track and manage hotel equipment and facilities
- **Inventory**: Monitor stock levels and manage supplies
- **Maintenance**: Schedule and track maintenance activities
- **Tickets**: Handle issue reporting and resolution
- **Vendors**: Manage external service providers and budgets
- **AI**: Get intelligent diagnostics and troubleshooting assistance

## Project Structure

```
Hotel/
├── app/
│   ├── dashboard/           # Main dashboard pages
│   │   ├── assets/         # Asset management
│   │   ├── inventory/      # Inventory tracking
│   │   ├── maintenance/    # Maintenance scheduling
│   │   ├── tickets/        # Issue tracking
│   │   ├── vendors/        # Vendor management
│   │   └── ai/            # AI diagnostics
│   ├── login/             # Authentication page
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # Reusable UI components
│   ├── logo.tsx           # Brand logo component
│   ├── mode-toggle.tsx    # Theme switcher
│   └── theme-provider.tsx # Theme context
├── context/
│   └── AppContext.tsx     # Application state management
├── data/
│   └── mockData.ts        # Sample data for development
├── hooks/                 # Custom React hooks
├── lib/                   # Utility functions
└── public/               # Static assets
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.

## Contact

For inquiries about Hotel Bouchra:
- Email: info@hotelbouchra.com
- Phone: +212 5 24 00 00 00
- Address: 123 Avenue Mohammed VI, Marrakech 40000, Morocco

---

© 2026 Hotel Bouchra. All rights reserved.
