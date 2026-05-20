import React, { useState } from 'react'

const REMOTE_ABOUT_IMAGE = "https://lh3.googleusercontent.com/aida/ADBb0uiu855udv-OROakCfY9OXvsWZzPdAFB_Bi7qO80TPsNg7GjXAdqJGLMeJS2wFAszwj2jkPQoyANQOK-Q8oPIYXoWvCsgUwcF_flCtFqimoxtxFy5trwxl8TPaQjGdHwCXROB8Xa-6a2USVzeJL7FQMpL-GnWJRTOHbt5GH2j-HC7vPYOYLOhEdGIOIuaDZAIg8YNc242ipjMWj6ujnIKRv8P8Vgl0vQDSYwNofG7Ne8JBwreUUd4U7GPkhbJDrc6a2HJWW3pjBTbQ"

function About() {
  const [aboutSrc, setAboutSrc] = useState('/images/about_portrait.jpg')

  const handleImgError = () => {
    if (aboutSrc !== REMOTE_ABOUT_IMAGE) {
      setAboutSrc(REMOTE_ABOUT_IMAGE)
    }
  }

  return (
    <section className="py-24 px-4 md:px-16 flex flex-col md:flex-row gap-16 items-center" id="about">
      <div className="w-full md:w-1/2 relative">
        <div className="absolute -top-10 -left-10 w-40 h-40 border-t-4 border-l-4 border-[#ff6600] hidden sm:block"></div>
        <img
          alt="Portrait"
          className="w-full border-2 border-[#5a4136] grayscale hover:grayscale-0 transition-all duration-500"
          src={aboutSrc}
          onError={handleImgError}
        />
      </div>
      
      <div className="w-full md:w-1/2">
        <h2 className="font-display-lg text-[64px] md:text-[96px] uppercase leading-tight mb-8">
          JCOV <span className="text-[#ff6600]">KTM</span>
        </h2>
        <div className="space-y-6 max-w-xl">
          <p className="text-3xl md:text-[48px] font-display-lg text-[#c8c6c6] uppercase leading-none">
            PRECISO. PELIGROSO. SUPERIOR.
          </p>
          <p className="text-[#f8ddd2]/80">
            JCOV KTM no es solo un productor; es un ingeniero sónico. Nacido de la intersección entre la cultura trap underground y las carreras de motos profesionales, su sonido se define por la precisión mecánica y una energía cruda y desenfrenada.
          </p>
          <p className="text-[#f8ddd2]/80">
            Cada ritmo está afinado como un motor, optimizado para el máximo impacto y una entrega de alta velocidad. Desde el asfalto de las calles de la ciudad hasta el silencio del estudio, la misión sigue siendo la misma: Dominio absoluto a través del sonido.
          </p>
        </div>
        <div className="mt-12 flex gap-12">
          <div className="flex flex-col">
            <span className="font-display-lg text-4xl md:text-[48px] text-[#ff6600]">500+</span>
            <span className="font-label-sm uppercase text-[#c8c6c6] text-xs">SPRINTS PRODUCIDOS</span>
          </div>
          <div className="flex flex-col">
            <span className="font-display-lg text-4xl md:text-[48px] text-[#ff6600]">12M</span>
            <span className="font-label-sm uppercase text-[#c8c6c6] text-xs">STREAMS DIGITALES</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
