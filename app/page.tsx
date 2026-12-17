import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">

      {/* Profile Image */}
      <Image
        src="/NicholasKyriacou-Headshot.jpg"
        alt="Nicholas Kyriacou"
        width={260}
        height={260}
        className="mb-8 h-[260px] w-[260px] rounded-full object-cover object-[50%_52%]"
      />

      {/* Name */}
      <h1 className="text-5xl font-bold">
        Nicholas Kyriacou
      </h1>

      {/* Title */}
      <p className="mt-4 text-xl text-gray-600">
        Data Scientist | ML Engineer | Physicist
      </p>

      {/* Blank Placeholder Area */}
      <div className="mt-10 h-24" />

      {/* Links */}
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="/Nicholas-Graves-Kyriacou-CV.pdf"
          download
          className="rounded-lg border px-5 py-2 hover:bg-gray-100"
        >
          Resume
        </a>

        <a
          href="/Nicholas-Graves-Kyriacou-PhD-Thesis.pdf"
          download
          className="rounded-lg border px-5 py-2 hover:bg-gray-100"
        >
          PhD Thesis
        </a>

        <a
          href="https://gitlab.cern.ch/nkyriaco"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border px-5 py-2 hover:bg-gray-100"
        >
          GitLab
        </a>

        <a
          href="https://www.linkedin.com/in/nicholas-kyriacou-47926b244"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border px-5 py-2 hover:bg-gray-100"
        >
          LinkedIn
        </a>

        <a
          href="https://orcid.org/0000-0002-8523-5954"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border px-5 py-2 hover:bg-gray-100"
        >
          ORCID
        </a>
      </div>
    </main>
  );
}