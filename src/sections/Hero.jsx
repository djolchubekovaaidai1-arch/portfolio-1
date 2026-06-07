import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex items-center bg-[#faf7f2] pt-20">
      <div className="max-w-7xl mx-auto px-6 w-full">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1>{t('hero.title')}</h1>  

            <h1 className="text-5xl md:text-7xl font-bold mt-4 text-[#2d2d2d]">
              Aida J
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
              {t('hero.description')}
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-[#d9c7b2] hover:scale-105 transition"
              >
                {t('hero.projects')}
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-xl border border-[#d9c7b2] hover:bg-[#efe6dc] transition"
              >
                {t('hero.contact')}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-[450px] h-[450px]">
              <div className="absolute inset-0 rounded-full bg-[#e8ddd0]" />
              <div className="absolute top-8 left-8 right-8 bottom-8 rounded-full bg-[#d9c7b2]" />
              <div className="absolute top-16 left-16 right-16 bottom-16 rounded-full bg-[#faf7f2]" />

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-bold text-[#b8a58b]">
                  AJ
                </span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}