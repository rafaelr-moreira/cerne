const cards = [
  {
    title: 'Relatório no seu formato',
    body:  'Resumo, decisões, prazos, pendências e riscos extraídos da transcrição.',
  },
  {
    title: 'Mensagem pronta no seu tom',
    body:  'O rascunho vem pronto; você revisa e envia.',
  },
  {
    title: 'Follow-up que não se perde',
    body:  'Lembrete agendado para 15 dias depois, com fila de pendentes.',
  },
  {
    title: 'Briefing antes da reunião',
    body:  'Histórico, dificuldades recorrentes e pauta priorizada.',
  },
]

const roadmap = [
  'Integração com Teams e Meet',
  'Envio pelo WhatsApp',
  'Versão para equipes',
]

function IconRelatorio() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4 2h7l4 4v10a1 1 0 01-1 1H4a1 1 0 01-1-1V3a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M11 2v4h4" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <line x1="6" y1="9" x2="12" y2="9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="6" y1="12" x2="12" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="6" y1="15" x2="10" y2="15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

function IconMensagem() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 3a1 1 0 011-1h12a1 1 0 011 1v9a1 1 0 01-1 1H6l-4 3V3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="6" cy="7.5" r="1" fill="currentColor"/>
      <circle cx="9" cy="7.5" r="1" fill="currentColor"/>
      <circle cx="12" cy="7.5" r="1" fill="currentColor"/>
    </svg>
  )
}

function IconFollowup() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 9h12M11 5l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconBriefing() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M6 9l2.5 2.5L12 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

const ICON_COMPONENTS = [IconRelatorio, IconMensagem, IconFollowup, IconBriefing]

export function CycleSection() {
  return (
    <section className="bg-sand py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h2 className="font-heading text-4xl sm:text-5xl text-ink leading-tight mb-4">
            Do fim da reunião ao follow-up, sem copiar e colar.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {cards.map((card, i) => {
            const Icon = ICON_COMPONENTS[i]
            return (
              <div
                key={card.title}
                className="bg-offwhite rounded-2xl p-6 border border-sand"
              >
                <div className="w-8 h-8 rounded-lg bg-forest/8 mb-4 flex items-center justify-center text-radar-green">
                  <Icon />
                </div>
                <h3 className="font-heading text-lg text-ink mb-2 leading-snug">
                  {card.title}
                </h3>
                <p className="text-ink/70 text-sm leading-relaxed">{card.body}</p>
              </div>
            )
          })}
        </div>

        {/* Roadmap chips */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs text-ink/50 font-medium uppercase tracking-wide">
            Em breve:
          </span>
          {roadmap.map((item) => (
            <span
              key={item}
              className="inline-flex items-center px-3 py-1 rounded-full border border-ink/15 text-xs text-ink/60"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
