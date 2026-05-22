import React from 'react'

function Footer() {
  return (
    <footer className="bg-[#050811] border-t-4 border-[#273763] flex flex-col md:flex-row justify-between items-center px-4 md:px-16 py-6 gap-2 w-full">
      <div className="font-display-lg text-[32px] md:text-[48px] text-[#93c5fd]">
        JCOV KTM
      </div>
      <div className="flex flex-wrap justify-center gap-6 my-8 md:my-0">
        <a
          className="text-[#c8c6c6] hover:text-[#93c5fd] hover:scale-105 transition-transform font-label-sm"
          href="https://www.instagram.com/jcov_ktm?igsh=MTQyaGNnbnJrMXhtcA=="
          target="_blank"
          rel="noopener noreferrer"
        >
          INSTAGRAM
        </a>
        <a
          className="text-[#c8c6c6] hover:text-[#93c5fd] hover:scale-105 transition-transform font-label-sm"
          href="https://open.spotify.com/intl-es/artist/3oYGjoNa9hoEs6BAVdKCdI"
          target="_blank"
          rel="noopener noreferrer"
        >
          SPOTIFY
        </a>
        <a
          className="text-[#c8c6c6] hover:text-[#93c5fd] hover:scale-105 transition-transform font-label-sm"
          href="#"
        >
          YOUTUBE
        </a>
        <a
          className="text-[#c8c6c6] hover:text-[#93c5fd] hover:scale-105 transition-transform font-label-sm"
          href="#"
        >
          SOUNDCLOUD
        </a>
      </div>
      <div className="font-label-sm text-[#c8c6c6] text-center md:text-right">
        © 2026 JCOV KTM. DISEÑADO PARA LA VELOCIDAD.
      </div>
    </footer>
  )
}

export default Footer

