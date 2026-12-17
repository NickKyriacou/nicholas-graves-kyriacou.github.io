type Publication = {
  title: string;
  collaboration: string;
  year: number;
  journal: string;
  arxiv?: string;
  Url?: string;
  status?: string;
};

const publications: Publication[] = [
  {
    title: "Cross-section measurements of boosted Higgs boson production in final states with pairs of hadronically decaying τ-leptons with the ATLAS experiment",
    collaboration: "ATLAS Collaboration",
    year: 2026,
    journal: "Journal of High Energy Physics (JHEP)",
    status: "Accepted, Under Journal Proof Review",
    arxiv: "2607.22193",
    Url: "https://arxiv.org/abs/2607.22193",
  },
  {
    title: "HL-LHC prospects for the measurement of triple-Higgs production in the final state at the ATLAS experiment",
    collaboration: "ATLAS Collaboration",
    year: 2025,
    journal: "ATLAS Publication Note",
    Url: "https://atlas.web.cern.ch/Atlas/GROUPS/PHYSICS/PUBNOTES/ATL-PHYS-PUB-2025-003/",
  },
  {
    title: "Highlights of the HL-LHC physics projections by ATLAS and CMS",
    collaboration: "ATLAS and CMS Collaborations",
    year: 2025,
    journal: "European Strategy Update",
    arxiv: "2504.00672",
    Url: "https://arxiv.org/abs/2504.00672"
  },
  {
    title: "Measurements and interpretation of the Higgs boson differential and production mode cross sections at √s = 13.6 TeV with the ATLAS detector",
    collaboration: "ATLAS Collaboration",
    year: 2025,
    journal: "ATLAS Conference Proceeding",
    Url: "https://atlas.web.cern.ch/Atlas/GROUPS/PHYSICS/CONFNOTES/ATLAS-CONF-2025-002/",
  },
  {
    title: "A search for triple Higgs boson production in the 6b final state using pp collisions at √s = 13 TeV with the ATLAS detector",
    collaboration: "ATLAS Collaboration",
    year: 2025,
    journal: "Physical Review D 111 (2025) 032006",
    arxiv: "2411.02040",
    Url: "https://arxiv.org/abs/2411.02040",
  },
  {
    title: "Measurement of the H→γγ and H→ZZ*→4ℓ cross-sections in pp collisions at √s = 13.6 TeV with the ATLAS detector",
    collaboration: "ATLAS Collaboration",
    year: 2024,
    journal: "European Physical Journal C 84 (2024) 78",
    arxiv: "2306.11379",
    Url: "https://arxiv.org/abs/2306.11379", 
  },
  {
    title: "Search for Higgs boson pair production in association with a vector boson in pp collisions at √s = 13 TeV with the ATLAS detector",
    collaboration: "ATLAS Collaboration",
    year: 2023,
    journal: "European Physical Journal C 83 (2023) 519",
    arxiv: "2210.05415",
    Url: "https://arxiv.org/abs/2210.05415",
  },
];

type ScienceCommunication = {
  title: string;
  publisher: string;
  year: number;
  date: string;
  type: string;
  url: string;
  description: string;
};

const scienceCommunication: ScienceCommunication[] = [
  {
    title:
      "Why stop at two? ATLAS hunts for the production of three Higgs bosons",
    publisher: "ATLAS Experiment, CERN",
    year: 2024,
    date: "8 November 2024",
    type: "Physics Briefing",
    url: "https://atlas.cern/Updates/Briefing/First-Tri-Higgs-Search",
    description: "An accessible overview of the first LHC search for triple-Higgs boson production, highlighting the role of ML for signal extraction and data-driven background modelling, and the first constraints on the quartic Higgs self-coupling.",
  },
];

const thesis = {
  title: "Studying Production of Multiple Higgs Bosons at the Large Hadron Collider",
  degree: "Doctor of Philosophy in Physics",
  institution: "University of Michigan",
  year: 2025,
  // Abstract, one string per paragraph
  description: [
    "First-ever search for triple Higgs boson production and simultaneous constraint of Higgs trilinear and quartic self-coupling modifiers in high-energy physics. This search was performed using 126 fb⁻¹ of data collected by the ATLAS detector in pp collisions at a center-of-mass energy of 13 TeV.",
  ],
  url: "/Nicholas-Graves-Kyriacou-PhD-Thesis.pdf",
  doi: "10.7302/25604",
  doiUrl: "https://dx.doi.org/10.7302/25604",
};

export default function Publications() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">

      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight">
          Publications
        </h1>

        <p className="mt-4 text-gray-500 dark:text-gray-400">
          Selected academic contributions and scientific publications.
        </p>
      </div>

      {/* Publications List */}
      <div className="space-y-6">
        {publications.map((publication, index) => (
          <article
            key={index}
            className="rounded-xl border border-gray-200 p-6
                       transition-colors hover:border-gray-400
                       dark:border-gray-800 dark:hover:border-gray-600"
          >
            {/* Year */}
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {publication.year}
            </span>

            {/* Title */}
            <h2 className="mt-2 text-xl font-semibold leading-relaxed">
              {publication.title}
            </h2>

            {/* Collaboration */}
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              {publication.collaboration}
            </p>

            {/* Journal */}
            <p className="mt-1 text-sm italic text-gray-500 dark:text-gray-400">
              {publication.journal}
            </p>

            {/* Status */}
            {publication.status && (
              <p className="mt-2 text-sm font-medium text-amber-600 dark:text-amber-400">
                {publication.status}
              </p>
            )}

            {/* Link */}
            {(publication.Url || publication.arxiv) && (
              <div className="mt-4">
                {publication.Url ? (
                  <a
                    href={publication.Url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-md border
                               border-gray-300 px-3 py-1.5
                               text-sm font-medium
                               transition-colors hover:bg-gray-100
                               dark:border-gray-700
                               dark:hover:bg-gray-800"
                  >
                    {publication.arxiv ? `arXiv:${publication.arxiv}` : "View note"} ↗
                  </a>
                ) : (
                  <span
                    className="inline-flex rounded-md border
                               border-gray-200 px-3 py-1.5
                               text-sm text-gray-500
                               dark:border-gray-800"
                  >
                    arXiv:{publication.arxiv}
                  </span>
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      {/* PhD Thesis */}
      <h2 className="mt-16 mb-6 text-2xl font-bold tracking-tight">
        PhD Thesis
      </h2>

      <article
        className="rounded-xl border border-gray-200 p-6
                   transition-colors hover:border-gray-400
                   dark:border-gray-800 dark:hover:border-gray-600"
      >
        {/* Year */}
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          {thesis.year}
        </span>

        {/* Title */}
        <h3 className="mt-2 text-xl font-semibold leading-relaxed">
          {thesis.title}
        </h3>

        {/* Degree & Institution */}
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          {thesis.degree}
        </p>
        <p className="mt-1 text-sm italic text-gray-500 dark:text-gray-400">
          {thesis.institution}
        </p>

        {/* Abstract */}
        <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
          {thesis.description.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* Link */}
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={thesis.doiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border
                       border-gray-300 px-3 py-1.5
                       text-sm font-medium
                       transition-colors hover:bg-gray-100
                       dark:border-gray-700
                       dark:hover:bg-gray-800"
          >
            DOI:{thesis.doi} ↗
          </a>

          <a
            href={thesis.url}
            download
            className="inline-flex rounded-md border
                       border-gray-300 px-3 py-1.5
                       text-sm font-medium
                       transition-colors hover:bg-gray-100
                       dark:border-gray-700
                       dark:hover:bg-gray-800"
          >
            Download thesis (PDF) ↓
          </a>
        </div>
      </article>

      {/* Science Communication */}
      <h2 className="mt-16 mb-6 text-2xl font-bold tracking-tight">
        Science Communication
      </h2>

      <div className="space-y-6">
        {scienceCommunication.map((item, index) => (
          <article
            key={index}
            className="rounded-xl border border-gray-200 p-6
                       transition-colors hover:border-gray-400
                       dark:border-gray-800 dark:hover:border-gray-600"
          >
            {/* Date */}
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {item.date}
            </span>

            {/* Title */}
            <h3 className="mt-2 text-xl font-semibold leading-relaxed">
              {item.title}
            </h3>

            {/* Publisher & Type */}
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
              {item.publisher}
            </p>
            <p className="mt-1 text-sm italic text-gray-500 dark:text-gray-400">
              {item.type}
            </p>

            {/* Description */}
            <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
              {item.description}
            </p>

            {/* Link */}
            <div className="mt-4">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-md border
                           border-gray-300 px-3 py-1.5
                           text-sm font-medium
                           transition-colors hover:bg-gray-100
                           dark:border-gray-700
                           dark:hover:bg-gray-800"
              >
                Read briefing ↗
              </a>
            </div>
          </article>
        ))}
      </div>

    </main>
  );
}