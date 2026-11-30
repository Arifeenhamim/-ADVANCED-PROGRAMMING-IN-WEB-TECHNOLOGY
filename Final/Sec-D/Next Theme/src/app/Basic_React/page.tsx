"use client";
import { count } from "console";
import { useState, useEffect } from "react";
import "./basic.css";

function Header(){
  return <h1>Welcome to React</h1>;
}

function CourseCard({name,students}: {name: string; students:number})
{
 return(
  <div>
    <h3>{name}</h3>
  <p>{students} students</p>
  {students >=40 && <p> Populer Course </p>}
  </div>
 )
}

function Counter(){
  const [count, setCount] = useState(0);


useEffect(()=>{
  document.title ="Count: "+count;
},[count]);

return(
  <div>
    <h3>Counter: {count}</h3>
    <button onClick={()=>setCount(count+1)}>+1</button>
    <button onClick={()=>setCount(count-1)}>-1</button>
    <button onClick={()=>setCount(0)}>Reset</button>
    <p> {count >=0 ? "Postive": "Negative"}</p>
  </div>
);

}

function Courselist()
{
  const [course, setCourse]= useState([
    {id: 1, name:"AWT",students:40},
    {id: 2, name:"AWT B",students:30},
  ]);


const [newName,setName] = useState("");

const [show, setShow] = useState(true);

function addCourse(){
  if (newName==="") return;

setCourse ([...course,{id:Date.now(),name: newName, students: 0}]);
setName("");
}

return(

  <div>
    <h2>Courses ({course.length})</h2>
    <input
    value={newName}
    onChange={(e)=> setName(e.target.value)}
    placeholder="New Course Name"
    />

    <button onClick={addCourse}>ADD</button>
    <button onClick={()=>setShow(!show)}>{show ? "Hide" : "Show"}</button>
    {show && course.map((c)=>(<CourseCard key={c.id} name={c.name} students={c.students} />))}
  </div>
);
}

export default function ReactBasicPage(){
  return (
    <main>
      <Header/>
      <Counter/>
      <Courselist/>
    </main>
  )
}
