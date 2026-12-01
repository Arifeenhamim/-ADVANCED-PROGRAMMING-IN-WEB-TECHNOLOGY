// Folder "courses" + page.tsx  →  URL: /courses
// No "use client" needed: we only SHOW data (no useState, no onClick)

import Link from "next/link";

// 1. DATA: an array of course objects
const courses = [
  { id: 1, code: "CSC 4182", name: "Advanced Web Technology", teacher: "Mr. Hamim", students: 40 },
  { id: 2, code: "CSC 2106", name: "Data Structure", teacher: "Ms. Rahman", students: 35 },
  { id: 3, code: "CSC 1102", name: "Introduction to Programming", teacher: "Mr. Karim", students: 60 },
  { id: 4, code: "CSC 4233", name: "Machine Learning", teacher: "Dr. Ahmed", students: 28 },
  { id: 5, code: "CSC 3115", name: "Database Management System", teacher: "Ms. Akter", students: 45 },
];

// 2. COMPONENT + PROPS: one card for one course
function CourseCard({
  code,
  name,
  teacher,
  students,
}: {
  code: string;
  name: string;
  teacher: string;
  students: number;
}) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Code: {code}</p>
      <p>Teacher: {teacher}</p>
      <p>Students: {students}</p>

      {/* CONDITION: show only if 40 or more students */}
      {students >= 40 && <p>🔥 Popular Course</p>}
      <hr />
    </div>
  );
}

// 3. THE PAGE
export default function CoursesPage() {
  // Normal JavaScript: add up all the students
  const totalStudents = courses.reduce((sum, c) => sum + c.students, 0);

  return (
    <main>
      <h1>All Courses</h1>
      <p>Total courses: {courses.length}</p>
      <p>Total students: {totalStudents}</p>
      <hr />

      {/* LIST: .map() makes one CourseCard per course */}
      {courses.map((c) => (
        <CourseCard
          key={c.id}
          code={c.code}
          name={c.name}
          teacher={c.teacher}
          students={c.students}
        />
      ))}

      {/* LINKS to other pages */}
      <Link href="/about">← About</Link>
      {" | "}
      <Link href="/contact">Contact →</Link>
    </main>
  );
}