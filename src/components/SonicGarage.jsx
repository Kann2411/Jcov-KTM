import React, { useState, useEffect, useRef } from 'react'

// Presets Rítmicos
const presets = {
  trap: {
    bpm: 130,
    kick:  [true, false, false, false, false, false, false, true, false, false, false, false, false, false, true, false],
    snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
    hihat: [true, false, true, true, true, false, true, true, true, false, true, true, true, true, true, true],
    synth: [true, false, false, true, false, false, true, false, true, false, false, true, false, false, true, false]
  },
  techno: {
    bpm: 140,
    kick:  [true, false, false, false, true, false, false, false, true, false, false, false, true, false, false, false],
    snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
    hihat: [false, false, true, false, false, false, true, false, false, false, true, false, false, false, true, false],
    synth: [true, true, false, true, true, true, false, true, true, true, false, true, true, true, false, true]
  },
  cyberpunk: {
    bpm: 112,
    kick:  [true, false, false, false, false, false, true, false, true, false, false, false, false, false, true, false],
    snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
    hihat: [true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true],
    synth: [true, false, true, false, true, true, false, true, true, false, true, false, true, true, false, true]
  },
  custom: {
    bpm: 128,
    kick:  Array(16).fill(false),
    snare: Array(16).fill(false),
    hihat: Array(16).fill(false),
    synth: Array(16).fill(false)
  }
}

// Synthesis audio utility functions
const makeDistortionCurve = (amount) => {
  const k = typeof amount === 'number' ? amount : 50
  const n_samples = 44100
  const curve = new Float32Array(n_samples)
  const deg = Math.PI / 180
  for (let i = 0; i < n_samples; ++i) {
    const x = (i * 2) / n_samples - 1
    curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x))
  }
  return curve
}

const playKick = (ctx, masterGain, time) => {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.connect(gain)
  gain.connect(masterGain)
  osc.frequency.setValueAtTime(160, time)
  osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.3)
  gain.gain.setValueAtTime(1.0, time)
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.3)
  osc.start(time)
  osc.stop(time + 0.3)
}

const playSnare = (ctx, masterGain, time) => {
  const osc = ctx.createOscillator()
  const oscGain = ctx.createGain()
  osc.type = 'triangle'
  osc.connect(oscGain)
  oscGain.connect(masterGain)
  osc.frequency.setValueAtTime(180, time)
  osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.12)
  oscGain.gain.setValueAtTime(0.6, time)
  oscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.12)

  // White noise
  const bufferSize = ctx.sampleRate * 0.18
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const noiseFilter = ctx.createBiquadFilter()
  noiseFilter.type = 'bandpass'
  noiseFilter.frequency.value = 1200
  const noiseGain = ctx.createGain()
  noiseGain.gain.setValueAtTime(0.35, time)
  noiseGain.gain.exponentialRampToValueAtTime(0.01, time + 0.18)

  noise.connect(noiseFilter)
  noiseFilter.connect(noiseGain)
  noiseGain.connect(masterGain)

  osc.start(time)
  osc.stop(time + 0.12)
  noise.start(time)
  noise.stop(time + 0.18)
}

const playHihat = (ctx, masterGain, time) => {
  const bufferSize = ctx.sampleRate * 0.04
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1
  }
  const noise = ctx.createBufferSource()
  noise.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = 7500
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.15, time)
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.04)

  noise.connect(filter)
  filter.connect(gain)
  gain.connect(masterGain)

  noise.start(time)
  noise.stop(time + 0.04)
}

const playBass = (ctx, masterGain, time, pitch, bassLevel, distortion, resonance) => {
  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  if (distortion > 0) {
    const distNode = ctx.createWaveShaper()
    distNode.curve = makeDistortionCurve(distortion * 2.2)
    distNode.oversample = '4x'
    osc.connect(distNode)
    distNode.connect(filter)
  } else {
    osc.connect(filter)
  }

  filter.connect(gain)
  gain.connect(masterGain)

  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(pitch, time)

  filter.type = 'lowpass'
  const cutoffFreq = (bassLevel / 100) * 1100 + 80
  filter.frequency.setValueAtTime(cutoffFreq, time)
  filter.Q.setValueAtTime((resonance / 100) * 18, time)

  gain.gain.setValueAtTime(0.0, time)
  gain.gain.linearRampToValueAtTime(0.42, time + 0.04)
  gain.gain.exponentialRampToValueAtTime(0.01, time + 0.22)

  osc.start(time)
  osc.stop(time + 0.24)
}

// Custom Reusable Knob Component
function Knob({ label, value, onChange }) {
  const handleStart = (e) => {
    e.preventDefault()
    const startY = e.clientY || (e.touches && e.touches[0].clientY)
    const startVal = value

    const handleMove = (moveEvent) => {
      const currentY = moveEvent.clientY || (moveEvent.touches && moveEvent.touches[0].clientY)
      const deltaY = startY - currentY
      const sensitivity = 0.8
      let newVal = startVal + deltaY * sensitivity
      newVal = Math.max(0, Math.min(100, newVal))
      onChange(Math.round(newVal))
    }

    const handleEnd = () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseup', handleEnd)
      window.removeEventListener('touchmove', handleMove)
      window.removeEventListener('touchend', handleEnd)
      document.body.style.cursor = 'default'
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseup', handleEnd)
    window.addEventListener('touchmove', handleMove, { passive: false })
    window.addEventListener('touchend', handleEnd)
    document.body.style.cursor = 'ns-resize'
  }

  // Dial rotation angle (-135 to 135 deg)
  const angle = -135 + (value / 100) * 270

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-label-sm text-[#c8c6c6] text-[10px] uppercase font-bold select-none">
        {label}
      </span>
      <div
        onMouseDown={handleStart}
        onTouchStart={handleStart}
        className="knob-container"
      >
        <div
          className="knob-indicator"
          style={{ transform: `rotate(${angle}deg)` }}
        ></div>
      </div>
      <span className="knob-value font-mono-data text-xs text-[#ffb596] select-none">
        {Math.round(value)}%
      </span>
    </div>
  )
}

function SonicGarage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [bpm, setBpm] = useState(130)
  const [bassLevel, setBassLevel] = useState(50)
  const [distortion, setDistortion] = useState(10)
  const [resonance, setResonance] = useState(30)
  const [synthVol, setSynthVol] = useState(70)
  const [preset, setPreset] = useState('trap')
  
  const [sequencerGrid, setSequencerGrid] = useState({
    kick:  [true, false, false, false, false, false, false, true, false, false, false, false, false, false, true, false],
    snare: [false, false, false, false, true, false, false, false, false, false, false, false, true, false, false, false],
    hihat: [true, false, true, true, true, false, true, true, true, false, true, true, true, true, true, true],
    synth: [true, false, false, true, false, false, true, false, true, false, false, true, false, false, true, false]
  })

  const [activeStep, setActiveStep] = useState(-1)

  // Web Audio Context refs
  const audioCtxRef = useRef(null)
  const masterGainRef = useRef(null)

  // Scheduler timing refs
  const schedulerTimerRef = useRef(null)
  const nextNoteTimeRef = useRef(0.0)
  const beatIndexRef = useRef(0)

  // Sync refs to avoid stale closures in Web Audio schedule loop
  const bpmRef = useRef(bpm)
  const gridRef = useRef(sequencerGrid)
  const bassLevelRef = useRef(bassLevel)
  const distortionRef = useRef(distortion)
  const resonanceRef = useRef(resonance)
  const synthVolRef = useRef(synthVol)

  useEffect(() => { bpmRef.current = bpm }, [bpm])
  useEffect(() => { gridRef.current = sequencerGrid }, [sequencerGrid])
  useEffect(() => { bassLevelRef.current = bassLevel }, [bassLevel])
  useEffect(() => { distortionRef.current = distortion }, [distortion])
  useEffect(() => { resonanceRef.current = resonance }, [resonance])
  useEffect(() => { synthVolRef.current = synthVol }, [synthVol])

  // Initialize Web Audio Context
  const initAudio = () => {
    if (audioCtxRef.current) return
    const AudioContext = window.AudioContext || window.webkitAudioContext
    const ctx = new AudioContext()
    audioCtxRef.current = ctx

    const gainNode = ctx.createGain()
    // Initial volume scaling
    gainNode.gain.setValueAtTime((synthVol / 100) * 0.4, ctx.currentTime)
    gainNode.connect(ctx.destination)
    masterGainRef.current = gainNode
  }

  // Update Synthesizer master gain when volume slider/knob modulates
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime((synthVol / 100) * 0.4, audioCtxRef.current.currentTime)
    }
  }, [synthVol])

  // Beat Listening sound trigger (tactical sound response)
  const previewSound = (channel) => {
    initAudio()
    const ctx = audioCtxRef.current
    const masterGain = masterGainRef.current
    if (!ctx || !masterGain) return

    if (ctx.state === 'suspended') {
      ctx.resume()
    }

    const time = ctx.currentTime
    if (channel === 'kick') playKick(ctx, masterGain, time)
    else if (channel === 'snare') playSnare(ctx, masterGain, time)
    else if (channel === 'hihat') playHihat(ctx, masterGain, time)
    else if (channel === 'synth') playBass(ctx, masterGain, time, 55, bassLevelRef.current, distortionRef.current, resonanceRef.current)
  }

  // Scheduling engine
  const advanceBeat = () => {
    const secondsPerBeat = 60.0 / bpmRef.current
    const stepTime = secondsPerBeat / 4 // 1/16 steps
    nextNoteTimeRef.current += stepTime

    const currentStep = beatIndexRef.current

    // Sync playhead state with scheduler time
    const timeToStep = (nextNoteTimeRef.current - audioCtxRef.current.currentTime) * 1000
    setTimeout(() => {
      setActiveStep(currentStep)
    }, Math.max(0, timeToStep - 15))

    beatIndexRef.current = (beatIndexRef.current + 1) % 16
  }

  const scheduleNextBeat = (step, time) => {
    const ctx = audioCtxRef.current
    const masterGain = masterGainRef.current
    if (!ctx || !masterGain) return

    const grid = gridRef.current

    if (grid.kick[step]) playKick(ctx, masterGain, time)
    if (grid.snare[step]) playSnare(ctx, masterGain, time)
    if (grid.hihat[step]) playHihat(ctx, masterGain, time)
    if (grid.synth[step]) {
      const bassNotes = [55, 55, 65.41, 55, 58.27, 48.99, 55, 73.42, 55, 55, 73.42, 55, 65.41, 65.41, 55, 48.99]
      const freq = bassNotes[step]
      playBass(ctx, masterGain, time, freq, bassLevelRef.current, distortionRef.current, resonanceRef.current)
    }
  }

  const scheduler = () => {
    const ctx = audioCtxRef.current
    if (!ctx) return
    
    while (nextNoteTimeRef.current < ctx.currentTime + 0.1) {
      scheduleNextBeat(beatIndexRef.current, nextNoteTimeRef.current)
      advanceBeat()
    }
    schedulerTimerRef.current = setTimeout(scheduler, 25.0)
  }

  // Sequencer Playback Toggler
  const toggleSequencer = () => {
    initAudio()
    const ctx = audioCtxRef.current
    if (!ctx) return

    if (ctx.state === 'suspended') {
      ctx.resume()
    }

    if (isPlaying) {
      setIsPlaying(false)
      clearTimeout(schedulerTimerRef.current)
      setActiveStep(-1)
    } else {
      setIsPlaying(true)
      nextNoteTimeRef.current = ctx.currentTime + 0.05
      beatIndexRef.current = 0
      scheduler()
    }
  }

  // Preset Changer
  const handlePresetChange = (e) => {
    const name = e.target.value
    setPreset(name)
    const selectedPreset = presets[name]
    if (!selectedPreset) return

    setBpm(selectedPreset.bpm)
    setSequencerGrid({
      kick: [...selectedPreset.kick],
      snare: [...selectedPreset.snare],
      hihat: [...selectedPreset.hihat],
      synth: [...selectedPreset.synth]
    })
  }

  // Toggle sequencer pad
  const handlePadClick = (channel, step) => {
    const currentChannelRow = [...sequencerGrid[channel]]
    const active = !currentChannelRow[step]
    currentChannelRow[step] = active

    setSequencerGrid({
      ...sequencerGrid,
      [channel]: currentChannelRow
    })

    setPreset('custom')

    if (active) {
      previewSound(channel)
    }
  }

  // Clear Grid
  const handleClearGrid = () => {
    setSequencerGrid({
      kick: Array(16).fill(false),
      snare: Array(16).fill(false),
      hihat: Array(16).fill(false),
      synth: Array(16).fill(false)
    })
    setPreset('custom')
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimeout(schedulerTimerRef.current)
    }
  }, [])

  // Calculate decorative sprint seconds based on BPM
  const sprintSeconds = (4.2 - ((bpm - 90) / 50) * 2.0).toFixed(1)

  return (
    <section className="py-24 px-4 md:px-16 bg-[#261812] border-b-2 border-[#5a4136]" id="beat-lab">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <h2 className="font-display-lg text-[64px] md:text-[96px] uppercase text-[#ff6600] leading-none">
            GARAJE SÓNICO
          </h2>
          <p className="font-label-sm text-[#c8c6c6] mt-4 uppercase tracking-widest text-xs md:text-sm">
            MOTOR DE SÍNTESIS DE BEATS // READY TO RACE
          </p>
        </div>
        <p className="font-label-sm text-[#c8c6c6] mb-2 uppercase hidden md:block">
          INGENIERÍA MODULAR INTERACTIVA
        </p>
      </div>

      {/* Control panel for Synth */}
      <div className="bg-[#2b1c16] border-2 border-[#ff6600] p-6 relative overflow-hidden orange-glow">
        <div className="absolute top-0 right-0 p-4 font-mono-data text-[#ff6600] opacity-50 hidden sm:block">
          ESTADO_DEL_MOTOR: {isPlaying ? 'ACTIVO' : 'DETENIDO'}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Controls Side: Knobs & BPM */}
          <div className="lg:col-span-1 flex flex-col justify-between space-y-6 bg-[#180b06] p-6 border border-[#5a4136]">
            <div>
              <h3 className="font-display-lg text-2xl text-[#ff6600] uppercase mb-2">MODULAR SYNTH PANEL</h3>
              <p className="font-label-sm text-[#c8c6c6] text-[10px]">
                ARRASTRA LOS CONTROLES PARA MODULAR EL SONIDO
              </p>
            </div>

            {/* Knobs Grid */}
            <div className="grid grid-cols-2 gap-4 justify-items-center my-4">
              <Knob
                label="BASS FREQ"
                value={bassLevel}
                onChange={setBassLevel}
              />
              <Knob
                label="DRIVE/DIST"
                value={distortion}
                onChange={setDistortion}
              />
              <Knob
                label="RESONANCE"
                value={resonance}
                onChange={setResonance}
              />
              <Knob
                label="SYNTH VOL"
                value={synthVol}
                onChange={setSynthVol}
              />
            </div>

            {/* BPM Slider */}
            <div className="space-y-2 pt-2 border-t border-[#5a4136]/20">
              <div className="flex justify-between items-center font-mono-data text-xs">
                <span className="text-[#c8c6c6]">TEMPO (BPM):</span>
                <span className="text-[#ff6600] font-bold">{bpm} BPM</span>
              </div>
              <input
                type="range"
                min="90"
                max="140"
                value={bpm}
                onChange={(e) => {
                  setBpm(parseInt(e.target.value))
                  setPreset('custom')
                }}
                className="w-full h-1 bg-[#362620] rounded-lg appearance-none cursor-pointer accent-[#ff6600]"
              />
            </div>
          </div>

          {/* Sequencer Grid Side */}
          <div className="lg:col-span-2 flex flex-col justify-between space-y-6 bg-[#180b06] p-6 border border-[#5a4136]">
            <div className="flex justify-between items-center font-mono-data text-xs border-b border-[#5a4136]/30 pb-2">
              <span className="text-[#c8c6c6] uppercase font-bold">MATRIZ SECUENCIADORA SÓNICA:</span>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleClearGrid}
                  className="text-xs text-[#ffb4ab] hover:underline uppercase font-bold cursor-pointer"
                >
                  LIMPIAR
                </button>
                <span className="text-[#ff6600] font-bold text-xs">GRID ACTIVO</span>
              </div>
            </div>

            {/* Sequencer Channels */}
            <div className="space-y-3 select-none overflow-x-auto pb-2 scrollbar-thin">
              {/* Row 1: Kick */}
              <div className="flex items-center gap-3 min-w-[500px]">
                <span className="font-label-sm text-[#ff6600] text-[10px] w-14 uppercase tracking-tighter text-right font-bold select-none">
                  KICK
                </span>
                <div className="flex gap-1.5 flex-1 justify-between">
                  {sequencerGrid.kick.map((active, step) => (
                    <button
                      key={`kick-${step}`}
                      type="button"
                      onClick={() => handlePadClick('kick', step)}
                      className={`seq-pad ${active ? 'row-kick-active' : ''} ${activeStep === step ? 'step-playing' : ''}`}
                    />
                  ))}
                </div>
              </div>

              {/* Row 2: Snare */}
              <div className="flex items-center gap-3 min-w-[500px]">
                <span className="font-label-sm text-[#9ccaff] w-14 text-[10px] uppercase tracking-tighter text-right font-bold select-none">
                  SNARE
                </span>
                <div className="flex gap-1.5 flex-1 justify-between">
                  {sequencerGrid.snare.map((active, step) => (
                    <button
                      key={`snare-${step}`}
                      type="button"
                      onClick={() => handlePadClick('snare', step)}
                      className={`seq-pad ${active ? 'row-snare-active' : ''} ${activeStep === step ? 'step-playing' : ''}`}
                    />
                  ))}
                </div>
              </div>

              {/* Row 3: Hi-hat */}
              <div className="flex items-center gap-3 min-w-[500px]">
                <span className="font-label-sm text-[#c8c6c6] w-14 text-[10px] uppercase tracking-tighter text-right font-bold select-none">
                  HI-HAT
                </span>
                <div className="flex gap-1.5 flex-1 justify-between">
                  {sequencerGrid.hihat.map((active, step) => (
                    <button
                      key={`hihat-${step}`}
                      type="button"
                      onClick={() => handlePadClick('hihat', step)}
                      className={`seq-pad ${active ? 'row-hihat-active' : ''} ${activeStep === step ? 'step-playing' : ''}`}
                    />
                  ))}
                </div>
              </div>

              {/* Row 4: Synth */}
              <div className="flex items-center gap-3 min-w-[500px]">
                <span className="font-label-sm text-[#ffb596] w-14 text-[10px] uppercase tracking-tighter text-right font-bold select-none">
                  SYNTH BASS
                </span>
                <div className="flex gap-1.5 flex-1 justify-between">
                  {sequencerGrid.synth.map((active, step) => (
                    <button
                      key={`synth-${step}`}
                      type="button"
                      onClick={() => handlePadClick('synth', step)}
                      className={`seq-pad ${active ? 'row-synth-active' : ''} ${activeStep === step ? 'step-playing' : ''}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Control Actions */}
            <div className="flex flex-wrap gap-4 items-center justify-between border-t border-[#5a4136]/30 pt-4">
              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={toggleSequencer}
                  className="bg-[#ff6600] text-[#561d00] px-6 py-3 font-display-lg text-lg uppercase flex items-center gap-2 hover:brightness-110 transition-all orange-glow font-bold cursor-pointer"
                >
                  <span className="material-symbols-outlined">
                    {isPlaying ? 'pause_circle' : 'play_circle'}
                  </span>
                  <span>{isPlaying ? 'PAUSAR BEAT' : 'INICIAR BEAT'}</span>
                </button>

                {/* Preset selector */}
                <div className="flex items-center gap-2 border border-[#5a4136] px-3 py-2 bg-[#2b1c16]">
                  <span className="font-mono-data text-[9px] text-[#c8c6c6] uppercase select-none">
                    PRESETS:
                  </span>
                  <select
                    value={preset}
                    onChange={handlePresetChange}
                    className="bg-transparent text-[#ff6600] font-label-sm uppercase outline-none cursor-pointer border-none py-0 focus:ring-0 text-[10px] font-bold"
                  >
                    <option value="trap" className="bg-[#2b1c16] text-[#f8ddd2]">TRAP UNDERGROUND</option>
                    <option value="techno" className="bg-[#2b1c16] text-[#f8ddd2]">HARD TECHNO NITRO</option>
                    <option value="cyberpunk" className="bg-[#2b1c16] text-[#f8ddd2]">CYBERPUNK ACID</option>
                    <option value="custom" className="bg-[#2b1c16] text-[#f8ddd2]">CUSTOM BEAT</option>
                  </select>
                </div>
              </div>

              {/* Legends */}
              <div className="hidden sm:flex gap-3 text-[9px] font-label-sm text-[#c8c6c6]/60">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#ff6600] inline-block"></span> KICK
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#009cfc] inline-block"></span> SNARE
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#c8c6c6] inline-block"></span> HIHAT
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 bg-[#ffb596] inline-block"></span> SYNTH
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative dashboard value synced to BPM */}
      <div className="flex justify-end mt-4 select-none font-mono-data text-xs text-[#c8c6c6] opacity-70">
        SPRINT CALCULATION // 0-100 BPM EN {sprintSeconds} SEGUNDOS
      </div>
    </section>
  )
}

export default SonicGarage
