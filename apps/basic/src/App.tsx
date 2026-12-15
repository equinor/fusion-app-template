/**
 * @fileoverview Main application component for the basic Fusion Framework template.
 *
 * Sets up routing and provides the foundation for a context-aware
 * Fusion Framework application with navigation and EDS components.
 *
 */

import Router from './Router';

/**
 * Main application component with routing setup.
 *
 * This component sets up the root providers for a context-aware Fusion
 * Framework application, mounting the Router for navigation and route-level
 * data loading.
 *
 * @returns JSX element containing the application
 *
 * @see {@link ./Router.tsx} for routing configuration
 * @see {@link ./config.ts} for Fusion Framework configuration
 *
 * @component
 */
export const App = () => {
  return <Router />;
};

export default App;
