export function OriginSection() {
  return (
    <section className="bg-offwhite py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl sm:text-5xl text-ink leading-tight mb-8">
            Minha observação
          </h2>
          <div className="space-y-5 text-lg text-ink/75 leading-relaxed">
            <p>
              Minha mãe é planejadora financeira autônoma e atende mais de 50
              clientes. Acompanhei a rotina dela de perto. Depois de cada
              reunião, ela passava a transcrição, manualmente, por uma
              ferramenta de IA paga que gerava um resumo, e colava esse resumo
              no documento do cliente. Os resumos saíam longos demais para ler
              entre uma reunião e outra, e faltava tempo para escrever
              follow-ups mais cuidadosos.
            </p>
            <p>
              Ela atendia até por volta das 23h. Nesse horário, cansada e
              ainda com o relatório da reunião para escrever à mão, a ficha do
              cliente era o que ficava para depois, e com frequência faltavam
              fichas. Vê-la fazendo à noite um trabalho manual que eu tinha
              certeza de que a IA podia assumir me fez montar um assistente
              para ela. Ela me disse que ele &ldquo;mudou a vida dela&rdquo;, e o trabalho
              ficou mais fluido.
            </p>
            <p>
              O Cerne nasce dessa observação: o que o cliente precisa não pode
              depender do cansaço do fim do dia.
            </p>
          </div>

          {/* TODO: substituir por depoimento real antes do lançamento */}
          {/* <blockquote className="border-l-4 border-radar-green pl-6 text-ink/70 italic text-lg leading-relaxed">
            "Depoimento real vai aqui."
            <footer className="mt-3 text-sm font-medium not-italic text-ink/50">
              — Nome, Cargo
            </footer>
          </blockquote> */}
        </div>
      </div>
    </section>
  )
}
