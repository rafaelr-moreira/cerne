'use client'

const plans = [
  { name: 'Essencial',    price: 'R$ 129', limit: 'Até 50 clientes ativos' },
  { name: 'Profissional', price: 'R$ 249', limit: 'De 51 a 150 clientes ativos' },
  { name: 'Avançado',     price: 'R$ 399', limit: 'De 151 a 300 clientes ativos' },
]

const features = [
  'Resumo curto de cada reunião transcrita',
  'Ficha do cliente atualizada',
  'Rascunho de follow-up para você revisar e enviar',
  'Radar de clientes',
  'Preparo para a próxima reunião',
  'Lembretes de acompanhamento',
]

export function PricingSection() {
  return (
    <section id="planos" className="bg-forest text-offwhite py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="text-sm font-medium text-radar-green uppercase tracking-widest mb-4">
            Planos e preços
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl leading-tight mb-5">
            Um plano para o tamanho da sua carteira
          </h2>
          <p className="text-lg text-offwhite/70 leading-relaxed">
            Os mesmos recursos em todos os planos. O que muda é o número de clientes ativos.
          </p>
        </div>

        <ul className="grid gap-6 lg:grid-cols-3 list-none p-0">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className="flex flex-col min-w-0 bg-green-mid/20 border border-offwhite/10 rounded-2xl p-7"
            >
              <h3 className="font-heading text-2xl text-offwhite leading-snug mb-4">
                {plan.name}
              </h3>
              <p className="mb-1">
                <span className="font-heading text-4xl sm:text-5xl text-offwhite">{plan.price}</span>
                <span className="text-offwhite/65 text-base">/mês</span>
              </p>
              <p className="text-radar-green text-sm font-medium mb-6">{plan.limit}</p>

              <ul className="space-y-3 mb-8 list-none p-0">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-offwhite/80 leading-relaxed">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 mt-1 text-radar-green"
                      aria-hidden="true"
                    >
                      <path d="M3 8.5 6.5 12 13 4.5" />
                    </svg>
                    <span className="min-w-0">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#lista-de-espera"
                onClick={() => window.dispatchEvent(new Event('cerne:abrir-lista'))}
                aria-label={`Quero testar — plano ${plan.name}`}
                className="mt-auto w-full inline-flex items-center justify-center min-h-12 px-8 py-3.5 bg-radar-green text-forest font-semibold rounded-lg text-sm hover:bg-radar-green/90 btn-glow-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
              >
                Quero testar
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 space-y-2 text-sm text-offwhite/65 leading-relaxed">
          <p>Cliente ativo é aquele que você acompanha no radar.</p>
          <p>Mais de 300 clientes? Preço sob consulta.</p>
          <p>Planos para equipes: em breve.</p>
        </div>
      </div>
    </section>
  )
}
