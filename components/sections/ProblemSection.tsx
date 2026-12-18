const cards = [
  {
    title: 'Resumos que não se leem',
    body:  'A ferramenta gerou três páginas. Antes da próxima reunião não há tempo para filtrar o que importa.',
  },
  {
    title: 'Fichas que ficam para depois',
    body:  'Quando o atendimento vai até a noite, o registro do cliente fica para amanhã. E amanhã chegam novas reuniões.',
  },
  {
    title: 'Follow-ups apressados',
    body:  'Com pouco tempo e energia baixa, o follow-up que sai é o mínimo. O cliente merecia saber o que você percebeu.',
  },
]

export function ProblemSection() {
  return (
    <section className="bg-offwhite py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <h2 className="font-heading text-4xl sm:text-5xl text-ink leading-tight mb-5">
            O trabalho do planejador não termina na reunião.
          </h2>
          <p className="text-lg text-ink/70 leading-relaxed">
            Resumo para escrever, ficha para atualizar, follow-up para mandar.
            Quando o dia é longo, uma dessas tarefas sempre fica para depois.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-sand rounded-2xl p-7 border border-sand/50"
            >
              <h3 className="font-heading text-xl text-ink mb-3">{card.title}</h3>
              <p className="text-ink/70 text-sm leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
