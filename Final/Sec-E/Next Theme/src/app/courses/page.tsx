const courses=[
{id: 1 ,code: 123, name: "awt",teacher:"Mr. Kuddus",students:40},
{id: 2 ,code: 124, name: "awt_2",teacher:"Mr. Auddus",students:40},
{id: 3 ,code: 623, name: "awt_3",teacher:"Mr. Ruddus",students:38},

];

function CourseCard({
    code,
    name,
    teacher,
    students,
}:
{
    code:number;
    name:string;
    teacher:string;
    students:number;
})
{
    return(
        <div>
            <h3>
                {name}
            </h3>
            <p>Code: {code}</p>
            <p>Teacher: {teacher}</p>
            <p>Students: {students}</p>
            {students >= 40 && <p>Populer Course</p>}
            <hr />
        </div>
        
    );
}

export default function CoursePage(){
    const totalstudents = courses.reduce((sum,c)=> sum+c.students,0);
    return(
        <main>
           <h1>All the courses</h1>
            <p> Total Courses: {courses.length}</p>
            <p>Total Students: {totalstudents}</p>

            <hr />

            {courses.map((c)=>(
                <CourseCard key={c.id} code={c.code} name={c.name} teacher={c.teacher} students={c.students}/>
            )
            )}
        </main>
    )
}