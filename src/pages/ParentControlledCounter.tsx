import React from "react";

type CounterType = {
    count: number,
    decrement: ()=> void,
    increment: ()=> void,
    reset: ()=> void
};

const ParentControlledCounter = ({ count, decrement, increment, reset }: CounterType) => {

    React.useEffect(()=> console.log("Counter changed By Parent"), [count]);

    return (
        <div>
            <h3>Counter</h3>
            <p>Current Count: {count}</p>
            <button onClick={decrement}>-</button>
            <button onClick={increment}>+</button>
            <button onClick={reset}>Reset Count</button>
        </div>
    )
}

export default ParentControlledCounter;