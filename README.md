# TypeScript React Component Conversion Guide

A comprehensive guide to converting React components from JavaScript to TypeScript, featuring both functional and class component examples.

## 📋 Overview

This guide demonstrates how to convert two common React component patterns to TypeScript:
- **Functional Component** - `Greeting` component
- **Class Component** - `Counter` component

## 🎯 Learning Objectives

By the end of this guide, you will understand how to:
- ✅ Define interfaces for component props and state
- ✅ Type functional components using `React.FC`
- ✅ Type class components with generic `Component<Props, State>`
- ✅ Add proper return types to methods
- ✅ Handle event handlers with TypeScript

## 📁 Project Structure
src/
├── components/
│ ├── Greeting.tsx # Functional component with TypeScript
│ └── Counter.tsx # Class component with TypeScript
├── App.tsx # Parent component using both
└── index.tsx # Entry point


## 🔧 Prerequisites

Before starting, ensure you have:

```bash
# Node.js (v14 or higher)
node --version

# TypeScript
npm install -g typescript
tsc --version

# React with TypeScript template
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install


# 📝 Code Conversion
## Code 01: Functional Component (Greeting)
## Original JavaScript Code:

import React from 'react'; 

const Greeting = ({ name }) => { 
  return <div>Hello, {name}!</div>;
};

export default Greeting;

## Converted TypeScript Code:

// Code 01: Greeting Component (Functional Component)
import React from 'react';

// STEP 1: Define an interface for the component props
// This ensures that the 'name' prop is a string and is required
interface GreetingProps {
  name: string;  // 'name' prop must be a string
  // To make it optional, use: name?: string
}

// STEP 2: Convert the functional component to TypeScript
// Using React.FC (Function Component) type - Recommended
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

// Alternative Approach (explicit typing):
// const Greeting = ({ name }: GreetingProps): JSX.Element => {
//   return <div>Hello, {name}!</div>;
// };

// STEP 3: Export the component with proper typing
export default Greeting;

## Code 02: Class Component (Counter)
## Original JavaScript Code:

import React, { Component } from 'react'; 

class Counter extends Component { 
  state = {
    count: 0
  }; 
  
  increment = () => {
    this.setState({ count: this.state.count + 1 }); 
  }; 
  
  render() { 
    return ( 
      <div> 
        <p>Count: {this.state.count}</p> 
        <button onClick={this.increment}>Increment</button> 
      </div> 
    );
  } 
} 

export default Counter;

## Converted TypeScript Code:

// Code 02: Counter Component (Class Component)
import React, { Component } from 'react';

// STEP 1: Define interface for the component's state
interface CounterState {
  count: number;  // count is a number
}

// STEP 2: Define interface for props (even if empty)
// Good practice for consistency and future extensibility
interface CounterProps {
  // No props required for this component
  // Add props here if needed later:
  // initialCount?: number;
}

// STEP 3: Convert the class component to TypeScript
// Component<PropsType, StateType> - both generic parameters
class Counter extends Component<CounterProps, CounterState> {
  
  // STEP 4: Type the state property with the CounterState interface
  state: CounterState = {
    count: 0
  };

  // STEP 5: Type the increment method
  // Arrow function preserves 'this' context and has void return type
  increment = (): void => {
    // Using functional update for safer state updates
    this.setState((prevState: CounterState) => ({
      count: prevState.count + 1
    }));
  };

  // STEP 6: Type the render method with explicit return type
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* TypeScript automatically types the onClick event */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// STEP 7: Export the typed component
export default Counter;