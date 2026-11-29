"use client"; // needed: we use useState, useEffect, onClick

import { useState, useEffect } from "react";

// 1️⃣ COMPONENT
function Header() {
  return <h1 className="text-3xl font-bold">My First React App </h1>;
}

// 2️⃣ PROPS (TypeScript: we say name is text, students is a number)
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    <div className="my-2 rounded-lg border p-3">
      <h3 className="font-semibold">{name}</h3>
      <p>{students} students</p>
      {/* 3️⃣ CONDITION */}
      {students >= 40 && <p>Popular course</p>}
    </div>
  );
}

// 4️⃣ STATE + EVENTS
function Counter() {
  const [count, setCount] = useState(0);

  // 5️⃣ useEffect
  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);

  return (
    <div className="my-4 rounded-lg border p-3">
      <h3 className="font-semibold">Counter: {count}</h3>
      <button onClick={() => setCount(count + 1)} className="mr-2 rounded border px-3">+1</button>
      <button onClick={() => setCount(count - 1)} className="mr-2 rounded border px-3">-1</button>
      <button onClick={() => setCount(0)} className="rounded border px-3">Reset</button>
      <p>{count >= 0 ? "Positive" : "Negative"}</p>
    </div>
  );
}

// 6️⃣ INPUT
function Greeting() {
  const [name, setName] = useState("");
  return (
    <div className="my-4 rounded-lg border p-3">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type your name"
        className="rounded border px-2 py-1"
      />
      {/* ✅ FIXED: closing backtick ` and the : are back */}
      <p>{name ? `Hello, ${name}!` : "Please type your name"}</p>
    </div>
  );
}

// 7️⃣ LIST + ADD + SHOW/HIDE
function CourseList() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Web Technologies", students: 40 },
    { id: 2, name: "Data Structures", students: 35 },
  ]);
  const [newName, setNewName] = useState("");
  const [show, setShow] = useState(true);

  function addCourse() {
    if (newName === "") return;
    setCourses([...courses, { id: Date.now(), name: newName, students: 0 }]);
    setNewName("");
  }

  return (
    <div>
      <h2 className="text-xl font-semibold">Courses ({courses.length})</h2>
      <input
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        placeholder="New course name"
        className="mr-2 rounded border px-2 py-1"
      />
      <button onClick={addCourse} className="mr-2 rounded border px-3">Add</button>
      <button onClick={() => setShow(!show)} className="rounded border px-3">
        {show ? "Hide" : "Show"}
      </button>

      {show && courses.map((c) => (
        <CourseCard key={c.id} name={c.name} students={c.students} />
      ))}
    </div>
  );
}

// 8️⃣ MAIN PAGE → "export default" makes it the page
export default function ReactBasicsPage() {
  return (
    <main className="mx-auto max-w-xl p-10">
      <Header />
      <Counter />
      <Greeting />
      <CourseList />
    </main>
  );
}