import React, { useState, useEffect } from 'react'

function Navbar({ onContactClick }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      const scrollPosition = window.scrollY + 120
      let current = ''

      sections.forEach(section => {
        const top = section.offsetTop
        const height = section.offsetHeight
        if (scrollPosition >= top && scrollPosition < top + height) {
          current = section.getAttribute('id')
        }
      })
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Música', href: '#music', id: 'music' },
    { label: 'Biografía', href: '#about', id: 'about' },
    { label: 'Laboratorio', href: '#beat-lab', id: 'beat-lab' },
    { label: 'Equipo', href: '#equipment', id: 'equipment' },
    { label: 'Reservas', href: '#booking', id: 'booking' }
  ]

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#1d100a]/90 backdrop-blur-md border-b-2 border-[#5a4136] flex justify-between items-center px-4 md:px-16 py-4 h-20">
        <div className="font-display-lg leading-none tracking-tighter text-[#ffb596] uppercase text-[32px] md:text-[40px]">
          <a href="#">JCOV KTM</a>
        </div>
        
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map(link => (
            <a
              key={link.id}
              href={link.href}
              className={`font-label-sm uppercase tracking-widest hover:text-[#ffb596] transition-all duration-300 ${
                activeSection === link.id ? 'text-[#ffb596]' : 'text-[#f8ddd2]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={onContactClick}
            className="bg-[#ff6600] text-[#561d00] px-6 py-2 font-label-sm uppercase tracking-tighter hover:bg-white hover:text-black transition-colors duration-300 font-bold"
          >
            CONTACTAR
          </button>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#f8ddd2] hover:text-[#ffb596] transition-colors focus:outline-none flex items-center"
            aria-label="Abrir Menú"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[32px]">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`${
          isMobileMenuOpen ? 'flex' : 'hidden'
        } md:hidden fixed top-20 left-0 w-full bg-[#1d100a]/95 backdrop-blur-md border-b-2 border-[#5a4136] z-40 px-4 py-6 flex flex-col gap-4 font-label-sm uppercase tracking-widest text-center`}
      >
        {navLinks.map(link => (
          <a
            key={link.id}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`py-2 hover:text-[#ffb596] transition-all duration-300 ${
              activeSection === link.id ? 'text-[#ffb596]' : 'text-[#f8ddd2]'
            }`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  )
}

export default Navbar
