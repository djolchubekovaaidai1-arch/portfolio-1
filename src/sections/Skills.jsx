import { motion } from 'framer-motion'
import { skills } from '../data/skills'
import { useTranslation } from 'react-i18next'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section
      id="skills"
      className="py-24 bg-[#faf7f2]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-[#2d2d2d]">
            {t('skills.title')}
          </h2>

          <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
            {t('skills.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-14">
          {skills.map((skill, index) => {
            const Icon = skill.icon

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition duration-300 text-center"
              >
                <Icon className="text-5xl mx-auto text-[#b8a58b]" />

                <h3 className="mt-4 font-semibold text-[#2d2d2d]">
                  {skill.name}
                </h3>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}