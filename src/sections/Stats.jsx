import { motion } from 'framer-motion'

const stats = [
  {
    number: '4+',
    title: 'Projects'
  },
  {
    number: '11+',
    title: 'Technologies'
  },
  {
    number: '3',
    title: 'Languages'
  },
  {
    number: '100%',
    title: 'Responsive'
  }
]

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {stats.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#faf7f2] rounded-3xl p-8 text-center"
            >
              <h3 className="text-4xl font-bold text-[#b8a58b]">
                {item.number}
              </h3>

              <p className="mt-2 text-gray-600">
                {item.title}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}