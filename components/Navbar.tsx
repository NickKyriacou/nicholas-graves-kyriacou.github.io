import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 py-4">
      <div className="mx-auto flex max-w-5xl justify-center gap-8">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/resume">Resume</Link>
        <Link href="/publications">Publications</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}