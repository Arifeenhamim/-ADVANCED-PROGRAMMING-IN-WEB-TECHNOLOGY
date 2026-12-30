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

// list + add + show/hide
function CourseList() {
  const [course, setCourse] = useState([
    { id: 1, name: "AWT", students: 40 },
    { id: 2, name: "DS", students: 30 },
  ]); 

  const [newName, setName] = useState("");
  const [show, setShow] = useState(true);

  function addCourse() {
    if (newName === "") return;
    setCourse([...course, { id: Date.now(), name: newName, students: 0 }]); // ✅ Date
    setName("");
  }
  

  return (
    <div>
      <h2 className="text-xl font semibold">Course(course.leanth)</h2>
      <input value={newName} 
      onChange={(e)=>setName(e.target.value)}
      placeholder=" New Course Name"
      className="mr-2 rounded border px-3"
      />
      <button onClick={addCourse} className="mr-2 rounded border px-3"> Add</button>
    <button onClick={()=>setShow(!show)} className="mr-2 rounded border px-3"> 
      {show ? "Hide":"Show"}</button>
      {show && course.map((c)=>(<CourseCard key={c.id} name = {c.name} students={c.students}/>)
      )}
    </div>
  )

 
}

 //Main Page 
  export default function ReactBasicsPage(){
    return(
      <main className="mx-auto max-w-xl p-10">
      <Header />
      <Counter/>
      <CourseList/>
      </main>
    );
  }
  



