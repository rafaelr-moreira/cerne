export function HeroSection() {
  return (
    <section className="bg-forest text-offwhite relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 lg:pt-44 lg:pb-36 text-center">
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight mb-7">
          Cada cliente no seu radar.
        </h1>

        <p className="text-xl sm:text-2xl text-offwhite/70 leading-relaxed max-w-2xl mx-auto mb-12">
          O Cerne transforma suas reuniões em um mapa vivo do que cada
          cliente precisa, e mostra quem precisa de você hoje.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#lista-de-espera"
            className="inline-flex items-center justify-center px-8 py-4 bg-radar-green text-forest font-semibold rounded-lg text-base hover:bg-radar-green/90 btn-glow-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            Quero testar
          </a>
          <a
            href="#radar"
            className="inline-flex items-center justify-center px-8 py-4 border border-offwhite/25 text-offwhite font-semibold rounded-lg text-base hover:bg-offwhite/5 btn-glow-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offwhite/50"
          >
            Ver o radar em ação
          </a>
        </div>
      </div>

      {/* Subtle bottom fade */}
      <div
        className="absolute bottom-0 inset-x-0 h-20 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, #0e2a2420)' }}
        aria-hidden="true"
      />
    </section>
  )
}
