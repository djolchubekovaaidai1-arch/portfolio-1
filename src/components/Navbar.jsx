import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import { useTranslation } from 'react-i18next'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { t, i18n } = useTranslation()

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
  }
  const links = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.skills'), href: '#skills' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.contact'), href: '#contact' }
  ]

  return (
    <header className="fixed top-0 left-0 w-full bg-[#faf7f2]/90 backdrop-blur-md z-50 border-b border-[#e8dfd3]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-[#2d2d2d]">
          Aida J
        </h1>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[#5c5c5c] hover:text-black transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <div className="flex gap-2">
            <button
              onClick={() => changeLanguage('ru')}
              className="px-3 py-1 rounded-lg border border-[#d9c7b2] text-sm cursor-pointer
    hover:bg-[#d9c7b2] hover:text-white hover:scale-105 transition"
            >
              RU
            </button>

            <button
              onClick={() => changeLanguage('kg')}
              className="px-3 py-1 rounded-lg border border-[#d9c7b2] text-sm cursor-pointer
    hover:bg-[#d9c7b2] hover:text-white hover:scale-105 transition"
            >
              KG
            </button>

            <button
              onClick={() => changeLanguage('en')}
              className="px-3 py-1 rounded-lg border border-[#d9c7b2] text-sm cursor-pointer
    hover:bg-[#d9c7b2] hover:text-white hover:scale-105 transition"
            >
              EN
            </button>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-3xl"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col p-6 gap-4">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-[#5c5c5c]"
              >
                {link.name}
              </a>
            ))}

            <div className="flex gap-2 pt-4">
              <button onClick={() => changeLanguage('ru')}>RU</button>
              <button onClick={() => changeLanguage('kg')}>KG</button>
              <button onClick={() => changeLanguage('en')}>EN</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}