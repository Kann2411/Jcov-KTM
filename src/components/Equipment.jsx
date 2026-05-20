import React from 'react'

function Equipment() {
  const gearItems = [
    {
      img: 'https://lh3.googleusercontent.com/aida/ADBb0uhK5KXARyxbRkznDaEywOIUx7e5ueZ0DXPbJ5pNwgdRGzEJn5ri8iWCeL2vyljJ68fJG9DJsSacwmX4Un0mtMWuhX_im5b5mjJKJ_8I0uxwb_UcozQohx4Oi7lh1a2AbIaELg7Z_wJ7bJgsB_vp6x_WcSMwJb1cQeuoFNc2sJ5drFM-1NTq0W6aQme5o5i2EbRS-Q0YCNvpoqeUtVl4XFH6GT1Y4ZNd-pPzP7ss_TukJoFQb9BY9hNW1wTMH1OtY_TTM14qUkTmfg',
      label: 'ANALOG CONSOLE // CUSTOM TUNED'
    },
    {
      img: 'https://lh3.googleusercontent.com/aida/ADBb0ug4bWZ7c86R-fFgKcW9mlUhSBKt8LttWzHFc7sh4AJBawAuW340PQTrbMPkZZJr8rAa1iyn_07TxhX2HuEzqCe7VjuO7YkoJ7tDD3f1RfD3rh9CbxpsVKbJzYwjIFeKYlxwPoovP1q0ARYe4MrzE27y7WvlTKu69d9XFrze2nBpwPrlq0t4cPzZLNrO32KEKfaLrizZCCI3Ty0JXF6pLpcQQG00npO6K5OFyfB-7mgvsVb9-3BX7vlZGjO_FG45r46T75-Kwzg-Jg',
      label: 'MODULAR RACK // NEURAL ENGINE'
    },
    {
      img: 'https://lh3.googleusercontent.com/aida/ADBb0ujAxO9dUqEVRv-DrnD8t0u0Pgj2Mgdl7AnPc0yx7qM78XMliwNdIUHdv1urg0vnIJzjFaptC0uMiL5kKYNtL7HdkfKoHIfpTQMi7sApRtADWfLbwh6H1gxEu01FS_AIw7XwJSvRiHQudTgyhnZSpUuEs8GuTLtVTZYiO9alhW8C7hfF8tropE_iWExK9h4jfcsBXSrKfS1ZlJ-CL-7FIQce-VeI2Cdvxwk0UpkScgCm2shwr_subh0VbpMCe6OYo5ho9GbVY1Lb',
      label: 'VOCAL CAPTURE // TITANIUM CORE'
    },
    {
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWJyFXiRzPWa3l-n95wdXDrGpG3qz4TltjYTUwbSZbO7-F3CHyxs_d1lp3smNqbWPIdBjp6pKi7TzyW_wgKsxAnXPBH0m2NCsnWJLBGUmhEfPkUmF7seUqZFPHUn7qTR_ZjXHjtKG7t0Ke9_ha4OjZOgQEgtcHQENy1gRpu7YXvFore9u7TiQuMcJdQE2Fpfj2mpFRiQJhPuCSop-vkYbQnh9uAUfRto4nrxY9EvRXwro5TkJI7h2yadNjYGA0Pq087r0q8YQxWQw',
      label: 'BEAT COMMAND // VELOCITY PADS'
    }
  ]

  return (
    <section className="py-24 px-4 md:px-16 bg-[#180b06]" id="equipment">
      <div className="text-center mb-16">
        <h2 className="font-display-lg text-[64px] md:text-[96px] uppercase inline-block border-b-8 border-[#ff6600] pb-2">
          EL GARAJE
        </h2>
        <p className="font-label-sm tracking-widest text-[#c8c6c6] mt-4">
          EQUIPO DE PRODUCCIÓN DE ALTO RENDIMIENTO
        </p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gearItems.map((item, idx) => (
          <div key={idx} className="relative aspect-square overflow-hidden group border border-[#5a4136]">
            <img
              alt={`Gear ${idx + 1}`}
              className="w-full h-full object-cover grayscale group-hover:scale-110 transition-transform duration-500"
              src={item.img}
            />
            <div className="absolute inset-0 bg-[#1d100a]/80 opacity-0 group-hover:opacity-100 flex items-center justify-center p-4 transition-opacity duration-300">
              <span className="font-label-sm text-[#ffb596] text-center uppercase tracking-wider text-xs sm:text-sm">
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
