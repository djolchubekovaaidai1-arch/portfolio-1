import { motion } from 'framer-motion'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { projects } from '../data/projects'
import { useTranslation } from 'react-i18next'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section
      id="projects"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-[#2d2d2d]">
            {t('projects.title')}
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
            {t('projects.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="overflow-hidden rounded-3xl bg-[#faf7f2] shadow-sm hover:shadow-xl transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-[#2d2d2d]">
                  {project.title}
                </h3>

                <p className="text-gray-600 mt-3">
                  {project.description}
                </p>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-xl bg-[#d9c7b2] hover:scale-105 transition"
                >
                  Live Demo
                  <FaArrowUpRightFromSquare />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}