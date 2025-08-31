import Counter from "./pages/Counter";
import ParentControlledCounter from "./pages/ParentControlledCounter";

export const createdRoutes = (
    count: number,
    decrement: () => void,
    increment: () => void,
    reset: () => void
) => [
        { path: "/", element: <Counter /> },
        { path: "/controlled", element: <ParentControlledCounter count={count} increment={increment} decrement={decrement} reset={reset} /> },
    ];