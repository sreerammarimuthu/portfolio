export default function Projects() {
  const projects = [
    {
      title: "Frailty Detection & Management",
      repo: "https://github.com/sreerammarimuthu/frailty-detection-ML-GQP",
    },
    {
      title: "COVID-19 Research Insights",
      repo: "https://github.com/sreerammarimuthu/covid-19-social-distancing-model-spark-RDD",
    },
    {
      title: "Yelp Data Challenge",
      repo: "https://github.com/sreerammarimuthu/amazon-fine-food-reviews-Sentiment-suite",
    },
    {
      title: "Taxi Driver Classification",
      repo: "https://github.com/sreerammarimuthu/few-shot-taxi-driver-ID",
    },
  ]

  return (
    <section id="projects" className="py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>
        <div className="space-y-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold text-violet-600 hover:text-violet-800">{project.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
