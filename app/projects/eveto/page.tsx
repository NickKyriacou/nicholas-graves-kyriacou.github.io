import Link from "next/link";

export default function EvetoProject() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">

      {/* Back Navigation */}
      <Link
        href="/projects"
        className="text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        ← Back to Projects
      </Link>

      {/* Project Header */}
      <header className="mt-10 mb-12">
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-gray-500">
          Machine Learning Engineering · ATLAS / CERN
        </p>

        <h1 className="text-4xl font-bold leading-tight tracking-tight">
          eVeto: Transformer-based Electron Rejection for Tau Identification
        </h1>

        <p className="mt-4 text-gray-600 dark:text-gray-400">
          Lead Developer · 2025–2026 · ATLAS Tau Working Group
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[
            "Transformers",
            "PyTorch",
            "Python",
            "C++",
            "ONNX",
            "Quantile Calibration",
            "Athena",
          ].map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm
                         text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>
      </header>

      {/* Section 1: Overview */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Project Overview
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Accurate particle identification is a critical component of
          experimental particle physics, particularly when distinguishing
          between particles that produce similar signatures within a detector.
          Electrons are a prime example: they can leave a narrow track and
          energy deposit that closely mimics a tau lepton decaying to a
          single charged hadron, making them a major source of
          misidentified tau candidates.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          As part of the ATLAS experiment at CERN, I developed, optimized,
          and deployed eVeto, a Transformer-based deep learning classifier
          designed to distinguish jets originating from electrons from
          those produced by hadronically decaying tau leptons.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          As lead developer, I was responsible for every stage of the
          project across the full machine-learning lifecycle, from neural
          network architecture optimization and performance validation
          to model export, C++ inference implementation, and integration
          into{" "}
          <a
            href="https://atlas-software.docs.cern.ch/athena/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Athena
          </a>
          , the ATLAS software framework responsible for managing
          large-scale event simulation, reconstruction, and
          data-processing workflows.
        </p>
      </section>

      {/* Section 2: Model Development */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Model Development and Optimization
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          The model takes three groups of inputs describing each tau
          candidate: reconstructed charged-particle <strong>tracks</strong>,{" "}
          <strong>calorimeter clusters</strong> (energy deposits in the
          detector), and <strong>higher-level kinematic features</strong>{" "}
          of the candidate as a whole. These are encoded by MLP-based input
          embeddings and processed by Transformer stages.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          I improved the model along two directions: the information it
          sees, and its size.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-700 dark:text-gray-300">
          <li>
            <strong>Input refinement:</strong> Removed unnecessary and
            redundant variables from all three input collections, so the
            model no longer had to learn around redundant information.
          </li>

          <li>
            <strong>Richer low-level information:</strong> Expanded the
            hit-level information drawn from several components of the
            detector, giving the model finer-grained detail with which to
            separate electrons from taus.
          </li>

          <li>
            <strong>Right-sizing the model:</strong> Reduced the MLP hidden
            widths in the input-embedding and Transformer stages. The
            smaller model trained more stably and generalized better.
          </li>

          <li>
            <strong>Model validation:</strong> Evaluated each change
            using ROC-based analysis and classification metrics.
          </li>
        </ul>

        <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
          Together, these changes alone delivered a{" "}
          <strong>2.5× reduction in false-positive rate</strong>{" "}
          (electrons misclassified as taus) at a fixed true-positive rate:
          60% fewer false positives at the same recall.
        </p>
      </section>

      {/* Section 3: Calibration */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Model Calibration and Robustness
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          An important challenge in developing the eVeto classifier was
          ensuring consistent identification performance across a broad
          range of tau transverse momenta.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          Because the classifier&apos;s output distribution varies with
          particle momentum, a fixed classification threshold can introduce
          momentum-dependent variations in signal efficiency, resulting
          in inconsistent performance across different regions of the
          physics phase space.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          To address this, I developed a{" "}
          <strong>quantile-based score calibration algorithm</strong>{" "}
          that transforms the raw classifier output using
          momentum-dependent quantile mapping. The transformation is
          constructed around predefined working points corresponding
          to target signal efficiencies (true-positive rates), ensuring
          that these operating points remain constant across the tau
          transverse-momentum range.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          This approach enables the use of fixed decision thresholds
          on the calibrated classifier output while maintaining uniform
          signal efficiency across different momentum regions.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-700 dark:text-gray-300">
          <li>
            <strong>Quantile-based calibration:</strong> Developed a
            momentum-dependent quantile-mapping procedure to transform
            raw classifier scores into a calibrated output.
          </li>

          <li>
            <strong>Operating-point optimization:</strong> Defined
            and calibrated classification working points corresponding
            to predefined target signal efficiencies.
          </li>

          <li>
            <strong>Performance uniformity:</strong> Achieved
            momentum-independent signal efficiency at the calibrated
            working points.
          </li>

          <li>
            <strong>Model validation:</strong> Evaluated classifier
            performance across different momentum regions to ensure
            consistent particle identification.
          </li>
        </ul>
      </section>

      {/* Section 4: Production Deployment */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Production Deployment and Software Integration
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Beyond model development, I implemented the inference
          infrastructure required to integrate the classifier into
          the ATLAS reconstruction software.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-700 dark:text-gray-300">
          <li>
            <strong>ONNX model export:</strong> Converted the trained
            PyTorch Transformer model into ONNX format for deployment outside
            its original training environment.
          </li>

          <li>
            <strong>C++ inference implementation:</strong> Developed
            software components required to execute neural network
            inference within Athena.
          </li>

          <li>
            <strong>Integration validation:</strong> Validated the
            model&apos;s behavior following integration into the
            ATLAS reconstruction environment.
          </li>
        </ul>

        <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
          This work bridged the gap between Python-based machine-learning
          development and C++ production inference within a large-scale
          scientific software framework.
        </p>
      </section>

      {/* Section 5: Results */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Results and Impact
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          The project delivered an optimized Transformer-based classifier
          with a calibrated output and a C++ inference implementation
          integrated into the ATLAS software, making it available to
          analyses across the collaboration to improve sensitivity in
          precision measurements.
        </p>

        {/* ROC curve: hidden until the plot is ready. To show it, replace
            this comment with an <Image> of the plot and a caption. */}
      </section>

    </main>
  );
}