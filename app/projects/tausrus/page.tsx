// TausRUs project page.
// Text in [brackets] is placeholder to fill in. Do not add performance
// numbers or result plots until the TausRUs PUB note is publicly approved.

import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

const prose = "leading-relaxed text-gray-700 dark:text-gray-300";
const linkStyle =
  "font-medium text-blue-600 hover:underline dark:text-blue-400";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-14">
      <h2 className="mb-5 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mt-10 mb-3 text-lg font-semibold">{children}</h3>;
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
      <div className="text-2xl font-bold tracking-tight">{value}</div>
      <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        {label}
      </div>
    </div>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full
                   bg-gray-100 text-sm font-semibold text-gray-700
                   dark:bg-gray-800 dark:text-gray-300"
      >
        {n}
      </span>
      <div>
        <p className="font-semibold">{title}</p>
        <div className={`mt-1 ${prose}`}>{children}</div>
      </div>
    </li>
  );
}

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
            "Quantile Regression",
            "PyTorch",
            "Distributed Training",
            "HDF5",
            "ONNX",
            "HPC / Slurm",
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

      {/* At a glance */}
      <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat value="200M+" label="simulated jets in training" />
        <Stat value="3.5M" label="model parameters" />
        <Stat value="10" label="output heads, one model" />
        <Stat value="240" label="GPUs per training run" />
      </div>

      {/* 1. Overview */}
      <Section title="Project Overview">
        <p className={prose}>
          The tau lepton is the heaviest lepton, and it decays before it
          reaches the first layer of the ATLAS detector. What the detector
          sees is a narrow spray of charged and neutral particles that must be
          separated from the far more common jets produced by quarks and
          gluons, and from electrons that can leave a similar signature.
        </p>
        <p className={`mt-4 ${prose}`}>
          Today this is handled by a chain of separate algorithms, each with
          its own inputs, training and maintenance: vertex association, track
          classification, particle-flow reconstruction, decay-mode
          classification, identification and energy calibration. Every stage
          only sees what the stage before it passed on.
        </p>
        <p className={`mt-4 ${prose}`}>
          TausRUs replaces that chain with a single model. It reads the
          low-level detector information directly (charged-particle tracks
          and calorimeter energy deposits) and produces every reconstruction
          output at once from one shared representation. Because all tasks
          share the same encoder, what the model learns for one task (such as
          the decay structure) is available to every other task.
        </p>
        <p className={`mt-4 ${prose}`}>
          [One paragraph on what you personally owned.]
        </p>
      </Section>

      {/* 2. Architecture */}
      <Section title="Model Architecture">
        <p className={prose}>
          Each tau candidate is a <strong>variable-size, unordered set</strong>{" "}
          of heterogeneous objects: up to 20 tracks, up to 20 calorimeter
          clusters, and the seed jet that summarises the candidate as a whole.
          This is neither an image nor a table, so the model is designed for
          set-structured data. It builds on the{" "}
          <a
            href="https://doi.org/10.1103/PhysRevD.111.054015"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            Point-Edge Transformer (PET)
          </a>{" "}
          from the OmniLearned foundation-model framework, extended to handle
          several object types and many prediction tasks at once.
        </p>
      </Section>

      {/* Architecture figure: wider than the text column on large screens */}
      <figure className="relative left-1/2 mb-14 w-screen max-w-6xl -translate-x-1/2 px-6">
        <a
          href="/TausRUs_Architecture.png"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src="/TausRUs_Architecture.png"
            alt="TausRUs architecture: track, cluster and seed-jet inputs are embedded, clusters also get a kNN-graph local embedding, all tokens pass through 8 transformer blocks, class tokens pool the result, and task-specific heads produce pT quantiles, eta/phi, the tau/electron/QCD tag, decay mode and per-track classes."
            width={4800}
            height={1968}
            sizes="(min-width: 1152px) 1104px, 100vw"
            className="h-auto w-full rounded-lg border border-gray-200 dark:border-gray-800"
            priority
          />
        </a>
        <figcaption className="mx-auto mt-3 max-w-4xl text-center text-sm text-gray-500 dark:text-gray-400">
          The TausRUs architecture. Inputs (left) are embedded into a shared
          128-dimensional space, combined by eight transformer blocks
          (centre), and pooled into one representation that feeds every
          output head (right). Cell colour shows parameter count. Click to
          open at full resolution.
        </figcaption>
      </figure>

      <section className="mb-14">
        <SubHeading>1. Embedding each input type</SubHeading>
        <p className={prose}>
          Tracks (15 features), clusters (12 features) and the seed jet (3
          features) each go through their own small MLP that maps them into a
          common 128-dimensional space, so objects with different meanings
          and units become comparable tokens. A learned{" "}
          <strong>type embedding</strong> is then added so the model knows
          which kind of object each token is. There is deliberately no
          positional encoding: the model is permutation-equivariant, so the
          order in which objects are listed carries no meaning.
        </p>

        <SubHeading>2. Local structure with a kNN graph</SubHeading>
        <p className={prose}>
          The shape of a calorimeter shower is informative, so each cluster
          also gets a <strong>local embedding</strong> from its 10 nearest
          neighbours in angular space. For every cluster–neighbour pair, the
          difference in their features is encoded by an edge MLP, refined by
          two small attention blocks within the neighbourhood, and averaged.
          This graph-neural-network step captures fine-grained local geometry
          that global attention alone tends to miss, and it is added to the
          cluster&apos;s own embedding.
        </p>

        <SubHeading>3. Global context with transformers</SubHeading>
        <p className={prose}>
          All tokens (clusters, tracks, the seed jet and four learned{" "}
          <strong>class tokens</strong>) are concatenated into one sequence
          and passed through <strong>8 transformer blocks</strong> (8 heads,
          width 128). Every object can attend to every other object, which
          lets the model learn, for example, which tracks and energy deposits
          belong to the same decay product. Padded slots are masked out of
          attention and kept at exactly zero, and normalisation uses Dynamic
          Tanh instead of LayerNorm.
        </p>

        <SubHeading>4. Pooling into one shared representation</SubHeading>
        <p className={prose}>
          Rather than averaging over objects, the four class tokens{" "}
          <strong>cross-attend</strong> to the processed object tokens in two
          further attention blocks, learning what to summarise. They are
          concatenated (4 × 128 = 512) and passed through an MLP to form a
          single 512-dimensional representation of the candidate that every
          event-level head reads.
        </p>

        <SubHeading>5. Ten task-specific output heads</SubHeading>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-left text-sm">
            <thead className="border-b border-gray-200 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <tr>
                <th className="py-2 pr-4 font-medium">Head</th>
                <th className="py-2 pr-4 font-medium">Task type</th>
                <th className="py-2 font-medium">Loss</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-700 dark:divide-gray-800 dark:text-gray-300">
              <tr>
                <td className="py-2 pr-4">τ / electron / QCD-jet tagger</td>
                <td className="py-2 pr-4">3-class classification</td>
                <td className="py-2">Weighted cross-entropy</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Decay mode (1p0n … 3pXn)</td>
                <td className="py-2 pr-4">5-class classification</td>
                <td className="py-2">Cross-entropy</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">
                  Transverse momentum of τ, charged and neutral pions
                </td>
                <td className="py-2 pr-4">Quantile regression (5 quantiles)</td>
                <td className="py-2">Pinball</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">
                  Direction (η, φ) of τ, charged and neutral pions
                </td>
                <td className="py-2 pr-4">6 regressions</td>
                <td className="py-2">MSE</td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Per-track class</td>
                <td className="py-2 pr-4">4-class, one prediction per track</td>
                <td className="py-2">Cross-entropy</td>
              </tr>
            </tbody>
          </table>
        </div>

        <SubHeading>Design choices worth highlighting</SubHeading>
        <ul className={`list-disc space-y-3 pl-6 ${prose}`}>
          <li>
            <strong>Uncertainty, not just a point estimate.</strong> Momentum
            heads predict the median and the ±1σ and ±2σ quantiles with a
            pinball loss, so every prediction comes with a per-candidate
            uncertainty band.
          </li>
          <li>
            <strong>Parameter sharing across related targets.</strong> One
            momentum head serves the τ and both pion systems, conditioned on
            a learned embedding of which particle it is predicting, instead of
            three separate networks.
          </li>
          <li>
            <strong>Easier, better-conditioned targets.</strong> Momenta are
            regressed as a log-ratio to the seed jet, and directions as
            offsets from it, so the network learns a correction rather than
            an absolute value spanning orders of magnitude.
          </li>
          <li>
            <strong>Masked multi-task loss.</strong> The total loss is the sum
            over tasks, and each task only learns from examples where its
            label is defined (for example, neutral-pion targets only for
            decays that contain neutral pions, and per-track labels only for
            real tracks of true taus).
          </li>
          <li>
            <strong>Built for deployment.</strong> Padding is encoded in the
            inputs themselves, so the exported ONNX graph needs no separate
            mask inputs, and attention rows with no valid keys are handled
            explicitly so the ONNX model matches PyTorch to within 10⁻⁶.
          </li>
        </ul>
      </section>

      {/* 3. Data pipeline */}
      <Section title="Data Pipeline: From Raw Detector Data to Training-Ready Tensors">
        <p className={prose}>
          A model is only as good as its data. The training set is built from
          over 200 million simulated jets across about a dozen physics
          processes, stored as several terabytes of ROOT files. Turning that
          into something a GPU cluster can consume efficiently, without
          leaking information or introducing bias, was a project of its own.
        </p>

        <ol className="mt-8 space-y-6">
          <Step n={1} title="Streaming ingestion into HDF5">
            Each ROOT file is read in fixed-size chunks and written to a
            staging HDF5 file, one row per tau candidate, so memory stays flat
            no matter how large the input is. Every write goes to a temporary
            file that is renamed only on completion, which makes the whole job
            safely resumable after a node failure. Reworking this step to
            stream in chunks cut peak memory by a third to a half, verified to
            produce identical output.
          </Step>

          <Step n={2} title="Fixed-shape point clouds with a padding contract">
            Variable-length lists of tracks and clusters are converted to
            fixed-size arrays (20 slots each), keeping detector ordering and
            zero-padding the remainder. Energies are log-transformed. A single
            rule (&ldquo;a slot is real if and only if its energy column is
            non-zero&rdquo;) is enforced both here and in the data loader, so
            the network can infer padding from the data alone.
          </Step>

          <Step n={3} title="Label and target engineering">
            Simulation truth is turned into supervised targets for every head:
            the 3-class label, the decay mode, per-track classes mapped once
            at merge time, and momentum and direction targets for the τ and
            its decay products. Undefined targets are stored with explicit
            sentinels and masks rather than being silently dropped.
          </Step>

          <Step n={4} title="Reproducible, leak-free train / validation / test splits">
            Splits are made per file with a random generator seeded from the
            file name, so they are deterministic and reproducible across
            reruns and machines. Additional tau processes are routed entirely
            to the test set, which gives an out-of-distribution check of how
            well the model generalises to physics it never trained on.
          </Step>

          <Step n={5} title="Removing kinematic shortcuts with reweighting">
            Background jets and signal taus have very different momentum and
            angle distributions. Left alone, the classifier would learn to
            tell them apart from those alone. Backgrounds are reweighted (or
            resampled per bin) onto the tau distribution in a 2D grid of
            momentum × |η| (185 × 50 bins), with class weights correcting the
            large imbalance between sample sizes. The test set is never
            resampled, so evaluation reflects the true population.
          </Step>

          <Step n={6} title="Sharded output and a memory-mapped cache">
            The merge writes shards in parallel and exposes them as one HDF5
            virtual dataset. A memory-mapped NumPy cache (about 3 TB) then
            feeds the data loader, which groups reads by file for sequential
            I/O, shuffles deterministically per epoch, and can resume
            mid-epoch after a restart.
          </Step>

          <Step n={7} title="Input standardisation without train / serve skew">
            I audited every input feature&apos;s distribution (scale, heavy
            tails, sentinel values, discreteness) and chose a per-feature
            transform: z-scoring, an asinh transform for heavy-tailed shower
            shapes, or fixed rescaling for angles. The transform is
            implemented as a layer inside the network with its constants
            stored in the checkpoint, so the exported ONNX model carries its
            own preprocessing and production code cannot drift from training.
          </Step>

          <Step n={8} title="Testing and continuous integration">
            The pipeline is covered by an automated test suite that runs data
            loading, training, evaluation and performance plotting end-to-end
            on a 10,000-jet sample, with checked reference outputs. Every
            ONNX export is validated numerically against the PyTorch model.
          </Step>
        </ol>
      </Section>

      {/* 4. Training at scale */}
      <Section title="Training at Scale">
        <p className={prose}>
          Training runs on the Perlmutter supercomputer at{" "}
          <a
            href="https://www.nersc.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            NERSC
          </a>
          , distributed across many multi-GPU nodes with PyTorch Distributed
          Data Parallel (DDP). The main decisions behind it:
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 text-gray-500 dark:border-gray-800 dark:text-gray-400">
              <tr>
                <th className="py-2 pr-4 font-medium">Decision</th>
                <th className="py-2 pr-4 font-medium">Choice</th>
                <th className="py-2 font-medium">Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 align-top text-gray-700 dark:divide-gray-800 dark:text-gray-300">
              <tr>
                <td className="py-2 pr-4 font-medium">Parallelism</td>
                <td className="py-2 pr-4">PyTorch DDP across GPU nodes</td>
                <td className="py-2">
                  Each GPU processes a different slice of the data, so
                  training time scales down as nodes are added.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Batch size and learning rate</td>
                <td className="py-2 pr-4">
                  Per-GPU batch set by memory; learning-rate schedule tuned to
                  the resulting global batch
                </td>
                <td className="py-2">
                  The global batch grows with the number of GPUs, and a larger
                  batch needs a retuned learning rate to train stably.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Optimiser</td>
                <td className="py-2 pr-4">Lion, cosine schedule with warmup</td>
                <td className="py-2">
                  Low memory overhead and well suited to large-batch
                  training.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Speed</td>
                <td className="py-2 pr-4">
                  bf16 mixed precision and <code>torch.compile</code>
                </td>
                <td className="py-2">
                  Faster steps and lower memory use without changing the
                  model.
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Stability</td>
                <td className="py-2 pr-4">Gradient clipping</td>
                <td className="py-2">
                  Limits the effect of rare outlier batches on the weights.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* 5. Results: only after approval */}
      <Section title="Results">
        <p className={prose}>
          [Add after the PUB note is public: headline comparisons against the
          production algorithms, e.g. background rejection at fixed
          efficiency and stability against pileup, plus one figure.]
        </p>
      </Section>

      {/* 6. Status */}
      <Section title="Status">
        <p className={prose}>
          [In progress: an ATLAS public note is in preparation. Link it here
          once it is released.]
        </p>
      </Section>
    </main>
  );
}
