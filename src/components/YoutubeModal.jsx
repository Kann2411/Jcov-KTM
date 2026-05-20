import React from 'react'

function YoutubeModal({ videoId, onClose }) {
  if (!videoId) return null

  return (
    <div
      onClick={onClose}
      className="modal-overlay active fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-content relative bg-[#180b06] border-2 border-[#5a4136] max-w-4xl w-full aspect-video shadow-[0_0_50px_rgba(0,0,0,0.8)]"
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-[#ff6600] transition-colors flex items-center gap-1 font-label-sm"
        >
          <span className="material-symbols-outlined text-[32px]">close</span> CERRAR
        </button>
        <iframe
          id="youtube-iframe"
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title="YouTube Video Player"
        ></iframe>
      </div>
    </div>
  )
}

export default YoutubeModal
