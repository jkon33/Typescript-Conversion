// Code 02: Counter Component (Class Component)
import React, { Component } from 'react';

// STEP 1: Define interface for the component's state
// This describes what data the component will track
interface CounterState {
  count: number;  // count is a number
}

// STEP 2: Define interface for props (even if empty, it's good practice)
// This component doesn't accept any props, but we define an empty interface
// for consistency and future extensibility
interface CounterProps {
  // No props required for this component
  // Add props here if needed later, e.g.:
  // initialCount?: number;
}

// STEP 3: Convert the class component to TypeScript
// Component<PropsType, StateType> - both generic parameters
class Counter extends Component<CounterProps, CounterState> {
  // STEP 4: Type the state property with the CounterState interface
  // This ensures state always matches the defined shape
  state: CounterState = {
    count: 0
  };

  // STEP 5: Type the increment method
  // Arrow function preserves 'this' context and has void return type
  // void means this method doesn't return anything
  increment = (): void => {
    // STEP 6: Use functional update for safer state updates
    // TypeScript infers the prevState type from CounterState
    this.setState((prevState: CounterState) => ({
      count: prevState.count + 1
    }));
    
    // Alternative syntax (less safe with async updates):
    // this.setState({ count: this.state.count + 1 });
  };

  // STEP 7: Type the render method with explicit return type
  // render must return JSX.Element, React.ReactNode, or null
  render(): JSX.Element {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* STEP 8: TypeScript automatically types the onClick event */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// STEP 9: Export the typed component
export default Counter;