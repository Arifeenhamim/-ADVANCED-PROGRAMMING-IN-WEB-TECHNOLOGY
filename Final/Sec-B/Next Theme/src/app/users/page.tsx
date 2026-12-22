import Link from "next/link";

export default function UserPage() {
  return (
    <main className="page">
      <h1>User Page</h1>
      <p>Welcome to the user page of my Next.js app.</p>
      <p>Here I am learning pages, links, components and CSS in Next.js.</p>
     <nav>
    <Link href="/About">About Page</Link>
    <Link href="/Basic_React">React Practice Page</Link>
    <Link href="/Validation">Validation Page</Link>
     </nav>
     
    </main>
  );
}