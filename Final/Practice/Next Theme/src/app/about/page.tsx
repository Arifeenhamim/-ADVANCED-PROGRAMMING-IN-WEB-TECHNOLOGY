// 1. Import Link from Next.js
import Link from "next/link";

export default function AboutPage() {
  return (
    <main>
      <h1>About Page</h1>
      <p>This is the about page of my Next.js app.</p>

      {/* 2. Use Link like <a>, with href = the URL */}
      <Link href="/contact">Go to Contact →</Link>
      <br />
      <Link href="/Basic_React">Go to my React page →</Link>
    </main>
  );
}