"use client"

import { FaCar, FaComments, FaImage, FaNewspaper, FaProjectDiagram, FaUsers } from "react-icons/fa"

const projects = [
  {
    titleLine1: "Image Generation",
    titleLine2: "using GAN",
    Icon: FaImage,
    repo: "https://github.com/sreerammarimuthu/GAN-based-handwritten-digit-generator",
  },
  {
    titleLine1: "Sentiment Analysis",
    titleLine2: "Amazon Food Reviews",
    Icon: FaComments,
    repo: "https://github.com/sreerammarimuthu/amazon-fine-food-reviews-Sentiment-suite",
  },
  {
    titleLine1: "Meta & Few-Shot Learning",
    titleLine2: "for NYC Taxi Driver Classification",
    Icon: FaCar,
    repo: "https://github.com/sreerammarimuthu/few-shot-taxi-driver-ID",
  },
  {
    titleLine1: "Fake News Detection",
    titleLine2: "via Text Classification",
    Icon: FaNewspaper,
    repo: "https://github.com/sreerammarimuthu/fake-News-text-classifier",
  },
  {
    titleLine1: "Social Distancing Analysis",
    titleLine2: "COVID-19 with Spark RDDs",
    Icon: FaUsers,
    repo: "https://github.com/sreerammarimuthu/covid-19-social-distancing-model-spark-RDD",
  },
  {
    titleLine1: "Hadoop MapReduce Analytics",
    titleLine2: "on Social Media",
    Icon: FaProjectDiagram,
    repo: "https://github.com/sreerammarimuthu/social-media-graph-analytics-Hadoop-MR",
  },
]

export default function ResearchProjects() {
  return (
    <section id="research-projects" className="py-20 bg-black relative section-container">
      <div className="constellation-bg"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-center text-white mb-16">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1f0733] rounded-lg p-6 shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl hover:shadow-violet-700 duration-300 flex flex-col items-center text-center cursor-pointer"
            >
              <div className="mb-3">
                <project.Icon className="text-4xl text-violet-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">
                {project.titleLine1}
                <br />
                {project.titleLine2}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
