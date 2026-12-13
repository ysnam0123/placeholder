'use client';
import { useState } from 'react';

export default function Counter({
  initial,
  label,
}: {
  initial: number;
  label: string;
}) {
  const [count, setCount] = useState(initial);
  return (
    <>
      <button
        className="border border-white"
        onClick={() => setCount(count + 1)}
      >
        {label} : {count}
      </button>
    </>
  );
}
