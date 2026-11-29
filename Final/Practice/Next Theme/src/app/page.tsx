// ============================================================
// 📄 src/app/practice/page.tsx  →  opens at /practice
// (Folder name "practice" + file "page.tsx" = a new page)
// ============================================================

// "use client" = this page runs in the browser.
// We need it because we use useState, useEffect and onClick.
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// ------------------------------------------------------------
// 1️⃣ DATA: a normal JavaScript array of objects
// ------------------------------------------------------------
const courses = [
  { id: 1, name: "Web Technologies", students: 40 },
  { id: 2, name: "Data Structures", students: 35 },
  { id: 3, name: "Machine Learning", students: 25 },
];

// ------------------------------------------------------------
// 2️⃣ COMPONENT + PROPS
// A component = a function that returns JSX (HTML-like code).
// Name starts with a Capital letter.
// Props = data sent in from outside (like function parameters).
// ------------------------------------------------------------
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    // className instead of class
    <div className="rounded-lg border p-4">
      {/* { } = show a JavaScript value */}
      <h3 className="font-bold">{name}</h3>
      <p>{students} students</p>

      {/* 3️⃣ CONDITION with && → show only if true */}
      {students >= 40 && <p className="text-orange-600">🔥 Popular</p>}
    </div>
  );
}

// ------------------------------------------------------------
// 🏠 THE PAGE (must be "export default")
// ------------------------------------------------------------
export default function PracticePage() {
  // 4️⃣ STATE: data that changes. [value, functionToChangeIt]
  const [count, setCount] = useState(0);
  const [showList, setShowList] = useState(true);
  const [name, setName] = useState("");

  // 5️⃣ useEffect: runs AFTER the screen updates.
  // [count] → runs every time count changes
  useEffect(() => {
    document.title = `Count: ${count}`; // look at the browser tab!
  }, [count]);

  return (
    <main className="mx-auto max-w-2xl space-y-8 p-10">
      <h1 className="text-3xl font-bold">My First Next.js Page</h1>

      {/* 6️⃣ EVENT + STATE: click → setCount → screen updates */}
      <section>
        <h2 className="text-xl font-semibold">Counter</h2>
        <p className="text-4xl">{count}</p>
        <button onClick={() => setCount(count + 1)} className="mr-2 rounded border px-3">+1</button>
        <button onClick={() => setCount(0)} className="rounded border px-3">Reset</button>
      </section>

      {/* 7️⃣ INPUT: typing updates state on every key press */}
      <section>
        <h2 className="text-xl font-semibold">Your name</h2>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
          className="rounded border px-3 py-1"
        />
        {/* CONDITION with ? : → either / or */}
        <p>{name ? `Hello, ${name}! 👋` : "Please type your name"}</p>
      </section>

      {/* 8️⃣ LIST with .map() + show/hide */}
      <section>
        <h2 className="text-xl font-semibold">Courses</h2>
        <button onClick={() => setShowList(!showList)} className="mb-3 rounded border px-3">
          {showList ? "Hide list" : "Show list"}
        </button>

        {showList && (
          <div className="space-y-3">
            {/* .map() makes one CourseCard for each course.
                key = unique ID so React can track each item */}
            {courses.map((c) => (
              <CourseCard key={c.id} name={c.name} students={c.students} />
            ))}
          </div>
        )}
      </section>

      {/* 9️⃣ LINK: go to another page without reloading */}
      <Link href="/" className="text-blue-600 underline">← Back to Home</Link>
    </main>
  );
}