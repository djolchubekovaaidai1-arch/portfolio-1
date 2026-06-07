import { motion } from 'framer-motion'
import { FaCode, FaGlobe, FaLaptopCode } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation()

  const cards = [
    {
      icon: <FaLaptopCode />,
      text: t('about.card1')
    },
    {
      icon: <FaCode />,
      text: t('about.card2')
    },
    {
      icon: <FaGlobe />,
      text: t('about.card3')
    }
  ]

  return (
    <section
      id="about"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center text-[#2d2d2d]">
            {t('about.title')}
          </h2>

          <p className="max-w-3xl mx-auto text-center text-gray-600 mt-6 leading-8">
            {t('about.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-[#faf7f2] rounded-3xl p-8 text-center"
            >
              <div className="text-4xl text-[#b8a58b] flex justify-center mb-4">
                {card.icon}
              </div>

              <p className="text-gray-700">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}