"use client";
import { Key } from "lucide-react";
import { useState, useEffect } from "react"; // Hooks and other import 
import "./basic.css";

// Componet and JSX

function Header(){
return <h1>Welcome to React World</h1>;
}

// Props

function CourseCard({name,students}:{name: String; students: number}){
  return (
  <div>
  <h3> {name}</h3>
  <p>{students} students</p>
  {students >= 40 && <p> Popular Course</p>}
  </div>
  );
}

// State + Event and Effect

function Counter(){
  const [count,setCount] = useState(0);

  useEffect(()=>{
    document.title = "Count"+count;
  },[count] );

  return(
    <div>
      <h3>Counter: {count}</h3>
      <button onClick={()=>setCount(count+1)}>+1</button>
      <button onClick={()=>setCount(count-1)}>-1</button>
      <button onClick={()=>setCount(0)}>Reset</button>
      <p>{count >=0 ? "Positive": "Negative"}</p>
    </div>
  );
}

function CourseList(){
  
  const [course,setCourse] = useState([
    {id:1,name:"AWT",student:40},
    {id:2,name:"WT",student:39},
  ]);

  const [newName, setName] = useState("");
  const [show,setShow]=useState(true);

  function addCourse(){
    if (newName==="")return;

    setCourse([...course,{id:Date.now(),name:newName,student:0}]);
    setName("");
  }
return (
  <div> 
  <h2> Courses({course.length})</h2>
  <input value={newName} onChange={(e)=>setName(e.target.value)}
  placeholder="New Course Name"
  />
  <button onClick={addCourse}>Add</button>
  <button onClick={()=>setShow(!show)}>{show? "Hide": "Show"}</button>
  {show && course.map((c) => <CourseCard key={c.id} name={c.name} students={c.student}/> 
)}
  </div>
)
};

export default function ReactBasicPage(){
  return (
    <main>
      <Header/>
      <Counter/>
      <CourseList/>
    </main>
  );
}