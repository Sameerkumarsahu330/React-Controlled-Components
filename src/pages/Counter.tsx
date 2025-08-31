import React from 'react';

type CounterProps = {
    initialCount?: number;
    step?: number;
}

export default function Counter({ initialCount = 0, step = 1}: CounterProps){
    const [count, setCount] = React.useState<number>(initialCount);

    const decrement = () => setCount((prev) => prev - step);
    const increment = () => setCount((prev) => prev + step);
    const reset = () => setCount(initialCount);

    React.useEffect(()=>{console.log("Count changed")}, [count]);

    return(
        <div>
            <h3>Counter</h3>
            <p>Current Count: {count}</p>
            <button onClick={decrement}>-</button>
            <button onClick={increment}>+</button>
            <button onClick={reset}>Reset Count</button>
        </div>
    );
}