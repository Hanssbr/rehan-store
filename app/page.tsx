"use client"

import { useState, useEffect } from "react"
import { Moon, Sun, Github, Linkedin, Mail, Code, Database, Settings, ExternalLink, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const isDark = localStorage.getItem("darkMode") === "true"
    setDarkMode(isDark)
    document.documentElement.classList.toggle("dark", isDark)
  }, [])

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    localStorage.setItem("darkMode", newDarkMode.toString())
    document.documentElement.classList.toggle("dark", newDarkMode)
  }

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const skills = {
    Frontend: [
      { name: "HTML", icon: Code },
      { name: "CSS", icon: Code },
      { name: "JavaScript", icon: Code },
      { name: "React", icon: Code },
    ],
    Backend: [
      { name: "Laravel", icon: Database },
      { name: "REST API", icon: Database },
    ],
    Tools: [
      { name: "Git", icon: Settings },
      { name: "GitHub", icon: Settings },
      { name: "VS Code", icon: Settings },
    ],
  }

  const projects = [
    {
      name: "Project Showcase",
      description: "Coming soon - Professional web applications built with modern technologies",
      technologies: ["React", "Laravel", "JavaScript"],
      status: "placeholder",
    },
  ]

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-gray-900 text-white" : "bg-white text-gray-900"}`}
    >
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Rayhan Iqbal
            </div>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex space-x-6">
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Contact
                </button>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleDarkMode}
                className="hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Rayhan Iqbal
              </span>
            </h1>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-gray-600 dark:text-gray-300 mb-8">
              Fullstack Developer
            </h2>
            <p className="text-xl sm:text-2xl text-gray-500 dark:text-gray-400 font-light italic">
              "Clean code, seamless experience."
            </p>
          </div>

          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com/Hansssbr"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/rayhan-iqbal-a8214a333/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:rayhaniqbalbr@gmail.com"
              className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>

          <button onClick={() => scrollToSection("about")} className="animate-bounce">
            <ChevronDown className="h-8 w-8 text-gray-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Saya adalah seorang Fullstack Developer yang berpengalaman dalam membangun aplikasi web menggunakan HTML,
            CSS, JavaScript, Laravel, dan React. Saya berfokus pada performa, desain yang elegan, dan pengalaman
            pengguna yang optimal.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Skills
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div
                key={category}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-2xl font-semibold mb-6 text-center text-gray-800 dark:text-white">{category}</h3>
                <div className="space-y-4">
                  {skillList.map((skill) => {
                    const IconComponent = skill.icon
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                      >
                        <IconComponent className="h-5 w-5 text-blue-600 dark:text-cyan-400" />
                        <span className="font-medium">{skill.name}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">{project.name}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.status === "placeholder" && (
                  <div className="text-center py-4">
                    <span className="text-gray-400 dark:text-gray-500 italic">Coming Soon</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
            Ready to collaborate? Let's build something amazing together.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
            <a
              href="mailto:rayhaniqbalbr@gmail.com"
              className="flex items-center space-x-3 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-700 text-white rounded-lg transition-colors"
            >
              <Mail className="h-5 w-5" />
              <span>rayhaniqbalbr@gmail.com</span>
            </a>

            <div className="flex space-x-4">
              <a
                href="https://github.com/Hansssbr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <Github className="h-5 w-5" />
                <span>GitHub</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href="https://www.linkedin.com/in/rayhan-iqbal-a8214a333/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
                <span>LinkedIn</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400">© 2025 Rayhan Iqbal. Built with passion and clean code.</p>
        </div>
      </footer>
    </div>
  )
}
