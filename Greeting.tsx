// Code 01: Greeting Component (Functional Component)
import React from 'react';

// STEP 1: Define an interface for the component props
// This ensures that the 'name' prop is a string and is required
interface GreetingProps {
  name: string;  // 'name' prop must be a string
  // To make it optional, use: name?: string
}

// STEP 2: Convert the functional component to TypeScript
// Approach 1: Using React.FC (Function Component) type - Recommended
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Alternative Approach 2: Explicitly typing the props parameter
// const Greeting = ({ name }: GreetingProps): JSX.Element => {
//   return <div>Hello, {name}!</div>;
// };

// STEP 3: Export the component with proper typing
export default Greeting;