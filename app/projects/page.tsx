import Link from "next/link";

export default function Projects() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">
        Projects & Experience
      </h1>

      <p className="mt-4 text-gray-600 dark:text-gray-400">
        Selected projects highlighting my experience in machine learning,
        statistical modeling, and production software development.
      </p>

      <div className="mt-12">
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
            Developed and optimized eVeto, a Transformer-based neural network for
            electron and hadronic tau discrimination within the ATLAS
            experiment at CERN. Implemented momentum-dependent quantile
            mapping to calibrate classifier scores and maintain uniform
            recall across predefined operating points. Exported the trained
            model to ONNX and developed C++ inference software for
            integration into the ATLAS Athena framework.
          </p>

          <span className="mt-6 inline-block font-medium text-blue-600 dark:text-blue-400">
            View Project →
          </span>
        </Link>
      </div>
    </main>
  );
}