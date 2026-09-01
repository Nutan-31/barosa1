/**
 * DEPRECATED: This file is no longer used in the application.
 * All data has been moved to individual page components with local state.
 * 
 * Migration Status:
 * ✓ Dashboard - Local state defined in component
 * ✓ Score page (/score) - Local state defined in component  
 * ✓ Apply page (/apply) - Local state defined in component
 * ✓ Repay page (/repay) - Local state defined in component
 * ✓ Community page (/community) - Local state defined in component
 * ✓ Lender page (/lender) - Local state defined in component
 * ✓ Onboarding page (/onboarding) - No mockData dependency
 * 
 * Next Steps:
 * TODO: Integrate with backend API for real data
 * TODO: Replace local state with API calls using fetch/axios
 * TODO: Implement authentication and user-specific data
 * TODO: Add error handling and loading states
 * 
 * Reference: Keep this file for documentation of old data structures only.
 */

// Example data structure for reference (no longer exported)
const EXAMPLE_USER = {
    id: "u1",
    name: "User Name",
    occupation: "Occupation",
    location: "City, State",
    trustScore: 82,
    grade: "A",
};