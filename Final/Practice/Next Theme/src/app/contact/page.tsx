import Link from "next/link";

export default function ContactPage() {
  return (
    <main>
      <h1>Contact Page</h1>
      <p>Email: hello@aiub.edu</p>

      <Link href="/about">← Back to About</Link>
      <br />
      <Link href="/courses">See all Courses →</Link>
    </main>
  );
}