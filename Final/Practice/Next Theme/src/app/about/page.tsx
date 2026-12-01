// Folder "about" + page.tsx  →  URL: /about
// No "use client" needed: no useState, no onClick here

export default function AboutPage() {
  return (
    <main>
      <h1>About Page</h1>
      <p>This is the about page of my Next.js app.</p>
    </main>
  );
}