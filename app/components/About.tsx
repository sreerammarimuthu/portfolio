import Image from "next/image";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20 bg-black relative section-container">
      <div className="constellation-bg"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[70%_30%] gap-10 items-center">
          <div className="order-2 md:order-1">
            <div className="mb-8"></div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Hi, I'm Sreeram
            </h1>
            <p className="text-gray-300 mb-6 text-justify">
              I'm a Data Scientist at Mass General Brigham and an AI researcher with a Master's from WPI. Most of my work comes back to one question: how do we make AI reliable enough to trust when the stakes are high, especially in medicine and healthcare
            </p>
            <p className="text-gray-300 mb-6 text-justify">
              My research focuses on LLM evaluation, hallucination detection and mitigation, clinical AI, human-AI interaction and NLP. Lately I've been testing how LLMs reason and fail in clinical settings, like emergency triage. I also built and published a human-in-the-loop data integration approach with LLMs (PVLDB 2026).   
            </p>
            <p className="text-gray-300 mb-6 text-justify">
              NF put it best: "What's my definition of success? Creating something no one else can."      
            </p>     
            <p className="text-gray-300 mb-6 text-justify">
              My goal is to leave the world a better place than I found it and let my work do the same.   
            </p>     
            <p className="text-gray-300 mb-6 text-justify">
              Over the past 4+ years, I've worked at Accenture as an Application Development Analyst & done research at WPI, Harvard Medical School, non-profits, the City, and a few healthcare startups.  
            </p> 
            <p className="text-gray-300 mb-6 text-justify">
              Beyond data and AI, you'll find me on the soccer field, watching a movie or anime, playing chess or out on a hiking trail.          
            </p> 
            <p className="text-gray-300 mb-6 text-justify">
              If you’re after someone who thrives on solving the complex challenges in the data/AI space, let’s connect!     
            </p> 
            <div className="flex space-x-4">
              <a
                href="https://github.com/sreerammarimuthu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-violet-400 transition-colors"
              >
                <FaGithub size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/sreeram-marimuthu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-violet-400 transition-colors"
              >
                <FaLinkedin size={24} />
              </a>
              <a
                href="mailto:sreerammarimuthu@gmail.com"
                className="text-white hover:text-violet-400 transition-colors"
              >
                <FaEnvelope size={24} />
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center item-center">
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-lg overflow-hidden">
              <img
                src="/portfolio/Sreeram.jpg"
                alt="Sreeram Marimuthu"
                className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
