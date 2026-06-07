import { motion } from 'framer-motion'
import {
  FaTelegramPlane,
  FaGithub,
  FaEnvelope
} from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

export default function Contact() {
  const { t } = useTranslation()

  const contacts = [
    {
      icon: <FaTelegramPlane />,
      title: 'Telegram',
      value: '@Djolchubeko_va',
      link: 'https://t.me/Djolchubeko_va'
    },

    {
      icon: <FaGithub />,
      title: 'GitHub',
      value: 'djolchubekovaaidai1-arch',
      link: 'https://github.com/djolchubekovaaidai1-arch'
    },

    {
      icon: <FaEnvelope />,
      title: 'Email',
      value: 'dzolcubekovaajdaj1@gmail.com',
      link: 'mailto:dzolcubekovaajdaj1@gmail.com'
    }
  ]

  return (
    <section
      id="contact"
      className="py-24 bg-[#faf7f2]"
    >
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-[#2d2d2d]">
            {t('contact.title')}
          </h2>

          <p className="mt-4 text-gray-600">
            {t('contact.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {contacts.map((contact, index) => (
            <motion.a
              key={contact.title}
              href={contact.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition"
            >
              <div className="text-5xl text-[#b8a58b] flex justify-center">
                {contact.icon}
              </div>

              <h3 className="mt-4 text-xl font-semibold">
                {contact.title}
              </h3>

              <p className="mt-2 text-gray-600 break-all">
                {contact.value}
              </p>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  )
}