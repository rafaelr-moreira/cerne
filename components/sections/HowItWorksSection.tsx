const steps = [
  {
    num:   '1',
    title: 'A reunião vira necessidades.',
    body:  'Você cola a transcrição e o Cerne propõe as necessidades e os pontos de atenção daquele cliente.',
  },
  {
    num:   '2',
    title: 'Você confirma.',
    body:  'Aceite, edite ou descarte com um clique. A palavra final é sua.',
  },
  {
    num:   '3',
    title: 'O radar mostra quem precisa de você hoje.',
    body:  'Cada cliente aparece no radar, com o motivo da posição.',
  },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="bg-sand py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-14">
          <p className="text-sm font-medium text-green-mid uppercase tracking-widest mb-3">
            Como funciona
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-ink leading-tight">
            Três passos. Sem copiar e colar.
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step) => (
            <div key={step.num} className="flex gap-5">
              <div
                className="flex-shrink-0 w-10 h-10 rounded-full bg-forest text-offwhite font-heading text-lg flex items-center justify-center select-none"
                aria-hidden="true"
              >
                {step.num}
              </div>
              <div className="pt-1">
                <h3 className="font-heading text-xl text-ink mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-ink/70 text-sm leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
