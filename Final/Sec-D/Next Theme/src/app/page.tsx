import Link from "next/link";

export default function MainPage() {
  return (
    <main>
      <h1>Main Page</h1>
      <p>This is the main page of the Next.js application.</p>

 <Link href="/about">About</Link>
 <br />
 <Link href="/contact">Contact</Link>    
<br />
<Link href="/Basic_React">Basic React</Link>
<br />

<Link href="/courses">Courses</Link>
<br/>

<Link href="/validation">Validation</Link>
    </main>
  );
}