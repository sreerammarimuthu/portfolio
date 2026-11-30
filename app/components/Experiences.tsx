"use client"

import {
  FaBriefcase,
  FaGraduationCap,
  FaChalkboardTeacher,
  FaLaptopCode,
  FaSearch,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa"

const experiences = [
  {
    title: "Data Scientist",
    company: "Mass General Brigham Research",
    date: "November 2025 - Present",
    location: "Boston, Massachusetts, United States",
    icon: FaSearch,
  },
    {
    title: "Ambassador",
    company: "Thinking About Thinking",
    date: "April 2026 - Present",
    location: "Worcester, Massachusetts, United States",
    icon: FaLaptopCode,
  },
  {
    title: "Human-AI Researcher",
    company: "Worcester Polytechnic Institute",
    date: "October 2025 - September 2026",
    location: "Worcester, Massachusetts, United States",
    icon: FaSearch,
  },
  {
    title: "AI Research Engineer",
    company: "VizyPlan",
    date: "September 2025 - December 2025",
    location: "Boston, Massachusetts, United States",
    icon: FaLaptopCode,
  },
  {
    title: "Data Scientist",
    company: "Harvard Medical School & MGH",
    date: "June 2025 - September 2025",
    location: "Boston, Massachusetts, United States",
    icon: FaSearch,
  },
  {
    title: "AI & Analytics Engineer",
    company: "Worcester Polytechnic Institute",
    date: "June 2025 - August 2025",
    location: "Worcester, Massachusetts, United States",
    icon: FaLaptopCode,
  },
  {
    title: "Research Analyst",
    company: "The City of Worcester",
    date: "September 2024 - May 2025",
    location: "Worcester, Massachusetts, United States",
    icon: FaSearch,
  },
  {
    title: "Research Assistant",
    company: "WPI, Department of Data Science",
    date: "August 2024 - May 2025",
    location: "Worcester, Massachusetts, United States",
    icon: FaGraduationCap,
  },
  {
    title: "Data Analyst | Ambassador",
    company: "WPI Graduate & Professional Studies",
    date: "September 2024 - May 2025",
    location: "Worcester, Massachusetts, United States",
    icon: FaUsers,
  },
  {
    title: "Machine Learning Engineer",
    company: "Discern Health",
    date: "August 2024 - December 2024",
    location: "Worcester, Massachusetts, United States",
    icon: FaLaptopCode,
  },
  {
    title: "Research Assistant",
    company: "WPI, The Business School",
    date: "August 2024 - December 2024",
    location: "Worcester, Massachusetts, United States",
    icon: FaLaptopCode,
  },
  {
    title: "Research Intern",
    company: "Advocates for Community Transformation (ACT)",
    date: "May 2024 - July 2024",
    location: "Dallas, Texas, United States",
    icon: FaSearch,
  },
  {
    title: "Research Assistant",
    company: "WPI, The Business School",
    date: "March 2024 - June 2024",
    location: "Worcester, Massachusetts, United States",
    icon: FaGraduationCap,
  },
  {
    title: "Application Development Analyst",
    company: "Accenture",
    date: "December 2022 - July 2023",
    location: "Chennai, Tamil Nadu, India",
    icon: FaBriefcase,
  },
  {
    title: "Application Development Associate",
    company: "Accenture",
    date: "August 2021 - November 2022",
    location: "Chennai, Tamil Nadu, India",
    icon: FaLaptopCode,
  },
  {
    title: "Co-Founder",
    company: "Countdown Events",
    date: "August 2018 - July 2020",
    location: "Chennai, Tamil Nadu, India",
    icon: FaCalendarAlt,
  },
  {
    title: "Inplant Trainee",
    company: "GRAPHITE INDIA LTD.",
    date: "December 2019",
    location: "Hunsur, Karnataka, India",
    icon: FaChalkboardTeacher,
  },
]

export default function Experiences() {
  return (
    <section id="experiences" className="py-20 bg-black relative section-container">
      <div className="constellation-bg"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-white mb-12">Work Experience</h2>

        <div className="relative">
          {/* Mobile left rail */}
          <div
            className="absolute left-4 top-0 bottom-0 w-0.5 bg-violet-400 md:hidden pointer-events-none"
            aria-hidden="true"
          />
          {/* Desktop center rail */}
          <div
            className="absolute hidden md:block left-1/2 -translate-x-1/2 h-full w-0.5 bg-violet-400"
            aria-hidden="true"
          />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`mb-8 relative flex flex-col md:flex-row md:justify-between md:items-start ${
                index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              <div
                className="absolute left-4 md:left-1/2 top-6 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-4 h-4 bg-violet-400 rounded-full border-4 border-[#2d0b44]"
                aria-hidden="true"
              />

              <div
                className={`w-full md:w-5/12 pl-10 md:pl-0 ${
                  index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                } transition-all duration-300 hover:-translate-y-1 will-change-transform min-w-0`}
              >
                <div className="bg-[#2d0b44] rounded-lg p-6 shadow-lg hover:shadow-xl hover:shadow-violet-700 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <exp.icon className="text-violet-400 mt-1 shrink-0" size={20} />
                    <div className="min-w-0">
                      <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                        {exp.title}
                      </h3>
                      <p className="text-violet-300 text-sm sm:text-base truncate">{exp.company}</p>
                      <p className="text-gray-400 text-xs sm:text-sm">{exp.date}</p>
                      <p className="text-gray-400 text-xs sm:text-sm">{exp.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden md:block md:w-5/12" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
