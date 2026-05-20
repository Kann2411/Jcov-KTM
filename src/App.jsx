import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedPlayer from './components/FeaturedPlayer'
import About from './components/About'
import SonicGarage from './components/SonicGarage'
import Equipment from './components/Equipment'
import Booking from './components/Booking'
import Footer from './components/Footer'
import ContactModal from './components/ContactModal'
import YoutubeModal from './components/YoutubeModal'

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [activeYoutubeVideo, setActiveYoutubeVideo] = useState(null)
  const [trackToPlay, setTrackToPlay] = useState(null)

  // Desplazamiento suave para Hero
  const handleSprintClick = () => {
    const element = document.getElementById('beat-lab')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Selección de track con desplazamiento suave al reproductor
  const handleEscuchar = (trackKey) => {
    setTrackToPlay({ key: trackKey, timestamp: Date.now() })
    const element = document.getElementById('music')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-[#1d100a] text-[#f8ddd2] min-h-screen font-body-md selection:bg-[#ff6600] selection:text-[#561d00] overflow-x-hidden">
      {/* Barra de navegación */}
      <Navbar onContactClick={() => setIsContactOpen(true)} />

      {/* Portada Hero */}
      <Hero onSprintClick={handleSprintClick} />

      {/* Reproductor Destacado (Featured Player) */}
      <FeaturedPlayer
        trackToPlay={trackToPlay}
        onPlayVideo={(videoId) => setActiveYoutubeVideo(videoId)}
        onEscuchar={handleEscuchar}
      />

      {/* Biografía (About) */}
      <About />

      {/* Garaje Sónico / Beat Lab */}
      <SonicGarage />

      {/* Hardware / Equipamiento */}
      <Equipment />

      {/* Sección de Reservas y Contacto */}
      <Booking />

      {/* Pie de Página */}
      <Footer />

      {/* Modal Lightbox de YouTube */}
      <YoutubeModal
        videoId={activeYoutubeVideo}
        onClose={() => setActiveYoutubeVideo(null)}
      />

      {/* Modal de Formulario de Contacto */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  )
}

export default App
