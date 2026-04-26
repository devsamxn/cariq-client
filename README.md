# CarIQ Frontend - Phase 1

## Overview

CarIQ Phase 1 frontend is a smart vehicle discovery platform built with React, Vite, Tailwind CSS, and Zustand for state management. The application provides natural language search capabilities for finding vehicles.

## Architecture

### Component Structure

```
src/
├── App.tsx                 # Root component that renders DiscoveryPage
├── main.tsx               # Application entry point with global styles
├── index.css              # Global styles and Tailwind CSS configuration
├── App.css                # Reserved for component-specific styles
├── components/
│   ├── DiscoveryPage.tsx      # Main search interface
│   ├── PersonaCards.tsx       # Predefined search personas
│   ├── VehicleCard.tsx        # Vehicle result card
│   └── VehicleDetailsModal.tsx # Detailed vehicle information modal
├── stores/
│   ├── smartSearchStore.ts           # Search state management
│   └── shortlistedVehiclesStore.ts   # Shortlist with localStorage persistence
├── services/
│   └── api.ts             # Backend API communication
├── types/
│   ├── vehicle.ts         # Vehicle data types
│   └── search.ts          # Search response types
└── utils/
    └── formatters.ts      # Data formatting utilities

```

### State Management

The application uses Zustand for state management with two separate stores:

1. **SmartSearchStore**: Manages search query, loading state, and results
2. **ShortlistedVehiclesStore**: Manages user's shortlisted vehicles with localStorage persistence

### Styling

- **Tailwind CSS v4**: Utility-first CSS framework
- **Custom Theme**: Defined in `index.css` with custom colors, spacing, and animations
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Configuration

Create a `.env.development` file:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Create a `.env.production` file:

```env
VITE_API_BASE_URL=https://your-production-api.com
```

### Development

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Component Integration

### App.tsx

The root component that:

- Imports and renders the DiscoveryPage component
- Serves as the entry point for the application
- Prepared for future React Router integration in Phase 2

### main.tsx

The application entry point that:

- Imports global styles (index.css)
- Renders the App component in StrictMode
- Mounts the application to the DOM

### Global Styles (index.css)

Provides:

- Tailwind CSS imports and configuration
- Custom theme variables (colors, spacing, shadows, animations)
- Responsive grid layouts
- Utility classes for badges, buttons, cards, and modals
- Custom scrollbar styles

## State Flow

1. **Search Submission**:
   - User enters query → DiscoveryPage updates SmartSearchStore
   - API call via services/api.ts → Results update SmartSearchStore
   - DiscoveryPage re-renders with results

2. **Shortlist Toggle**:
   - User clicks heart icon → ShortlistedVehiclesStore updates
   - localStorage automatically syncs via Zustand persist middleware
   - UI updates to show filled/outlined heart

3. **View Details**:
   - User clicks "View Details" → Modal opens with vehicle ID
   - Modal fetches data via API → Displays comprehensive information
   - User can shortlist from modal

## Testing

### Run Tests

```bash
npm run test
```

### Run Tests with UI

```bash
npm run test:ui
```

### Test Coverage

The application includes:

- Component integration tests (App.test.tsx)
- Component unit tests for individual features
- Property-based tests using fast-check (minimum 100 iterations)

## Future Enhancements (Phase 2+)

- React Router for multi-page navigation
- Advanced filtering and sorting
- Vehicle comparison feature
- User authentication and saved searches
- Recommendation engine

## Requirements Validation

This implementation satisfies:

- **Requirement 14.3**: Centralized state management with Zustand
- **Requirement 14.4**: Tailwind CSS for styling with responsive design
- **Requirement 14.6**: Environment-based API configuration

## Troubleshooting

### Backend Connection Issues

If you see "Connection error" messages:

1. Ensure backend is running on the configured API URL
2. Check CORS is enabled in backend
3. Verify environment variables are set correctly

### Build Errors

If build fails:

1. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
2. Clear Vite cache: `rm -rf node_modules/.vite`
3. Check TypeScript errors: `npm run build`

### Styling Issues

If styles don't apply:

1. Ensure Tailwind CSS is properly configured in vite.config.ts
2. Check that index.css is imported in main.tsx
3. Verify custom theme variables in index.css

## License

Proprietary - CarIQ Phase 1
# cariq-client
