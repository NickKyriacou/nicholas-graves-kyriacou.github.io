import Image from "next/image";

export default function About() {
  return (
    <main className="mx-auto flow-root max-w-4xl p-12">
      <h1 className="text-4xl font-bold mb-6">About</h1>

      {/* Skiing photo: floats right on wider screens so the text wraps around it */}
      <Image
        src="/About-Skiing.jpg"
        alt="Nicholas skiing in the Swiss Alps"
        width={768}
        height={1024}
        className="mb-6 h-auto w-full rounded-xl sm:float-right sm:ml-8 sm:w-80"
      />

      <p className="mb-4 leading-relaxed">
      Hi, I'm Nick! I'm a data scientist and physicist currently working as a postdoctoral researcher with the ATLAS experiment at the Large Hadron Collider (LHC) near Geneva, Switzerland.
      </p>

      <p className="mb-4 leading-relaxed">
      I enjoy tackling complex problems using real data, whether that means uncovering patterns in large, unstructured datasets, developing machine-learning models, or using statistical inference tools to make concrete statements on nature. 
      My passion is in transforming complex information into actionable insights that support informed, data-driven decisions.
      </p>

      <p className="mb-4 leading-relaxed">
      Over the past six years, through my PhD and postdoctoral research, I've developed end-to-end data analysis pipelines, leveraging high-throughput computing resources and software frameworks built in Python and C++. 
      My work blends together key elements of statistical modelling, machine learning, and large-scale data processing; enabling precision measurements of fundamental physical parameters and searches for new, unexpected, phenomena.
      </p>


      <p className="mb-4 leading-relaxed">
      I'm now looking to apply my experience beyond particle physics, bringing my background in data science, machine learning, and quantitative analysis to challenging real-world problems. 
      I'm especially motivated by opportunities where rigorous analytical methods and innovative technologies can drive meaningful, human-centered outcomes.
      </p>


      <p className="mb-4 leading-relaxed">
      Outside of work, I enjoy staying active through running and soccer. 
      Having spent the past six years in Switzerland, I've developed a deep appreciation for the mountains, whether skiing in the winter or exploring alpine trails in the summer. 
      I'm also passionate about traveling, experiencing different cultures, and discovering new places and cuisines.
      </p>
    </main>

  );
}