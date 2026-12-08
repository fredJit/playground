import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="card">
      <p className="eyebrow">React · TypeScript</p>
      <h1>Your playground</h1>
      <p className="intro">A ready-to-edit React app. Try a component, hook, or UI idea and see it update instantly.</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Clicks: {count}
      </button>
      <p className="hint">Edit <code>apps/react/src/App.tsx</code> and save to see your changes.</p>
    </main>
  );
}
