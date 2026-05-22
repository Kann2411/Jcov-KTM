import React from 'react'

function Equipment() {
  const gearItems = [
    {
      img: '/images/ktm1.png',
      label: 'ANALOG CONSOLE // CUSTOM TUNED'
    },
    {
      img: '/images/ktm2.png',
      label: 'MODULAR RACK // NEURAL ENGINE'
    },
    {
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWJyFXiRzPWa3l-n95wdXDrGpG3qz4TltjYTUwbSZbO7-F3CHyxs_d1lp3smNqbWPIdBjp6pKi7TzyW_wgKsxAnXPBH0m2NCsnWJLBGUmhEfPkUmF7seUqZFPHUn7qTR_ZjXHjtKG7t0Ke9_ha4OjZOgQEgtcHQENy1gRpu7YXvFore9u7TiQuMcJdQE2Fpfj2mpFRiQJhPuCSop-vkYbQnh9uAUfRto4nrxY9EvRXwro5TkJI7h2yadNjYGA0Pq087r0q8YQxWQw',
      label: 'VOCAL CAPTURE // TITANIUM CORE'
    },
    {
      img: '/images/ktm3.png',
      label: 'BEAT COMMAND // VELOCITY PADS'
    }
  ]

  return (
    <section className="py-24 px-4 md:px-16 bg-[#050811]" id="equipment">
      <div className="text-center mb-16">
        <h2 className="font-display-lg text-[64px] md:text-[96px] uppercase inline-block border-b-8 border-[#2563eb] pb-2">
          EL GARAJE
        </h2>
        <p className="font-label-sm tracking-widest text-[#c8c6c6] mt-4">
          EQUIPO DE PRODUCCIÓN DE ALTO RENDIMIENTO
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gearItems.map((item, idx) => (
          <div key={idx} className="relative aspect-square overflow-hidden group border border-[#273763]">
            <img
              alt={`Gear ${idx + 1}`}
              className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-500"
              src={item.img}
            />
            <div className="absolute inset-0 bg-[#0a0f1d]/80 opacity-0 group-hover:opacity-100 flex items-center justify-center p-4 transition-opacity duration-300">
              <span className="font-label-sm text-[#93c5fd] text-center uppercase tracking-wider text-xs sm:text-sm">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Equipment
