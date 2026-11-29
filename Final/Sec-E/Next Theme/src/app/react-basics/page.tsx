"use client"; // useState, useEffect, onClick

import { useState, useEffect } from "react";

// component
function Header() {
  return <h1 className="text-3xl font-bold">My 1st React Code</h1>;
}

// Props (TypeScript: name is text, students is number)
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    <div className="my-2 rounded-lg border p-3">
      <h3 className="font-semibold">{name}</h3>
      <p>{students} students</p>
      {students >= 40 && <p>Popular Course</p>}
    </div>
  );
}

// State and Events
function Counter() {
  const [count, setCount] = useState(0);

  // useEffect
  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);

  return (
    <div className="my-4 rounded-lg border p-3">
      <h3 className="font-semibold">Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)} className="mr-2 rounded border px-3">+1</button>
      <button onClick={() => setCount(count - 1)} className="mr-2 rounded border px-3">-1</button>
      <button onClick={() => setCount(0)} className="mr-2 rounded border px-3">reset</button>
      <p>{count >= 0 ? "Positive" : "Negative"}</p>
    </div>
  );
}