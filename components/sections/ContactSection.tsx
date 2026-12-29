'use client'

export function ContactSection() {
  function scrollToTop() {
    // Segue o scroll-behavior do CSS (suave, exceto com movimento reduzido)
    window.scrollTo({ top: 0 })
  }

  return (
    <section id="contato" className="bg-sand py-16 sm:py-20 lg:py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-5xl text-ink leading-tight mb-4">
            Contato
          </h2>
          <p className="text-ink/75 text-base leading-relaxed mb-3">
            Tem uma dúvida ou quer conversar sobre o Cerne?
          </p>
          <p className="text-ink/75 text-base leading-relaxed mb-2">
            Os canais de contato abrem em breve. Por enquanto, o caminho é a lista de interesse.
          </p>
          <a
            href="#lista-de-espera"
            onClick={() => window.dispatchEvent(new Event('cerne:abrir-lista'))}
            className="inline-flex items-center min-h-12 px-4 mb-6 underline underline-offset-4 decoration-green-mid/50 hover:decoration-green-mid text-green-mid font-medium rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-mid"
          >
            Entrar na lista de interesse
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-12 px-8 py-3.5 bg-forest text-offwhite font-semibold rounded-lg text-sm hover:bg-green-mid transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2 focus-visible:ring-offset-sand"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
            </svg>
            Voltar ao topo
          </button>
        </div>
      </div>
    </section>
  )
}
