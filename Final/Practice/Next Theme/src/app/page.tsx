import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      <h1>About Page</h1>
      <p>This is the about page of my Next.js app.</p>

      <Link href="/courses">See all Courses →</Link>
      <br />
      <Link href="/contact">Go to Contact →</Link>
      <br />
      <Link href="/Basic_React">Go to my React page →</Link>
    </main>
  );
}