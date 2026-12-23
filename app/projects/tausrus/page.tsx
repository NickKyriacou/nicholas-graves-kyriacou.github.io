// Skeleton for app/projects/tausrus/page.tsx
// Mirrors the layout and Tailwind classes of app/projects/eveto/page.tsx.
// Text in [brackets] is placeholder to fill in. Do not add result numbers or
// plots until the TausRUs PUB note is publicly approved.
// When adding the Results figure, also add: import Image from "next/image";

import Link from "next/link";

const prose = "leading-relaxed text-gray-700 dark:text-gray-300";

export default function TausrusProject() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/projects"
        className="text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Back to Projects
      </Link>

      {/* Header */}
      <header className="mt-10 mb-12">
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-gray-500">
          Machine Learning Research · ATLAS / CERN
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight">
          TausRUs: A Unified Multi-Task Transformer for Tau Reconstruction
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          [Your role] · [2025–2026] · ATLAS Tau Working Group
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Transformers",
            "Graph Neural Networks",
            "Multi-Task Learning",
            "PyTorch",
            "Distributed Training",
            "ONNX",
            "HPC (NERSC)",
          ].map((t) => (
            <span
              key={t}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {t}
            </span>
          ))}
        </div>
      </header>

      {/* 1. Overview: the problem and the one-model idea */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">Project Overview</h2>
        <p className={prose}>
          [Tau leptons decay before reaching the detector; reconstructing them
          today takes a chain of separate algorithms: vertex association,
          track classification, particle flow, decay-mode classification,
          identification and energy calibration.]
        </p>
        <p className={`mt-4 ${prose}`}>
          [TausRUs replaces that chain with one model that reads the raw
          tracks and calorimeter clusters and predicts every output at
          once.]
        </p>
        <p className={`mt-4 ${prose}`}>
          [What you personally owned. Keep this to one paragraph.]
        </p>
      </section>

      {/* 2. Before/after figure: many algorithms -> one model */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">From Many Algorithms to One Model</h2>
        <p className={prose}>
          [Simple diagram: standard chain on the left, TausRUs on the right.
          Draw your own; do not reuse ATLAS figures before approval.]
        </p>
      </section>

      {/* 3. Architecture */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">Model Architecture</h2>
        <p className={prose}>
          [Point-Edge Transformer backbone: per-object MLP embeddings, a
          k-nearest-neighbour graph over clusters for local geometry, 8
          self-attention blocks across tracks, clusters and the seed jet,
          then class-token cross-attention into task heads.]
        </p>
        <ul className={`mt-6 list-disc space-y-3 pl-6 ${prose}`}>
          <li><strong>Identification:</strong> [tau vs. quark/gluon jet vs. electron]</li>
          <li><strong>Decay mode:</strong> [prong and neutral-pion multiplicity]</li>
          <li><strong>Per-track classification:</strong> [tau / conversion / isolation / fake]</li>
          <li><strong>Regression:</strong> [tau, charged-pion and neutral-pion four-momenta]</li>
        </ul>
      </section>

      {/* 4. Data and training engineering: your contributions */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">Data Pipeline and Training at Scale</h2>
        <ul className={`list-disc space-y-3 pl-6 ${prose}`}>
          <li><strong>[Resampling and class balance]:</strong> [kinematic reweighting so the model cannot cheat on seed-jet pT/eta]</li>
          <li><strong>[Input standardization]:</strong> [...]</li>
          <li><strong>[Multi-task loss balancing]:</strong> [how tasks are masked and weighted]</li>
          <li><strong>[Distributed training on HPC]:</strong> [scale, hardware, throughput]</li>
          <li><strong>[CI and evaluation tooling]:</strong> [automated performance plots]</li>
        </ul>
      </section>

      {/* 5. Results: only after approval */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">Results</h2>
        <p className={prose}>
          [Headline comparisons against the production baselines, e.g.
          background rejection at fixed efficiency, stability against
          pileup. Fill in from the published note only.]
        </p>
        {/*
        <figure className="mt-10">
          <Image
            src="/TausRUs_TauID_ROC.png"
            alt="..."
            width={1200}
            height={900}
            className="h-auto w-full rounded-lg border border-gray-200 dark:border-gray-800"
          />
          <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
            ...
          </figcaption>
        </figure>
        */}
      </section>

      {/* 6. Status and links */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">Status</h2>
        <p className={prose}>
          [In progress: ATLAS PUB note in preparation. Link the note here
          once it is public.]
        </p>
      </section>
    </main>
  );
}
