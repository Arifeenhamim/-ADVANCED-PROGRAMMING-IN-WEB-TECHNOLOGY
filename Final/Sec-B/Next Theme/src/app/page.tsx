import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page">
      <h1>Home Page</h1>
      <p>Welcome to the home page of my Next.js app.</p>
      <p>Here I am learning pages, links, components and CSS in Next.js.</p>
     <nav>
    <Link href="/About">About Page</Link>
    <Link href="/Basic_React">React Practice Page</Link>
    <Link href="/Validation">Validation Page</Link>
     </nav>
     
    </main>
  );
}