import React, { useState } from 'react'

const REMOTE_HERO_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuCDbCg213TlImHwGOfRe6PVjZpKm8EC0AKlcWn_CqKRgvN6AaM41_twPK3s0_u53p6NB3dgwKovdfyioYl2b-_r8zTJKRLDAxulDjxc7oXadL_Yjli75ocptObK_0gkptvEUXc6uPXflDZXfBt7nSkiSPMJwsq5PiWKsjKOgoqRSxX28A7LJ9UvCFraYqUq3x2JICZJrFSCOCtarirevFzUpQKArtrSbimDZQoEbKoXK_hEiLSJo4o8KNqs3GyOgICI3geb3Y57cTQ"

function Hero({ onSprintClick }) {
  const [heroSrc, setHeroSrc] = useState('/images/Hero.png')

  const handleImgError = () => {
    if (heroSrc === '/images/Hero.png') {
      setHeroSrc('/images/jcov_smoke.jpg')
    } else if (heroSrc === '/images/jcov_smoke.jpg') {
      setHeroSrc(REMOTE_HERO_IMAGE)
    }
  }

  return (
    <section className="relative h-screen w-full flex items-center justify-start px-4 md:px-16 overflow-hidden">
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <img
          alt="Hero image"
          className="min-w-full min-h-full object-cover grayscale opacity-60"
          src={heroSrc}
          onError={handleImgError}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1d100a] via-transparent to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-4xl">
        <h1
          className="font-display-lg text-display-lg uppercase leading-none mb-4 text-[56px] md:text-[120px] tracking-tighter"
          style={{ textShadow: 'rgba(0, 0, 0, 0.5) 0px 4px 10px' }}
        >
          DISEÑADO&nbsp;
          <div className="inline-block md:block">PARA EL&nbsp;</div>
          <div className="inline-block md:block">
            <span className="text-[#ff6600]" style={{ textShadow: 'rgba(255, 102, 0, 0.4) 0px 0px 30px' }}>
              RITMO
            </span>
          </div>
        </h1>
        <p className="font-label-sm tracking-[0.3em] text-[#c8c6c6] mb-12 max-w-xl">
          Sonido urbano de alta precisión. Energía y movimiento.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={onSprintClick}
            className="bg-[#ff6600] text-[#561d00] px-10 py-4 font-display-lg text-[20px] md:text-[24px] uppercase tracking-wider orange-glow hover:brightness-110 transition-all font-bold"
          >
            START SPRINT
          </button>
          <a
            href="#music"
            className="inline-block text-center border-2 border-[#f8ddd2] text-[#f8ddd2] px-10 py-4 font-display-lg text-[20px] md:text-[24px] uppercase tracking-wider hover:bg-white hover:text-black transition-all"
          >
            ÚLTIMOS LANZAMIENTOS
          </a>
        </div>
      </div>
      
      {/* Decorative UI Element */}
      <div className="absolute bottom-10 right-16 hidden md:block" id="decorative-bpm">
        <div className="flex flex-col items-end border-r-4 border-[#ff6600] pr-4">
          <span className="font-mono-data text-[#ff6600]">0-100 BPM / 2.8s</span>
          <span className="font-label-sm text-[#c8c6c6]">AUDIO DE ALTO RENDIMIENTO</span>
        </div>
      </div>
    </section>
  )
}

export default Hero
