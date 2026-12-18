import { Accordion } from '@/components/ui/Accordion'

const faqs = [
  {
    question: 'O Cerne substitui o planejador?',
    answer:   'Não. Ele organiza e sinaliza; a análise e a recomendação são suas.',
  },
  {
    question: 'Ele envia mensagens sozinho?',
    answer:   'Não. Tudo passa pela sua aprovação.',
  },
  {
    question: 'Como o Cerne sabe do que cada cliente precisa?',
    answer:   'A partir das transcrições que você envia. Ele propõe e você confirma.',
  },
  {
    question: 'E os dados dos meus clientes?',
    answer:   'Tratados como sensíveis. Os detalhes de segurança serão publicados antes do lançamento.',
  },
  {
    question: 'Funciona para escritórios?',
    answer:   'Hoje é pensado para o planejador. Uma versão para equipes está nos planos.',
  },
  {
    question: 'Quando lança e quanto custa?',
    answer:   'Ainda estamos definindo. Preencha o formulário de interesse para ser avisado.',
  },
]

export function FaqSection() {
  return (
    <section id="perguntas" className="bg-offwhite py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-4xl sm:text-5xl text-ink leading-tight mb-10">
            Perguntas frequentes
          </h2>
          <Accordion items={faqs} />
        </div>
      </div>
    </section>
  )
}
