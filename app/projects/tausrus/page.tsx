// TausRUs project page.
// Text in [brackets] is placeholder to fill in.
// WARNING: the Results section uses figures labelled "ATLAS Simulation
// Internal" and numbers from the draft PUB note. Do not push or deploy until
// they are replaced with the approved public versions.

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

function ResultFigure({
  src,
  width,
  height,
  alt,
  caption,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}) {
  return (
    <figure>
      <a href={src} target="_blank" rel="noopener noreferrer">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 640px) 420px, 100vw"
          className="h-auto w-full rounded-lg border border-gray-200 bg-white dark:border-gray-800"
        />
      </a>
      <figcaption className="mt-3 text-sm text-gray-500 dark:text-gray-400">
        {caption}
      </figcaption>
    </figure>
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
        <Stat value="3.8M" label="model parameters" />
        <Stat value="10" label="output heads, one model" />
        <Stat value="25" label="training epochs" />
        <Stat value="4× A40" label="GPUs, single-node DDP" />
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

        <SubHeading>2. Local structure with kNN graphs</SubHeading>
        <p className={prose}>
          How energy deposits and tracks sit relative to their neighbours is
          informative, so clusters and tracks each also get a{" "}
          <strong>local embedding</strong> from their 10 nearest neighbours in
          angular space. There are two separate graphs, each with its own
          weights: clusters connect only to other clusters, capturing the
          shape of the calorimeter shower, and tracks connect only to other
          tracks. For every object–neighbour pair, the difference in their
          features is encoded by an edge MLP, refined by two small attention
          blocks within the neighbourhood, and averaged. This
          graph-neural-network step captures fine-grained local geometry that
          global attention alone tends to miss, and it is added to each
          object&apos;s own embedding.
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
          A model is only as good as its data. The full prepared dataset
          contains over 200 million simulated jets across about a dozen
          physics processes, stored as several terabytes of ROOT files;
          individual trainings draw a class-balanced, resampled subset from
          it (step 5). Turning that into something a GPU cluster can consume
          efficiently, without leaking information or introducing bias, was a
          project of its own.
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
          The model shown here was trained for 25 epochs on a single node
          with four NVIDIA A40 GPUs, using PyTorch Distributed Data Parallel
          (DDP). The same code scales to multi-node runs on the Perlmutter
          supercomputer at{" "}
          <a
            href="https://www.nersc.gov/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            NERSC
          </a>
          . The main decisions behind it:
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
                <td className="py-2 pr-4">PyTorch DDP across GPUs</td>
                <td className="py-2">
                  Each GPU processes a different slice of the data, so
                  training time scales down as GPUs are added.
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
                <td className="py-2 pr-4">
                  AdamW with weight decay, cosine schedule with warmup
                </td>
                <td className="py-2">
                  Robust, well-understood default; decoupled weight decay
                  regularises the model, and warmup avoids unstable early
                  updates.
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
          Every output of TausRUs is benchmarked against the dedicated
          algorithm that ATLAS currently uses for that task, on held-out
          simulated data. For classification, the key metric is{" "}
          <strong>background rejection</strong> (1 / false-positive rate) at a
          fixed <strong>signal efficiency</strong> (true-positive rate). For
          regression, it is the <strong>resolution</strong>: the width of the
          central 68% of the prediction-to-truth distribution.
        </p>

        {/* Identification */}
        <SubHeading>Identification: tau vs. jet vs. electron</SubHeading>
        <p className={prose}>
          The primary task is telling genuine taus apart from the far more
          common quark/gluon jets and from electrons. Across the full range of
          working points, TausRUs rejects 20–30% more jets than the current
          state-of-the-art transformer classifier (GNTau), a dedicated model
          for this one task, and 4–10× more than the legacy RNN. The gain is
          largest for electrons: TausRUs improves on the current dedicated
          electron veto by 10–20×, for example a rejection of roughly 500
          compared with 50 at 98% tau efficiency, from the same model rather
          than a separate one.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <ResultFigure
            src="/TausRUs_TauID_ROC.png"
            width={1826}
            height={1710}
            alt="QCD-jet rejection versus tau efficiency for TausRUs, GNTau and the RNN"
            caption="Quark/gluon-jet rejection versus tau efficiency, compared with the current transformer (GNTau) and legacy RNN classifiers."
          />
          <ResultFigure
            src="/TausRUs_EleRej_ROC.png"
            width={1826}
            height={1710}
            alt="Electron rejection versus tau efficiency for TausRUs and the RNN"
            caption="Electron rejection versus tau efficiency, compared with the current RNN-based electron veto."
          />
        </div>

        {/* Decay structure */}
        <SubHeading>Decay structure</SubHeading>
        <p className={prose}>
          Beyond <em>whether</em> a candidate is a tau, TausRUs predicts{" "}
          <em>how</em> it decayed: the number of charged and neutral pions
          (the decay mode). It reaches 79% overall accuracy across the five
          classes, compared with 76% for a model trained only for this task
          and 60% for the legacy particle-flow approach. Most remaining
          confusion is between modes that differ by one neutral pion: 41% of
          true 1pXn decays are labelled 1p1n, because the extra neutral pions
          are hard to resolve in the calorimeter.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <ResultFigure
            src="/TausRUs_DecayMode_Confusion.png"
            width={1956}
            height={1726}
            alt="Normalised decay-mode confusion matrix for TausRUs"
            caption="Decay-mode confusion matrix, normalised per true decay mode (each column sums to one)."
          />
        </div>

        <p className={`mt-8 ${prose}`}>
          The per-track head labels every track around the candidate as
          coming from the tau decay, from a photon conversion, from the
          surrounding event (isolation), or as a fake or pileup track. Tracks
          it assigns to the tau decay are 97% pure, fake tracks 99% and
          isolation tracks 82%; conversion tracks, which are rare and look
          much like fakes, remain the hardest class. Summing the charges of
          the tracks assigned to the tau gives its electric charge, which
          TausRUs reconstructs correctly for 82–87% of taus across most of
          the momentum range. That matches the current dedicated track
          classifier, with a small gain at the lowest momenta, even though
          TausRUs learns it as one of many tasks rather than as its only
          objective.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <ResultFigure
            src="/TausRUs_TrackClass_Confusion.png"
            width={1886}
            height={1656}
            alt="Normalised per-track classification confusion matrix for TausRUs: tau, conversion, isolation and fake tracks"
            caption="Per-track classification: tau-decay (TT), conversion (CT), isolation (IT) and fake (FT) tracks. Normalised per predicted class, so the diagonal is the purity of each prediction."
          />
          <ResultFigure
            src="/TausRUs_Charge_Eff_vs_pT.png"
            width={1792}
            height={1746}
            alt="Tau charge assignment efficiency versus true tau pT for TausRUs and the RNN track classifier"
            caption="Charge reconstruction efficiency versus true tau momentum, compared with the current RNN-based track classifier."
          />
        </div>

        {/* Vertexing */}
        <SubHeading>Finding the tau&apos;s production vertex</SubHeading>
        <p className={prose}>
          Each collision event contains many interaction points (vertices),
          and downstream reconstruction needs the one the tau came from.
          Choosing it from the tracks that TausRUs classifies as tau-decay
          tracks finds the correct vertex more often than the current
          algorithm (TJVA) at every momentum. The gain is largest for
          low-momentum taus, where most taus lie: in the lowest bin the
          efficiency rises from about 88% to 91%. Both methods converge near
          99% at the highest momenta. Here a better per-track classifier directly improves a
          separate reconstruction step without any extra model.
        </p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <ResultFigure
            src="/TausRUs_Vertex_Eff_vs_pT.png"
            width={1894}
            height={2055}
            alt="Tau production-vertex finding efficiency versus true tau pT for TausRUs and TJVA, with ratio panel"
            caption="Efficiency of choosing the correct tau production vertex versus true tau momentum, compared with TJVA. The lower panel shows the ratio."
          />
        </div>

        {/* Momentum regression */}
        <SubHeading>Momentum regression: the tau and its decay products</SubHeading>
        <p className={prose}>
          The same model regresses the momentum of the visible tau and of its
          charged- and neutral-pion systems, each compared with the method
          ATLAS currently uses for that quantity.
        </p>
        <ul className={`mt-4 list-disc space-y-3 pl-6 ${prose}`}>
          <li>
            <strong>Tau:</strong> the best resolution of the three methods
            across the full range, from about 9% at low momentum to 4% above
            250 GeV. That is about 30% better than the current calibration at
            low momentum, where most taus lie, and 15–20% better at high
            momentum.
          </li>
          <li>
            <strong>Charged pions:</strong> the track measurement is slightly
            more precise at low momentum, but its resolution degrades quickly
            as tracks straighten. Above about 90 GeV TausRUs is better, by
            nearly a factor of two at the highest momenta (8% vs. 15%).
          </li>
          <li>
            <strong>Neutral pions:</strong> the hardest quantity to measure.
            TausRUs improves on the current reconstruction everywhere, by
            about 5 percentage points at low momentum and more than 8 at high
            momentum.
          </li>
        </ul>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ResultFigure
            src="/TausRUs_TauPt_Resolution.png"
            width={1776}
            height={1711}
            alt="Tau transverse-momentum resolution versus seed-jet pT for TausRUs, PanTau and the Combined reconstruction"
            caption="Tau momentum resolution, compared with the two current calibrations."
          />
          <ResultFigure
            src="/TausRUs_ChargedPionPt_Resolution.png"
            width={1776}
            height={1711}
            alt="Charged-pion transverse-momentum resolution versus seed-jet pT for TausRUs and the matched track"
            caption="Charged-pion momentum resolution, compared with the matched reconstructed track."
          />
          <ResultFigure
            src="/TausRUs_NeutralPionPt_Resolution.png"
            width={1842}
            height={1711}
            alt="Neutral-pion transverse-momentum resolution versus seed-jet pT for TausRUs and PanTau"
            caption="Neutral-pion momentum resolution, compared with the current particle-flow reconstruction."
          />
        </div>
        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
          All three: resolution (68% interval, lower is better) versus
          seed-jet momentum.
        </p>

        <SubHeading>Where it still falls short</SubHeading>
        <p className={prose}>
          Not every output beats the specialist algorithms yet. The predicted
          tau direction is unbiased and more precise than the current
          reconstruction for low-momentum taus, but above about 100 GeV the
          η resolution levels off at roughly twice that of the current method,
          which keeps improving as the tracks get stiffer. Low-momentum
          charged pions are still measured slightly better by their tracks,
          and conversion tracks remain the weakest class of the track
          classifier. These are the main targets for the next iteration.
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
