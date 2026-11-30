 
// (Client Component) Ei file e useState, useEffect ar onClick use korchi, egula shudhu browser e chole.
// Tai prothom line e "use client" likhte hoy, na hole error dibe.

// React theke 2ta hook anchi: useState (data mone rakhar jonno),(Hooks)
// useEffect (screen update er por kaj korar jonno)
"use client";
import { useState, useEffect } from "react";
import "./basic.css";

// ======================================================
// CONCEPT: COMPONENT + JSX
// Naam Capital letter diye shuru (Header).
// return er bhitorer HTML er moto code take bole JSX.
// ======================================================
function Header() {
  return <h1>My 1st React Code</h1>;
}

// ======================================================
// Props = parent theke data ashe, function er parameter er moto.
// { name, students } = props theke value 2ta ber kore nicchi (destructuring).
// Props read-only, eikhane change kora jabe na.
// ======================================================
function CourseCard({ name, students }: { name: string; students: number }) {
  return (
    // 🔹 JSX rule: return e shudhu EKTA parent element (ekhane <div>)
    <div>
      {/* 🔹 CONCEPT: { } curly braces = JavaScript er value dekhano */}
      <h3>{name}</h3>
      <p>{students} students</p>
      {students >= 40 && <p>Popular Course</p>}
    </div>
  );
}

// ======================================================
// 🔹 CONCEPT: STATE + EVENTS + useEffect
// ======================================================
function Counter() {
  // CONCEPT: STATE (useState)
  // count = current value (shuru te 0)
  // setCount = value change korar function
  // State change holei React screen abar update kore
  const [count, setCount] = useState(0);

  // 🔹 CONCEPT: useEffect
  // Screen update howar POR ei code chole. [count] = dependency, mane count change holei abar cholbe.
  useEffect(() => {
    document.title = "Count: " + count;
  }, [count]);
  return (
    <div>
      <h3>Counter: {count}</h3>

      {/* 🔹 CONCEPT: EVENT (onClick)
          Click korle setCount call hoy → state change → screen update.
          () => ... arrow function dicchi, jate click er POR chole */}
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>reset</button>
      <p>{count >= 0 ? "Positive" : "Negative"}</p>
    </div>
  );
}

function CourseList() {
  // course list ta state e rakhchi, jate add korle screen update hoy
  const [course, setCourse] = useState([
    { id: 1, name: "AWT", students: 40 },
    { id: 2, name: "DS", students: 30 },
  ]);

  // 🔹 CONCEPT: STATE for INPUT (input box e ja type hobe)
  const [newName, setName] = useState("");

  // 🔹 CONCEPT: BOOLEAN STATE (true/false), list dekhabe naki lukabe
  const [show, setShow] = useState(true);

  // Add button click korle ei function chole  
  // // 🔹 CONCEPT: if condition (validation): khali naam hole add korbo na
  function addCourse() {
  
    if (newName === "") return;

    // 🔹 CONCEPT: SPREAD OPERATOR (...)
    // ...course = purono shob course copy, tarpor notun course shesh e jog.
    // Notun array banacchi, tai React change bujhe screen update kore.
    // Date.now() = unique id banano 
    // Add korar por input box khali kore dicchi
    setCourse([...course, { id: Date.now(), name: newName, students: 0 }]);
    setName("");
  }

  return (
    <div>
      {/* 🔹 CONCEPT: { } diye value: course.length = list e koyta course */}
      <h2>Courses ({course.length})</h2>
      <input
        value={newName}
        onChange={(e) => setName(e.target.value)}
        placeholder="New Course Name"
      />

      <button onClick={addCourse}>Add</button>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      {show &&
        course.map((c) => (
          <CourseCard key={c.id} name={c.name} students={c.students} />
        ))}
    </div>
  );
}
{/* 🔹 CONCEPT: CONDITIONAL (&&) + LIST RENDERING (.map) + KEY + PROPS
          show true hole tobei list dekhabe.
          .map() prottek course er jonno ekta CourseCard banay.
          key = unique id, React bujhe kon item konta.
          name, students = PROPS hishebe CourseCard e pathano */}

export default function ReactBasicsPage() {
  return (
    <main>
      <Header />     {/* Component */}
      <Counter />    {/* State + Event + useEffect */}
      <CourseList /> {/* List + Add + Show/Hide */}
    </main>
  );
}