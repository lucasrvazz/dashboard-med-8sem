// ══════════════════════════════════════════════════════════
//  NOVIDADES DO SITE — histórico de atualizações, mais recente primeiro.
//  Pra registrar uma nova atualização, adicione um objeto no topo do array
//  CHANGELOG_GROUPS com a mesma estrutura dos existentes.
// ══════════════════════════════════════════════════════════

const CHANGELOG_GROUPS = [
  {
    date: 'Mais recente',
    items: [
      { emoji: '🤝', title: 'Prova 3 de SFC 5 ligada ao Banco de Questões', desc: 'Os 6 temas da Prova 3 (Disúria, Ansiedade e Reforma Psiquiátrica, Depressão e ideação suicida, Diarreia, Álcool e Dor torácica) ganharam o botão "📝 Questões", que abre direto no tema certo.' },
      { emoji: '📝', title: 'Anestesio e Otorrino ligados ao Banco de Questões', desc: 'Os 6 temas de Anestesiologia e os 6 de Otorrinolaringologia (Cirurgia 2) ganharam o botão "📝 Questões", que abre direto no tema certo.' },
      { emoji: '💉', title: 'Conteúdo das provas de Anestesio e Otorrino atualizado', desc: 'Cirurgia 2, provas de 07/12. Anestesiologia: Avaliação e preparo pré-anestésico, Via aérea e ventilação, Anestesia regional, Dor, Anestesia geral inalatória e Anestesia geral venosa. Otorrino: Otites, Rinossinusites, Anel linfático de Waldeyer, Voz e disfonia, Tumores de boca e laringe e Glândulas salivares.' },
      { emoji: '📝', title: 'Mais conteúdo ligado ao Banco de Questões', desc: 'Os 10 temas da Prova Parcial de Adolescente (Ped 2) e os 21 temas de UE-PED (1ª e 2ª Avaliação) ganharam o botão "📝 Questões", que abre direto no tema certo do banco. A aba Conteúdo de UE-PED também ganhou o link para o banco.' },
      { emoji: '🔢', title: 'Conteúdo de UE-PED na ordem certa', desc: 'Para quem já usava o site, os temas da 1ª e da 2ª Avaliação de UE-PED apareciam fora de ordem (os novos iam para o fim da lista). Agora seguem a ordem do cronograma: MINI PALS → Cetoacidose na 1ª, e na 2ª os mesmos 11 seguidos de Meningite → Cefaleia. O progresso marcado continua.' },
      { emoji: '🧑', title: 'Conteúdo da Prova Parcial de Adolescente (Ped 2) completo', desc: 'A Prova Parcial do Módulo Adolescente (08/10) agora tem os 10 temas cobrados: Puericultura do adolescente e principais problemas, Sexualidade, Exame neurológico do lactente e da criança maior, Discussão de casos (crescimento e puberdade), Sistema locomotor e artralgia, Doenças genéticas, mais os temas da Discussão de Casos Clínicos comuns aos dois módulos: Doença celíaca, Radiologia na Pediatria, Adolescente ("Passando a bola") e Infecção do trato urinário.' },
      { emoji: '🚑', title: 'UE-PED pelo cronograma final', desc: 'Conteúdo reorganizado: a 1ª Avaliação ficou com os 11 temas dados até 20/10 (MINI PALS, Bronquiolite, Distúrbios respiratórios, Convulsões, Asma, PCR, Oxigenoterapia, Ventilação, TCE, Doenças exantemáticas e Cetoacidose) e a 2ª Avaliação (01/12) repete todos eles e soma os 10 temas seguintes (Meningite/Encefalite, Hidratação, Intoxicações, FSSL, ITU, Distúrbio ácido-básico, Criança gravemente enferma, Choque séptico, Queimados e Cefaleia). Saíram Urgências dermatológicas e Emergências hematológicas, que não tiveram aula. A agenda também seguiu o cronograma final: SEMUNI em 22 e 23/09, Doenças exantemáticas em 13/10, Intoxicações em 28/10, FSSL em 03/11, ITU em 04/11, Criança gravemente enferma em 11/11, Choque séptico em 17/11 e Simulado geral em 25/11. Faltas já marcadas continuam no dia certo.' },
      { emoji: '👁️', title: 'Oftalmologia ligada ao Banco de Questões', desc: 'O conteúdo de Oftalmologia (Cirurgia 2) agora tem 6 tópicos, iguais aos temas do banco: Exame oftalmológico, refração e ametropias · Olho vermelho, trauma ocular e queimaduras · Catarata · Glaucoma · Estrabismo, ambliopia, pálpebra e órbita · Retinopatia diabética e hipertensiva. Cada um tem o botão "📝 Questões". O que você já tinha marcado nos tópicos antigos passou para os novos.' },
      { emoji: '🧹', title: 'Ortopedia sem tópicos que não tiveram aula', desc: 'Saíram "Introdução à ortopedia e traumatologia" e "Tumores ósseos" do conteúdo de Ortopedia (Cirurgia 2).' },
      { emoji: '📝', title: 'Conteúdo ligado ao Banco de Questões', desc: 'Novo botão "📝 Banco de Questões" no topo do site. Na aba Conteúdo de Ped 2, SFC 5, Cirurgia 2 (Ortopedia) e UE-Cir, os tópicos que têm questões no banco ganharam um botão "📝 Questões" que abre direto no tema certo.' },
      { emoji: '🔧', title: 'Títulos do conteúdo de Cirurgia 2 corrigidos', desc: 'Quem já usava o site continuava vendo os títulos antigos (ex.: "Prova Ortopedia/Oftalmologia" numa seção que já só tinha Ortopedia). Agora aparecem as 4 seções com o nome certo: Ortopedia, Anestesiologia, Oftalmologia e Otorrinolaringologia — sem perder o progresso marcado.' },
      { emoji: '🧹', title: 'Atividade de extensão saiu do conteúdo de UE-PED', desc: 'A seção "Atividade de Extensão (vídeos)" foi retirada do checklist de conteúdo de UE-PED — ficam só os temas das duas avaliações.' },
      { emoji: '🧪', title: 'Faltas de UE-PED contam só o lab da sua turma', desc: 'Na sub-aba Faltas de UE-PED, escolha sua turma do Laboratório de Simulação (A a E): só as sessões de lab da sua turma entram na carga horária e no limite de 25% — os labs das outras turmas não contam mais.' },
      { emoji: '🧹', title: 'Conteúdo de SFC 5 enxugado', desc: 'Saíram as seções "Queixas clínicas prevalentes na APS" e "Urgência e emergência na APS" — o conteúdo de SFC 5 agora fica só com os temas de cada prova.' },
      { emoji: '🤝', title: 'Conteúdo das provas 2 e 3 de SFC 5 corrigido', desc: 'Prova 2 (25/11): Tontura, Dor lombar, Tosse, Dispneia, Mordeduras, Violência na APS e Cefaleia. Prova 3 (09/12): Disúria, Ansiedade e Reforma Psiquiátrica, Depressão e ideação suicida, Diarreia, Álcool/dependência/abstinência e Dor torácica — cada tema agora é um item separado no checklist.' },
      { emoji: '🧪', title: 'Aula de Intoxicações de UE-PED antecipada', desc: 'A aula de Intoxicações saiu de 04/11 e passou para quinta, 29/10, às 10h, na agenda de UE-PED e no calendário.' },
      { emoji: '↩️', title: 'Cronograma de SFC 5 voltou ao original', desc: 'O recesso do Dia do Servidor Público (28/10) foi mantido pelo professor, então o ajuste de adiantar uma semana foi desfeito: Avaliação Teórica 2 + OSCE 2 em 25/11 e Avaliação Teórica 3 + OSCE 3 em 09/12.' },
      { emoji: '🤝', title: 'Cronograma de SFC 5 adiantado uma semana', desc: 'Como não haverá recesso em 28/10, as aulas de SFC 5 a partir daí subiram uma semana: Simulação B/C em 28/10, Ansiedade em 04/11, Simulação H/I em 11/11, Avaliação Teórica 2 + OSCE 2 em 18/11, Simulação J em 25/11 e Avaliação Teórica 3 + OSCE 3 em 02/12 (lista de alunos do OSCE acompanhou as novas datas).' },
      { emoji: '✅', title: 'Conteúdo de Cirurgia 2 separado por especialidade', desc: 'A seção de conteúdo que misturava Ortopedia e Oftalmologia agora virou duas: Ortopedia, Anestesiologia, Oftalmologia e Otorrinolaringologia, cada uma com sua lista própria. Quem já tinha marcado tópicos como estudados não perde o progresso.' },
      { emoji: '🐛', title: 'Corrigido erro "Invalid start time" na sincronização', desc: 'A cada edição de cronograma, o "endereço" interno de um evento já sincronizado podia mudar e ficar misturando formato de dia-inteiro com formato de horário no Google, que rejeitava a atualização. Se você já sincronizou antes, é uma boa apagar a agenda "🎓 Medicina 8º Sem — 117" da sua Google Agenda e sincronizar de novo, pra não ficar com eventos antigos duplicados.' },
      { emoji: '🔪', title: 'Rodízio de Cirurgia 2 reatualizado', desc: 'Novo cronograma oficial das práticas: bloco de Ortopedia/Oftalmo mudou de janela (agora inclui 14/09, só de manhã, por causa do Seminário Integrador à tarde) e os rodízios de 30/11 e 07/12 saíram (viraram semana de provas). Também foi adicionada a Apresentação do rodízio (10/08).' },
      { emoji: '🧠', title: 'Cronograma de UE-PED corrigido', desc: 'A aula de 09/09 mudou de "PCR" para "TCE (Traumatismo Cranioencefálico)", conforme o que realmente aconteceu em sala.' },
      { emoji: '🧪', title: 'Lista de alunos por dia de OSCE (SFC 5)', desc: 'Nova referência na aba de Cronograma de SFC 5 mostrando quem faz o OSCE em cada uma das 3 datas (09/09, 25/11, 09/12).' },
      { emoji: '🚨', title: 'Ementa completa de UE-Cirurgia', desc: 'Cronograma com as 18 aulas do semestre, professores, local (BSA S 34/10) e a fórmula real de nota (Avaliação I 45% + Avaliação II 45% + Atividade Integradora 10%), a partir do plano de ensino oficial (FMD0021).' },
      { emoji: '📍', title: 'Local das aulas na agenda', desc: 'Cada aula agora mostra também onde ela acontece (sala/prédio) — na agenda de cada disciplina, no calendário e nos cards do Dashboard, com base na grade horária oficial da turma.' },
      { emoji: '🔪', title: 'Notas de Cirurgia 2 com pesos oficiais', desc: 'Antes era uma estimativa provisória (33,3% pra cada prova). Agora usa a fórmula real da ementa: TP 70% (dividida por sub-módulo), Avaliação Prática 20% e Seminário Integrador 10% — mais o conteúdo de prova completo e a correção de 3 professores de ORL (eram creditados ao Prof. André, na verdade são da Profª Alessandra).' },
      { emoji: '📚', title: 'Cronograma de UE-PED atualizado', desc: 'Laboratórios de Simulação (set/out) agora com as 5 turmas (A a E) em horários específicos, conforme o cronograma oficial mais recente — e corrigida a troca entre as aulas de Asma e Convulsões (25 e 26/08).' },
      { emoji: '👤', title: 'Nome do professor em cada aula', desc: 'A agenda de cada disciplina (e os cards do Dashboard) agora mostram quem dá a aula, direto da ementa oficial.' },
      { emoji: '🔧', title: 'Conteúdo de cada disciplina sempre atualizado', desc: 'Correção: se você já tinha usado o site, novos tópicos de conteúdo agora aparecem automaticamente, sem perder o progresso que você já tinha marcado.' },
      { emoji: '🔧', title: 'Ordem e título do Conteúdo ficam salvos', desc: 'Correção: se você arrasta os tópicos pra reorganizar ou renomeia o título de uma seção, agora isso é lembrado da próxima vez que você entrar.' },
      { emoji: '🆕', title: 'Aba de Novidades', desc: 'Essa aba aqui — pra você acompanhar tudo que muda no site sem precisar perguntar.' },
      { emoji: '🎨', title: '"Acontecendo agora" mais visual', desc: 'Cards do Dashboard com cores da disciplina, faixa de destaque e badges maiores.' },
      { emoji: '🎤', title: 'Grupos de Psicomed 8', desc: 'Escolha seu grupo na aba de Psicomed e veja o dia da sua apresentação destacado automaticamente na agenda.' },
      { emoji: '📋', title: 'Controle de Faltas', desc: 'Nova sub-aba em cada disciplina: acompanha horas totais, limite de 25% (regra da UnB) e quanto ainda resta, marcando aula por aula.' },
      { emoji: '🗂️', title: 'Sub-abas dentro de cada disciplina', desc: 'Notas, Cronograma, Faltas e Conteúdo agora ficam separados, sem precisar rolar uma página gigante.' },
      { emoji: '🔴', title: '"Acontecendo agora" e "Logo em seguida"', desc: 'Topo do Dashboard mostra o que está rolando neste minuto e o que vem a seguir, atualizando sozinho.' },
      { emoji: '📝', title: 'Aba dedicada de Provas', desc: 'Lista e calendário só com avaliações, com sincronização própria (agenda separada no Google) e atualização automática se uma data de prova mudar.' }
    ]
  },
  {
    date: '14/08/2026',
    items: [
      { emoji: '🗓️', title: 'Sincronização com Google Agenda', desc: 'Cria uma agenda própria na sua conta com todos os eventos do semestre, já com a duração real de cada aula/prova/estágio.' },
      { emoji: '⚖️', title: 'Ementa completa de Medicina Legal', desc: 'Cronograma, conteúdo e avaliação final cadastrados a partir do plano de ensino oficial.' },
      { emoji: '🔪', title: 'Rodízios completos de Cirurgia 2', desc: 'Oftalmo (por subgrupo, revezando segunda/terça), Otorrino, Anestesia e Ortopedia — tudo por grupo (A/B/C/D).' },
      { emoji: '🕐', title: 'Horários reais no calendário', desc: 'Cada evento passou a ter a duração de verdade (1h, 2h, 4h...) em vez de sempre aparecer como 1 hora.' },
      { emoji: '🔒', title: 'Política de Privacidade', desc: 'Página pública explicando quais dados o site guarda e como.' }
    ]
  },
  {
    date: '13/08/2026',
    items: [
      { emoji: '🚀', title: 'Lançamento do Dashboard MED 117', desc: 'As 5 disciplinas oficiais do 8º semestre cadastradas (UE-PED, SFC 5, Psicomed 8, Ped 2, Cirurgia 2), com conteúdo de prova, cronograma e cálculo de notas.' },
      { emoji: '🧮', title: 'Cálculo automático de notas', desc: 'Nota acumulada, mínima e máxima possível, e status de aprovação em cada disciplina — incluindo o Seminário Integrador.' },
      { emoji: '🔑', title: 'Login com Google + salvamento na nuvem', desc: 'Seus dados de notas e progresso ficam salvos na sua conta, sincronizados entre dispositivos.' }
    ]
  }
];

function renderChangelogTab() {
  const groups = CHANGELOG_GROUPS.map(group => {
    const items = group.items.map(it => `
      <div class="cl-item">
        <div class="cl-dot">${it.emoji}</div>
        <div class="cl-body">
          <div class="cl-title">${it.title}</div>
          <div class="cl-desc">${it.desc}</div>
        </div>
      </div>
    `).join('');
    return `
      <div class="cl-group">
        <div class="cl-date">${group.date}</div>
        <div class="cl-items">${items}</div>
      </div>
    `;
  }).join('');

  return `
    <div class="dash-title" style="margin-bottom:14px">🆕 Novidades do Site</div>
    <div class="info-box">Tudo que foi adicionado ou melhorado no Dashboard, mais recente primeiro. Tem sugestão? Manda mensagem pra quem cuida do site.</div>
    <div class="cl-timeline">${groups}</div>
  `;
}
