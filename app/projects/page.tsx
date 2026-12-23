import Link from "next/link";

export default function Projects() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        Projects & Experience
      </h1>

      <p className="mt-4 text-gray-600 dark:text-gray-400">
        Selected projects highlighting my experience as a data scientist in ML development and implementation into production software,
        statistical modeling, and data analysis.
      </p>

      <div className="mt-12 space-y-8">
        <Link
          href="/projects/eveto"
          className="block rounded-xl border border-gray-200 p-8
                     transition-colors hover:border-gray-400
                     dark:border-gray-800 dark:hover:border-gray-600"
        >
          <h2 className="text-2xl font-semibold">
            eVeto: Transformer-based Electron Rejection for Tau Identification
          </h2>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            Transformers · PyTorch · Python · C++ · ONNX · ONNX Runtime · Quantile Calibration · Athena
          </p>

          <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
            Developed and optimized the eVeto, a Transformer-based neural network for
            electron and hadronic tau discrimination within the ATLAS
            experiment at CERN. Implemented a momentum-dependent quantile
            mapping to calibrate the classifiers&apos; scores and maintain uniform a
            recall across predefined operating points. Exported the trained
            model to ONNX and extended the C++ inference software for
            integration into the ATLAS software framework.
          </p>

          <span className="mt-6 inline-block font-medium text-blue-600 dark:text-blue-400">
            View Project →
          </span>
        </Link>

        <Link
          href="/projects/tausrus"
          className="block rounded-xl border border-gray-200 p-8
                     transition-colors hover:border-gray-400
                     dark:border-gray-800 dark:hover:border-gray-600"
        >
          <h2 className="text-2xl font-semibold">
            TausRUs: A Unified Multi-Task Transformer for Tau Reconstruction
          </h2>

          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            Transformers · Graph Neural Networks · Multi-Task Learning · PyTorch · Distributed Training · HPC
          </p>

          <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
            Developing TausRUs, a single machine-learning model that replaces
            the chain of separate algorithms used to reconstruct tau leptons
            in the ATLAS experiment. Starting from raw tracks and calorimeter
            energy deposits, it simultaneously identifies the particle,
            classifies its decay, labels each track, and regresses the
            four-momenta of the tau and its decay products.
          </p>

          <span className="mt-6 inline-block font-medium text-blue-600 dark:text-blue-400">
            View Project →
          </span>
        </Link>
      </div>
    </main>
  );
}