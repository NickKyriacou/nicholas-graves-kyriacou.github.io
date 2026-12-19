import Link from "next/link";
import Image from "next/image";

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
            "ONNX Runtime",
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
          single charged hadron, making them a significant source of
          misidentified tau candidates.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          As part of the ATLAS experiment at CERN, I developed, optimized,
          and deployed an improved eVeto, a Transformer-based deep learning classifier
          designed to distinguish jets originating from electrons from
          those produced by hadronically decaying tau leptons.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          As lead developer, I was responsible for every stage of the
          project across the full machine-learning lifecycle, from neural
          network architecture optimization and performance validation
          to model export, and associated implementation of inference
          within{" "}
          <a
            href="https://atlas-software.docs.cern.ch/athena/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Athena
          </a>
          , the ATLAS software framework responsible for managing large-scale data-processing and reconstruction workflows.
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
          of the candidate as a whole.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          The architecture follows a design similar to{" "}
          <a
            href="https://arxiv.org/abs/2505.19689"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            GN2
          </a>
          , the Transformer-based flavor-tagging algorithm used across the ATLAS
          collaboration. Each input type (tracks, clusters, and tau
          features) is first mapped to a learned
          embedding by a small MLP. A Transformer encoder then applies
          self-attention across the full, variable-length set of inputs,
          letting the model learn how the constituents relate to one
          another, before pooling them into a single representation of the
          tau candidate for classification.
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
            widths in the input-embedding and Transformer stages. 
            Given the relative complexity of the task, a
            smaller model trained more stably with better generalization.
          </li>
        </ul>

        <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
          Together, these changes alone delivered an approximately{" "}
          <strong>4× reduction in false-positive rate</strong>{" "}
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
          In practice, the eVeto is used through a set of predefined working
          points, each corresponding to a target tau efficiency
          (true-positive rate). However, the raw score distribution shifts
          with the tau&apos;s transverse momentum, so a single fixed
          threshold would accept taus at very different rates in different
          momentum ranges.
        </p>

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          To correct this, I applied a{" "}
          <strong>quantile-based flattening procedure</strong>: in bins of
          transverse momentum, each raw score is mapped to its quantile
          within the true-tau score distribution. After this
          transformation, a given threshold yields the same true-positive
          rate at every momentum value, so each working point is defined by one
          fixed cut and delivers a constant tau efficiency across the full
          range. Typically in applied data science this concept is similar 
          to a per-segment calibration, where a single threshold should mean the
          same recall in every segment. I validated the calibrated working
          points across momentum regions to confirm uniform performance.
        </p>
      </section>

      {/* Section 4: Production Deployment */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Production Deployment and Software Integration
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          To take the eVeto from a raw ML model to a production tool, I managed the extension from its
          PyTorch training environment into Athena, the
          C++ framework that runs ATLAS event reconstruction and data decoration.
        </p>

        <ul className="mt-6 list-disc space-y-3 pl-6 text-gray-700 dark:text-gray-300">
          <li>
            <strong>ONNX export:</strong> Exported the trained PyTorch
            model to ONNX, a framework-independent format, decoupling
            model training from production inference.
          </li>

          <li>
            <strong>C++ inference wrapper:</strong> Extended a C++ wrapper
            that loads the ONNX model with ONNX Runtime inside Athena,
            assembles each tau
            candidate&apos;s tracks, clusters, and kinematic features into
            model inputs, runs inference, and returns the calibrated eVeto
            score.
          </li>
        </ul>

        <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
          The result is a python-based training to C++-based delivery pipeline that brings
          a  deep-learning model into a large-scale production software framework faciltating easy usage at user-level.
        </p>
      </section>

      {/* Section 5: Results */}
      <section className="mb-14">
        <h2 className="mb-5 text-2xl font-semibold">
          Results and Impact
        </h2>

        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          The project delivered an optimized Transformer-based classifier
          together with its calibrated output integrated into ATLAS software to facilitate inference at user-level.
          With a 4x improvement in background rejection, this will continue to extend the sensitivity of precision physics measurements by the ATLAS experiment at the LHC.
        </p>

        {/* ROC Curve */}
        <figure className="mt-10">
          <Image
            src="/eVeto_ROC_WebsitePlots.png"
            alt="ROC curve comparing the Transformer-based eVeto with a legacy RNN-based model"
            width={1200}
            height={900}
            className="h-auto w-full rounded-lg border border-gray-200 dark:border-gray-800"
          />
          <figcaption className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
            Electron rejection (1/FPR) versus tau efficiency (TPR) for the new eVeto algorithm compared to the legacy RNN-based approach.
          </figcaption>
        </figure>
      </section>

    </main>
  );
}