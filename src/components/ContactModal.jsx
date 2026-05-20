import React, { useState } from 'react'

function ContactModal({ isOpen, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState('PRODUCCIÓN DE BEAT (EXCLUSIVO)')
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSending(true)

    // Simulate booking transmission
    setTimeout(() => {
      setIsSending(false)
      setIsSent(true)

      setTimeout(() => {
        setIsSent(false)
        setName('')
        setEmail('')
        setProjectType('PRODUCCIÓN DE BEAT (EXCLUSIVO)')
        setMessage('')
        onClose()
      }, 1500)
    }, 1800)
  }

  return (
    <div
      onClick={onClose}
      className="modal-overlay active fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-content relative bg-[#2b1c16] border-2 border-[#5a4136] max-w-lg w-full p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#c8c6c6] hover:text-[#ffb596] transition-colors flex items-center gap-1 font-label-sm"
        >
          <span className="material-symbols-outlined text-[24px]">close</span>
        </button>

        <div className="border-b-2 border-[#5a4136] pb-4 mb-6">
          <h3 className="font-display-lg text-3xl text-[#ffb596] uppercase">INICIAR CONEXIÓN</h3>
          <p className="font-label-sm text-[#c8c6c6] text-xs">
            ENVÍA TUS PARÁMETROS PARA TRABAJO DE PRODUCCIÓN O CONTRATACIÓN
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-label-sm text-[#c8c6c6] mb-1 text-[11px]" htmlFor="contact-name">
              NOMBRE O ALIAS
            </label>
            <input
              type="text"
              id="contact-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#180b06] border border-[#5a4136] focus:border-[#ff6600] text-[#f8ddd2] px-4 py-2 font-body-md focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-label-sm text-[#c8c6c6] mb-1 text-[11px]" htmlFor="contact-email">
              CORREO ELECTRÓNICO
            </label>
            <input
              type="email"
              id="contact-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#180b06] border border-[#5a4136] focus:border-[#ff6600] text-[#f8ddd2] px-4 py-2 font-body-md focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-label-sm text-[#c8c6c6] mb-1 text-[11px]" htmlFor="contact-type">
              TIPO DE PROYECTO
            </label>
            <select
              id="contact-type"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className="w-full bg-[#180b06] border border-[#5a4136] focus:border-[#ff6600] text-[#f8ddd2] px-4 py-2 font-body-md focus:outline-none cursor-pointer"
            >
              <option value="PRODUCCIÓN DE BEAT (EXCLUSIVO)">PRODUCCIÓN DE BEAT (EXCLUSIVO)</option>
              <option value="MEZCLA Y MASTERIZACIÓN">MEZCLA Y MASTERIZACIÓN</option>
              <option value="SHOW EN VIVO / BOOKING">SHOW EN VIVO / BOOKING</option>
              <option value="COLABORACIÓN TRAP / TECHNO">COLABORACIÓN TRAP / TECHNO</option>
            </select>
          </div>

          <div>
            <label className="block font-label-sm text-[#c8c6c6] mb-1 text-[11px]" htmlFor="contact-message">
              MENSAJE / ESPECIFICACIONES SÓNICAS
            </label>
            <textarea
              id="contact-message"
              rows="3"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-[#180b06] border border-[#5a4136] focus:border-[#ff6600] text-[#f8ddd2] px-4 py-2 font-body-md focus:outline-none resize-none"
              placeholder="Escribe detalles del proyecto, BPM sugerido o referencias..."
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={isSending || isSent}
            className="w-full bg-[#ff6600] text-[#561d00] py-3 font-display-lg text-lg uppercase tracking-wider orange-glow transition-all hover:bg-white hover:text-black font-bold flex items-center justify-center min-h-[48px]"
          >
            {isSending ? (
              <span className="animate-pulse">ENVIANDO TELEMETRÍA...</span>
            ) : isSent ? (
              <span className="text-[#ff6600]">CONEXIÓN ESTABLECIDA // ENVIADO</span>
            ) : (
              'TRANSMITIR ENTRADA'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ContactModal
