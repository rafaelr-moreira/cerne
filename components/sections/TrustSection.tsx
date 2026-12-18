const principles = [
  {
    title: 'Nada é enviado sem a sua aprovação',
    body:  'Cada mensagem e follow-up passam por você antes de chegar ao cliente.',
  },
  {
    title: 'Cada alerta vem com o porquê',
    body:  'O Cerne nunca aponta apenas um nome. Ele explica o motivo da posição no radar.',
  },
  {
    title: 'O Cerne não aconselha seus clientes',
    body:  'Quem recomenda é você. O Cerne organiza e sinaliza; a análise é sua.',
  },
  {
    title: 'Dados de clientes tratados como sensíveis',
    body:  'Detalhes de segurança serão publicados antes do lançamento.',
  },
]

export function TrustSection() {
  return (
    <section className="bg-forest text-offwhite py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-14">
          <h2 className="font-heading text-4xl sm:text-5xl leading-tight mb-4">
            A IA propõe. Você decide.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {principles.map((p) => (
            <div
              key={p.title}
              className="bg-green-mid/20 border border-offwhite/10 rounded-2xl p-7"
            >
              <h3 className="font-heading text-xl text-offwhite mb-2 leading-snug">
                {p.title}
              </h3>
              <p className="text-offwhite/65 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
