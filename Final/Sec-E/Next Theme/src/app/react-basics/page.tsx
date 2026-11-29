"use clint";// usesate , use effect , onclick

import{ useState, useEffect } from "react";
import { effect } from "zod/v3";
// component
function Header() {
  return <h1 className="text- 3x1 font- bold">My 1st React Code</h1>;
}

// Props (Typescript=using for the name is text , student is number)

function CourseCard({name,students}:{name:string;students:number}){
  return(
    <div className="my-2 rounded-lg border p-3">
<h3 className="font-semibold">{name}</h3>
<p>{students} students</p>
{students >=40 && <p>Populer Course</p> }
    </div>
  );
}

// State and Events
function Counter(){
  const [count, setCount] = useState(0);

  //use effect
  useEffect(() =>{
    document.title ="Count: "+count;
  },[count]);
  return(
    <div className="my-4 rounder-ig border p-3">
    <h3 className="font-semibold">Counter: {count} </h3>
    <button onClick={()=> setCount(count+1)} className=" mr-2 rounder border px-3">+1</button>
    <button onClick={()=> setCount(count-1)} className=" mr-2 rounder border px-3">-1</button>
    <button onClick={()=> setCount(0)} className=" mr-2 rounder border px-3">reset</button>
    <p>{count>= 0? "Positive": "Negative"}</p>

    </div>
  )
}
