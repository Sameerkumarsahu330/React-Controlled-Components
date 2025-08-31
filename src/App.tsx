import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import { createdRoutes } from './routes';

export default function App() {
  const [count, setCount] = React.useState<number>(0);
  const increment: () => void = () => { setCount((prev) => prev + 1) };
  const decrement: () => void = () => { setCount((prev) => prev - 1) };
  const reset: () => void = () => { setCount(0) };

  const routes = createdRoutes(count, decrement, increment, reset);

  return (
    <Router>
      <Routes>
        {routes.map((route, i) => <Route key={i} path={route.path} element={route.element} />)}
      </Routes>
    </Router>
  )
}