import { ClientRadar } from '@/components/ui/ClientRadar'

export function RadarSection() {
  return (
    <section id="radar" className="bg-offwhite py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title — full width, centered */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-medium text-green-mid uppercase tracking-widest mb-3">
            O Radar
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-ink leading-tight mb-4">
            Veja a carteira inteira de relance.
          </h2>
          <p className="text-lg text-ink/70 leading-relaxed">
            Quanto mais perto do centro, mais urgente. O setor mostra o tipo
            de necessidade. Clique em qualquer ponto para ver os detalhes.
          </p>
        </div>

        <ClientRadar mode="full" />
      </div>
    </section>
  )
}
