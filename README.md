# React Counter Project ( with TypeScript )

This project demonstrates only the difference between **local state management** and **parent-controlled state management** in React, using simple Counter component.

---

## Key concepts learned

# 1. Props
- **Definition:** A prop is a value passed from **parent to child** component
- **Immutable:** It is immutable, a child cannot directly modify props
- **Use Case:** Allows components to be **reusable** and **configurable**

---

# 2. State
- **Definition:** State is the **local memory** of a component.
- **Mutable:** State can be updated with setState inside the component using hooks like **useState**
- **Use Case:** Used for handling **UI changes**, like counters, form inputs, toggles

---

# 3. Functional updates in 'setState'
- **Why needed:** React updates setState in batches as these are asynchronous functions
- **Problem:** If we try to update the values directly, we may miss some values when setState is called multiple times continuously.
- **Solution:** So to make sure each call gets the latest value we use functional updates
```tsx
setCount((prev) => prev + 1);
-- This ensures each update receives the latest state value

## How to run this app
npm install
npm start