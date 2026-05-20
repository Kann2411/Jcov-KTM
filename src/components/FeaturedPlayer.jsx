import React, { useState, useEffect, useRef } from 'react'

const tracks = {
  mediodolor: {
    title: "ME DIO COLOR",
    artist: "Kiwa x JcovKTM",
    badge: "0-100% PREPARADO",
    artwork: "https://img.youtube.com/vi/cpp8iARZEc4/maxresdefault.jpg",
    localUrl: "/audio/Kiwaa, JcovKTM - Me dió color (Video Oficial) - Kiwa.mp3",
    remoteUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    videoId: "cpp8iARZEc4"
  },
  deborah: {
    title: "DEBORAH",
    artist: "Xeron x JcovKTM",
    badge: "MOTOR V8 INYECTADO",
    artwork: "https://img.youtube.com/vi/Uwh9w_c5AwM/maxresdefault.jpg",
    localUrl: "/audio/deborah.mp3",
    remoteUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    videoId: "Uwh9w_c5AwM"
  },
  ilusionado: {
    title: "ILUSIONADO",
    artist: "Xeron x JcovKTM",
    badge: "OCTANAJE MÁXIMO",
    artwork: "https://img.youtube.com/vi/xN9QgZovEfo/maxresdefault.jpg",
    localUrl: "/audio/ilusionado.mp3",
    remoteUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    videoId: "xN9QgZovEfo"
  },
  incomprendido: {
    title: "INCOMPRENDIDO",
    artist: "Xeron x JcovKTM",
    badge: "TURBOCOMPRESOR",
    artwork: "https://img.youtube.com/vi/iRqBw1TNC80/maxresdefault.jpg",
    localUrl: "/audio/incomprendido.mp3",
    remoteUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    videoId: "iRqBw1TNC80"
  }
}

function FeaturedPlayer({ trackToPlay, onPlayVideo, onEscuchar }) {
  const [currentTrackKey, setCurrentTrackKey] = useState('mediodolor')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [statusText, setStatusText] = useState('SEÑAL_DE_AUDIO_PAUSADA')
  const [engineText, setEngineText] = useState('ESTADO_DE_REPRODUCCIÓN: DETENIDO')
  const [fallbackActive, setFallbackActive] = useState(false)
  const [coverSrc, setCoverSrc] = useState('/images/artwork_mediodolor.jpg')

  // Sincronizar el cover de la portada
  useEffect(() => {
    setCoverSrc(`/images/artwork_${currentTrackKey}.jpg`)
  }, [currentTrackKey])

  const handleCoverError = () => {
    const fallbackUrl = tracks[currentTrackKey].artwork
    if (coverSrc !== fallbackUrl) {
      setCoverSrc(fallbackUrl)
    }
  }

  const audioRef = useRef(null)
  const canvasRef = useRef(null)
  const progressRef = useRef(null)
  const barRefs = useRef([])

  // Web Audio Context refs
  const audioCtxRef = useRef(null)
  const sourceRef = useRef(null)
  const analyserRef = useRef(null)
  const animationFrameRef = useRef(null)

  const track = tracks[currentTrackKey]

  // Listen for parents listening triggers
  useEffect(() => {
    if (trackToPlay && trackToPlay.key && tracks[trackToPlay.key]) {
      handleTrackSelect(trackToPlay.key, true)
    }
  }, [trackToPlay])

  // Initialize audio nodes
  const initWebAudio = () => {
    if (audioCtxRef.current) return
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioContext()
      audioCtxRef.current = ctx

      const analyser = ctx.createAnalyser()
      analyser.fftSize = 128
      analyserRef.current = analyser

      const audioEl = audioRef.current
      if (audioEl) {
        audioEl.crossOrigin = "anonymous"
        const source = ctx.createMediaElementSource(audioEl)
        source.connect(analyser)
        analyser.connect(ctx.destination)
        sourceRef.current = source
      }
    } catch (e) {
      console.error("Web Audio API is not supported or failed to initialize", e)
    }
  }

  // Handle Play/Pause
  const togglePlay = () => {
    initWebAudio()
    const audio = audioRef.current
    if (!audio) return

    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      setStatusText('SEÑAL_DE_AUDIO_PAUSADA')
      setEngineText('ESTADO_DE_REPRODUCCIÓN: DETENIDO')
    } else {
      audio.play().then(() => {
        setIsPlaying(true)
        setStatusText('SEÑAL_DE_AUDIO_STREAMING')
        setEngineText('ESTADO_DE_REPRODUCCIÓN: TRANSMITIENDO')
      }).catch(err => {
        console.error("Audio playback failed", err)
      })
    }
  }

  // Handle Track Selection
  const handleTrackSelect = (trackKey, shouldPlay = false) => {
    initWebAudio()
    setCurrentTrackKey(trackKey)
    setFallbackActive(false)
    setIsPlaying(false)
    setCurrentTime(0)

    const audio = audioRef.current
    if (audio) {
      audio.src = tracks[trackKey].localUrl
      audio.load()

      if (shouldPlay) {
        // Wait for load and play
        setTimeout(() => {
          if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
            audioCtxRef.current.resume()
          }
          audio.play().then(() => {
            setIsPlaying(true)
            setStatusText('SEÑAL_DE_AUDIO_STREAMING')
            setEngineText('ESTADO_DE_REPRODUCCIÓN: TRANSMITIENDO')
          }).catch(err => {
            console.error("Error starting auto-play on select", err)
          })
        }, 100)
      }
    }
  }

  // Handle Audio Error (Local File Fallback)
  const handleAudioError = () => {
    const audio = audioRef.current
    if (!audio || fallbackActive) return

    console.warn(`[Audio Fallback] Local MP3 not found. Loading CORS-safe remote URL for: ${track.title}`)
    setFallbackActive(true)

    // Remember play state to resume after source swap
    const wasPlaying = isPlaying

    audio.src = track.remoteUrl
    audio.load()

    if (wasPlaying || true) {
      setTimeout(() => {
        if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
          audioCtxRef.current.resume()
        }
        audio.play().then(() => {
          setIsPlaying(true)
          setStatusText('SEÑAL_DE_AUDIO_STREAMING')
          setEngineText('ESTADO_DE_REPRODUCCIÓN: TRANSMITIENDO (FALLBACK ONLINE)')
        }).catch(err => {
          console.warn("Fallback auto-play blocked by browser policy, waiting for interaction", err)
        })
      }, 100)
    }
  }

  // Time Updates
  const handleTimeUpdate = () => {
    const audio = audioRef.current
    if (audio) {
      setCurrentTime(audio.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    const audio = audioRef.current
    if (audio) {
      setDuration(audio.duration)
    }
  }

  const handleEnded = () => {
    // Play next song in loop
    const keys = Object.keys(tracks)
    let nextIdx = keys.indexOf(currentTrackKey) + 1
    if (nextIdx >= keys.length) {
      nextIdx = 0
    }
    handleTrackSelect(keys[nextIdx], true)
  }

  // Seeking position in progress bar
  const handleSeek = (e) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    const rect = progressRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const width = rect.width
    const percent = Math.max(0, Math.min(1, clickX / width))
    audio.currentTime = percent * duration
    setCurrentTime(percent * duration)
  }

  // Canvas visualizer rendering loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const canvasCtx = canvas.getContext('2d')

    const handleResize = () => {
      canvas.width = canvas.clientWidth * window.devicePixelRatio
      canvas.height = canvas.clientHeight * window.devicePixelRatio
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    const draw = () => {
      animationFrameRef.current = requestAnimationFrame(draw)

      const width = canvas.width
      const height = canvas.height

      if (!isPlaying || !analyserRef.current) {
        // Slow decay visualizer
        canvasCtx.clearRect(0, 0, width, height)
        canvasCtx.strokeStyle = 'rgba(255, 181, 150, 0.1)'
        canvasCtx.lineWidth = 1.5
        canvasCtx.beginPath()
        canvasCtx.moveTo(0, height - 1)
        canvasCtx.lineTo(width, height - 1)
        canvasCtx.stroke()

        barRefs.current.forEach(bar => {
          if (bar) bar.style.height = '15%'
        })
        return
      }

      const bufferLength = analyserRef.current.frequencyBinCount
      const dataArray = new Uint8Array(bufferLength)
      analyserRef.current.getByteFrequencyData(dataArray)

      // Clear
      canvasCtx.clearRect(0, 0, width, height)

      // KTM Grid
      canvasCtx.strokeStyle = 'rgba(90, 65, 32, 0.12)'
      canvasCtx.lineWidth = 1
      const gridSpacing = width / 12
      for (let i = 0; i < 12; i++) {
        canvasCtx.beginPath()
        canvasCtx.moveTo(i * gridSpacing, 0)
        canvasCtx.lineTo(i * gridSpacing, height)
        canvasCtx.stroke()
      }

      // Neon Gradient
      const gradient = canvasCtx.createLinearGradient(0, height, 0, 0)
      gradient.addColorStop(0, 'rgba(255, 102, 0, 0.02)')
      gradient.addColorStop(0.5, 'rgba(255, 102, 0, 0.4)')
      gradient.addColorStop(1, '#ff6600')
      canvasCtx.fillStyle = gradient

      // Draw spectrum bars
      const barWidth = (width / bufferLength) * 1.6
      let barHeight
      let x = 0

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * height * 0.95
        canvasCtx.fillRect(x, height - barHeight, barWidth - 3, barHeight)
        x += barWidth
      }

      // Bottom baseline
      canvasCtx.strokeStyle = 'rgba(255, 181, 150, 0.2)'
      canvasCtx.lineWidth = 1.5
      canvasCtx.beginPath()
      canvasCtx.moveTo(0, height - 1)
      canvasCtx.lineTo(width, height - 1)
      canvasCtx.stroke()

      // Animate HTML 8-bars visualizer in UI
      const step = Math.floor(bufferLength / barRefs.current.length)
      barRefs.current.forEach((bar, index) => {
        if (!bar) return
        const dataIndex = Math.min(index * step, bufferLength - 1)
        const value = dataArray[dataIndex]
        const percentHeight = Math.max(15, (value / 255) * 100)
        bar.style.height = `${percentHeight}%`
      })
    }

    draw()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [isPlaying])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  // Format seconds to mm:ss
  const formatTime = (secs) => {
    if (isNaN(secs)) return '00:00'
    const m = Math.floor(secs / 60).toString().padStart(2, '0')
    const s = Math.floor(secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  const progressPercent = duration ? (currentTime / duration) * 100 : 0

  return (
    <section className="py-24 px-4 md:px-16 bg-[#180b06]" id="music">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <h2 className="font-display-lg text-display-lg uppercase text-[#ff6600]">PISTAS RECIENTES</h2>
        <p className="font-label-sm text-[#c8c6c6] mb-2 uppercase">Agresión Pura / Texturas Metálicas</p>
      </div>

      <div className="space-y-6">
        {/* Native Audio Tag */}
        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onError={handleAudioError}
          onEnded={handleEnded}
          preload="auto"
        />

        {/* Engine Control Panel (Featured Player) */}
        <div className="bg-[#2b1c16] border-2 border-[#ff6600] p-6 relative overflow-hidden orange-glow">
          <div className="absolute top-0 right-0 p-4 font-mono-data text-[#ff6600] opacity-50 hidden sm:block">
            {engineText}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Left Column: Cover */}
            <div className="md:col-span-1">
              <div className="aspect-square bg-[#42312a] border border-[#5a4136] flex items-center justify-center relative group overflow-hidden">
                <img
                  src={coverSrc}
                  alt={track.title}
                  onError={handleCoverError}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-2 left-2 font-mono-data text-[10px] text-[#c8c6c6] bg-black/60 px-2 py-1">
                  Lanzamiento Cargado
                </div>
              </div>
            </div>

            {/* Right Column: Player details */}
            <div className="md:col-span-2 space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                <h3 className="font-display-lg text-[42px] sm:text-[64px] uppercase leading-none">
                  {track.title}
                </h3>
                <span className="font-mono-data text-[#ff6600] text-xs sm:text-base border border-[#ff6600] px-2 py-1 bg-[#ff6600]/10">
                  {track.badge}
                </span>
              </div>

              <div className="space-y-3">
                {/* Seekbar */}
                <div
                  ref={progressRef}
                  onClick={handleSeek}
                  className="h-4 w-full bg-[#180b06] border border-[#5a4136] relative cursor-pointer"
                >
                  <div
                    className="absolute top-0 left-0 h-full bg-[#ff6600] shadow-[0_0_15px_rgba(255,102,0,0.6)]"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center font-mono-data text-xs">
                  <span className="text-[#c8c6c6]">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>

                  {/* UI Mini-bars Visualizer */}
                  <div className="visualizer-container">
                    {[...Array(8)].map((_, i) => (
                      <span
                        key={i}
                        ref={(el) => (barRefs.current[i] = el)}
                        className={`visualizer-bar ${isPlaying ? 'playing' : ''}`}
                      ></span>
                    ))}
                  </div>

                  <span className={`text-[#ff6600] ${isPlaying ? 'animate-pulse' : ''}`}>
                    {statusText}
                  </span>
                </div>

                {/* Real-time canvas telemetry visualizer */}
                <div className="relative bg-[#180b06] border border-[#5a4136]/30 h-16 w-full overflow-hidden mt-4">
                  <div className="absolute top-1 left-2 font-mono-data text-[9px] text-[#ff6600]/60 select-none pointer-events-none">
                    TELEMETRÍA DE FRECUENCIA // VELOCIDAD SÓNICA
                  </div>
                  <canvas ref={canvasRef} className="w-full h-full block"></canvas>
                </div>
              </div>

              {/* Player buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={togglePlay}
                  className="bg-[#ff6600] text-[#561d00] px-8 py-3 font-display-lg text-xl uppercase flex items-center gap-2 hover:brightness-110 transition-all font-bold"
                >
                  <span className="material-symbols-outlined">
                    {isPlaying ? 'pause_circle' : 'play_circle'}
                  </span>
                  <span>{isPlaying ? 'PAUSAR' : 'REPRODUCIR'}</span>
                </button>
                <a
                  href="#beat-lab"
                  className="border border-[#aa8a7d] text-[#f8ddd2] px-8 py-3 font-label-sm uppercase hover:bg-white hover:text-black transition-all"
                >
                  IR AL LABORATORIO
                </a>

                {/* Sports selector */}
                <div className="flex items-center gap-2 border border-[#5a4136] px-4 py-2.5 bg-[#180b06]">
                  <span className="font-mono-data text-[10px] text-[#c8c6c6] uppercase select-none">
                    PISTA:
                  </span>
                  <select
                    value={currentTrackKey}
                    onChange={(e) => handleTrackSelect(e.target.value, isPlaying)}
                    className="bg-transparent text-[#ff6600] font-label-sm uppercase outline-none cursor-pointer border-none py-0 focus:ring-0 text-xs font-bold"
                  >
                    <option value="mediodolor" className="bg-[#2b1c16] text-[#f8ddd2]">
                      ME DIO COLOR
                    </option>
                    <option value="deborah" className="bg-[#2b1c16] text-[#f8ddd2]">
                      DEBORAH
                    </option>
                    <option value="ilusionado" className="bg-[#2b1c16] text-[#f8ddd2]">
                      ILUSIONADO
                    </option>
                    <option value="incomprendido" className="bg-[#2b1c16] text-[#f8ddd2]">
                      INCOMPRENDIDO
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* YouTube Bento Releases Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {Object.entries(tracks)
            .filter(([_, t]) => t.videoId !== null)
            .map(([key, t]) => (
              <div
                key={key}
                className="bg-[#2b1c16] border border-[#5a4136] group hover:border-[#ff6600] transition-all"
              >
                <div className="aspect-video bg-[#42312a] overflow-hidden relative">
                  <img
                    alt={`${t.title} Thumbnail`}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src={`https://img.youtube.com/vi/${t.videoId}/maxresdefault.jpg`}
                  />
                  <button
                    onClick={() => onPlayVideo(t.videoId)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity w-full h-full border-none cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[#ff6600] text-6xl">
                      play_circle
                    </span>
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <h4 className="font-display-lg text-[32px] uppercase min-h-[64px]">
                    {t.title} ({t.artist.toUpperCase()})
                  </h4>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onPlayVideo(t.videoId)}
                      className="flex-1 bg-[#42312a] border border-[#aa8a7d] text-[#f8ddd2] py-3 font-label-sm uppercase tracking-widest hover:bg-white hover:text-black transition-all text-center text-xs cursor-pointer"
                    >
                      VER VIDEO
                    </button>
                    <button
                      onClick={() => onEscuchar(key)}
                      className="flex-1 bg-[#ff6600] text-[#561d00] py-3 font-label-sm uppercase tracking-widest hover:brightness-110 transition-all text-center text-xs font-bold cursor-pointer"
                    >
                      ESCUCHAR
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedPlayer
