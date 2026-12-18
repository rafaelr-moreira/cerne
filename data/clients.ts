export interface RadarClient {
  id: number
  name: string
  sector: string
  urgency: number
  reason: string
  action: string
}

export const clients: RadarClient[] = [
  { id: 1,  name: 'Marina S.',     sector: 'orcamento',     urgency: 0.22, reason: 'Dívida no cartão pela 3ª reunião seguida; sem resposta ao follow-up há 6 dias.',    action: 'Ligar hoje e levar um plano de quitação para a reunião.' },
  { id: 2,  name: 'Rogério T.',    sector: 'tributos',      urgency: 0.28, reason: 'Recebe aluguel e ainda não definiu como recolher o imposto mensal.',                action: 'Incluir revisão tributária na pauta e indicar um contador.' },
  { id: 3,  name: 'Helena e João', sector: 'reserva',       urgency: 0.45, reason: 'A reserva de emergência cobre 1 mês de despesas; a meta era 6.',                   action: 'Revisar o aporte mensal na próxima reunião.' },
  { id: 4,  name: 'Paulo A.',      sector: 'investimentos', urgency: 0.50, reason: 'Perfil conservador, mas citou aplicar em produto de alto risco por indicação de amigo.', action: 'Retomar o perfil de risco antes de qualquer aporte.' },
  { id: 5,  name: 'Camila R.',     sector: 'aposentadoria', urgency: 0.55, reason: 'Aos 42 anos, ainda sem acumulação para a aposentadoria.',                          action: 'Apresentar simulação com dois cenários.' },
  { id: 6,  name: 'Fernanda L.',   sector: 'protecao',      urgency: 0.60, reason: 'Provedora da família; seguro de vida não revisado desde o nascimento do filho.',    action: 'Revisar coberturas na próxima reunião.' },
  { id: 7,  name: 'Beatriz N.',    sector: 'tributos',      urgency: 0.75, reason: 'Documentos do imposto de renda organizados com antecedência.',                     action: 'Sem ação urgente; acompanhar.' },
  { id: 8,  name: 'Bruno M.',      sector: 'orcamento',     urgency: 0.78, reason: 'Tarefas do mês concluídas; despesas dentro do planejado.',                         action: 'Reforçar o progresso na próxima mensagem.' },
  { id: 9,  name: 'Ricardo e Ana', sector: 'investimentos', urgency: 0.80, reason: 'Carteira alinhada ao perfil; aportes em dia.',                                     action: 'Sem ação urgente; acompanhar.' },
  { id: 10, name: 'Lúcia P.',      sector: 'aposentadoria', urgency: 0.85, reason: 'Aportes em dia há 5 meses.',                                                       action: 'Celebrar a constância na próxima reunião.' },
  { id: 11, name: 'Sérgio V.',     sector: 'protecao',      urgency: 0.88, reason: 'Seguros revisados no último trimestre.',                                           action: 'Sem ação urgente; acompanhar.' },
  { id: 12, name: 'Tiago C.',      sector: 'reserva',       urgency: 0.90, reason: 'Reserva completa e bem aplicada.',                                                 action: 'Discutir próximos objetivos quando fizer sentido.' },
  { id: 13, name: 'Carlos D.',     sector: 'orcamento',     urgency: 0.85, reason: 'Despesas estáveis desde a última reunião.',                                        action: 'Sem ação urgente; acompanhar.' },
]

// Carlos D. is used in the simulation demo
export const SIMULATION_CLIENT_ID = 13
export const SIMULATION_POST = {
  urgency: 0.3,
  reason: 'Mencionou perda de renda e parcelas atrasadas na reunião de hoje.',
  action: 'Ligar ainda esta semana e revisar o orçamento.',
}
