"use client"

import { FaBookOpen, FaExternalLinkAlt } from "react-icons/fa"

const publications = [
  {
    title: "Human-Centered Exploration of Table Unionability",
    authors: "Nina Klimenkova, Sreeram Marimuthu, Roee Shraga",
    venue: "Proceedings of the VLDB Endowment (PVLDB), Vol. 19(9) · VLDB 2026",
    link: "https://dl.acm.org/doi/abs/10.14778/3819518.3819537",
  },
  {
    title: "Right for the Wrong Reasons: A Benchmark for Hallucination and Clinical Safety in AI Health Triage",
    authors: "Sreeram Marimuthu, Roee Shraga, Xiaozhong Liu, Patricia L. Mabry",
    venue: "BioDMS Workshop @ VLDB 2026",
    link: "https://openreview.net/forum?id=N6oia01YDX",
  },
  {
    title: "Latent Profiles of Adverse Childhood Experiences and Alcohol and Drug Use in Latino College Students",
    authors: "L.A. Blanco, M. Pedus, S. Marimuthu, A.N. Dinh, F. Castro-Ramirez, et al.",
    venue: "Hispanic Journal of Behavioral Sciences · 2026",
    link: null,
  },
  {
    title: "Humans, Machine Learning, and Language Models in Union: A Cognitive Study on Table Unionability",
    authors: "Sreeram Marimuthu, Nina Klimenkova, Roee Shraga",
    venue: "HILDA Workshop @ ACM SIGMOD 2025",
    link: "https://arxiv.org/abs/2506.12990",
  },
]

export default function Publications() {
  return (
    <section id="publications" className="py-20 bg-black relative section-container">
      <div className="constellation-bg"></div>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-white mb-12">Publications</h2>
        <div className="space-y-6">
          {publications.map((pub, index) =>
            pub.link ? (
              <a
                key={index}
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start justify-between gap-4 bg-[#2d0b44] rounded-lg p-6 shadow-md hover:shadow-xl hover:shadow-violet-700 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <FaBookOpen className="text-violet-400 mt-1 shrink-0" size={20} />
                  <div>
                    <h3 className="text-lg font-semibold text-white leading-snug mb-1">{pub.title}</h3>
                    <p className="text-violet-300 text-sm mb-1">{pub.authors}</p>
                    <p className="text-gray-400 text-sm">{pub.venue}</p>
                  </div>
                </div>
                <FaExternalLinkAlt className="text-violet-400 shrink-0 mt-1" size={16} />
              </a>
            ) : (
              <div
                key={index}
                className="flex items-start gap-4 bg-[#2d0b44] rounded-lg p-6 shadow-md hover:shadow-xl hover:shadow-violet-700 transition-all duration-300 transform hover:-translate-y-1"
              >
                <FaBookOpen className="text-violet-400 mt-1 shrink-0" size={20} />
                <div>
                  <h3 className="text-lg font-semibold text-white leading-snug mb-1">{pub.title}</h3>
                  <p className="text-violet-300 text-sm mb-1">{pub.authors}</p>
                  <p className="text-gray-400 text-sm">{pub.venue}</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
