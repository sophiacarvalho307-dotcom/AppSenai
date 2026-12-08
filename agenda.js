// ============================================================================
// MÓDULO AGENDA / CALENDÁRIO (Geral + Filtro de Contexto por Serviço)
// ============================================================================
let agendaEstado = {
  ano: 2026,
  mes: 10, // 0-indexed: 10 = Novembro (conforme protótipo)
  diaSelecionado: 19,
  telaOrigem: 'perfil',
  servicoBloqueado: null, // null = visão geral; 'biblioteca' | 'cantina' | 'atividades' = filtro fixo
  filtroServicoAtivo: 'todos',
  termoBusca: ''
};

// Grade horária padrão de aula para compor a linha do tempo diária
const GRADE_AULAS_PADRAO = [
  { horario: '08:00', titulo: 'Aula', descricao: 'Início das atividades e trabalhos diários', servico: 'aulas', destaque: true },
  { horario: '10:00', titulo: 'Intervalo', descricao: 'Lanche da manhã', servico: 'cantina', destaque: true },
  { horario: '11:40', titulo: 'Aula', descricao: 'Continuação das atividades em laboratório', servico: 'aulas', destaque: false },
  { horario: '12:00', titulo: 'Almoço', descricao: '12:00 - 13:00 Intervalo de almoço', servico: 'cantina', destaque: false },
  { horario: '13:00', titulo: 'Aula', descricao: 'Continuação das atividades e projetos', servico: 'aulas', destaque: false },
  { horario: '14:30', titulo: 'Intervalo 2', descricao: '14:30 - 15:00 Lanche da tarde', servico: 'cantina', destaque: false },
  { horario: '15:00', titulo: 'Aula', descricao: 'Finalização de exercícios e entregas', servico: 'atividades', destaque: false },
  { horario: '16:00', titulo: 'Aula', descricao: 'Revisão e validação de entregas', servico: 'atividades', destaque: false },
  { horario: '17:00', titulo: 'Aula', descricao: 'Encerramento e horário de saída', servico: 'aulas', destaque: false }
];

// Converte datas em 'DD/MM/YYYY' ou 'YYYY-MM-DD' para chave 'YYYY-MM-DD'
function normalizarChaveData(dataStr) {
  if (!dataStr) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(dataStr)) return dataStr;
  const partes = dataStr.split('/');
  if (partes.length === 3) {
    const [dia, mes, ano] = partes;
    return `${ano}-${mes.padStart(2, '0')}-${dia.padStart(2, '0')}`;
  }
  return dataStr;
}

function formatarChaveData(ano, mesIndex, dia) {
  return `${ano}-${String(mesIndex + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}

function obterNomeMesAno(ano, mesIndex) {
  const data = new Date(ano, mesIndex, 1);
  const rotulo = data.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  return rotulo.charAt(0).toUpperCase() + rotulo.slice(1);
}

// Abre a Agenda a partir do Perfil, Menu ou de algum serviço específico
function abrirTelaAgenda(opcoes = {}) {
  agendaEstado.telaOrigem = opcoes.origem || 'perfil';
  agendaEstado.servicoBloqueado = opcoes.servico || null;
  agendaEstado.filtroServicoAtivo = opcoes.servico || 'todos';

  if (opcoes.dataInicial) {
    const chave = normalizarChaveData(opcoes.dataInicial);
    const [ano, mes, dia] = chave.split('-').map(Number);
    if (ano && mes && dia) {
      agendaEstado.ano = ano;
      agendaEstado.mes = mes - 1;
      agendaEstado.diaSelecionado = dia;
    }
  }

  renderizarAgenda();
  trocarTela('agenda');
}

// Mantém compatibilidade com chamadas existentes no projeto
function abrirCalendarioServico(servico, _tituloModal) {
  abrirTelaAgenda({
    origem: servico || 'perfil',
    servico: servico || null
  });
}

function obterEventosFiltrados() {
  const termo = (agendaEstado.termoBusca || '').trim().toLowerCase();
  const servicoFiltro = agendaEstado.servicoBloqueado || agendaEstado.filtroServicoAtivo;
  const eventosSalvos = (appData && appData.eventosServicos) ? appData.eventosServicos : [];

  return eventosSalvos.filter(ev => {
    const bateServico = servicoFiltro === 'todos' || ev.servico === servicoFiltro;
    const bateBusca = !termo ||
      (ev.titulo || '').toLowerCase().includes(termo) ||
      (ev.horario || '').toLowerCase().includes(termo) ||
      (ev.servico || '').toLowerCase().includes(termo);
    return bateServico && bateBusca;
  });
}

function obterLinhaDoTempoDoDia() {
  const chaveDia = formatarChaveData(agendaEstado.ano, agendaEstado.mes, agendaEstado.diaSelecionado);
  const termo = (agendaEstado.termoBusca || '').trim().toLowerCase();
  const servicoFiltro = agendaEstado.servicoBloqueado || agendaEstado.filtroServicoAtivo;

  const eventosDoDia = obterEventosFiltrados()
    .filter(ev => normalizarChaveData(ev.data) === chaveDia)
    .map(ev => ({
      horario: (ev.horario || 'Evento').split('-')[0].trim().slice(0, 5),
      titulo: ev.titulo,
      descricao: ev.horario ? `${ev.horario} • ${ev.servico || 'Agenda'}` : (ev.servico || 'Evento agendado'),
      servico: ev.servico || 'geral',
      destaque: true,
      personalizado: true
    }));

  const aulasFiltradas = GRADE_AULAS_PADRAO
    .filter(aula => {
      const bateServico = servicoFiltro === 'todos' || servicoFiltro === 'aulas' || aula.servico === servicoFiltro;
      const bateBusca = !termo ||
        aula.titulo.toLowerCase().includes(termo) ||
        aula.descricao.toLowerCase().includes(termo) ||
        aula.horario.includes(termo);
      return bateServico && bateBusca;
    })
    .map(aula => ({ ...aula, personalizado: false }));

  // Quando há filtro específico de serviço (ex.: biblioteca ou cantina), prioriza eventos vinculados
  const combinados = (servicoFiltro === 'biblioteca' || servicoFiltro === 'atividades')
    ? [...eventosDoDia, ...aulasFiltradas.filter(a => a.servico === servicoFiltro)]
    : [...eventosDoDia, ...aulasFiltradas];

  return combinados.sort((a, b) => a.horario.localeCompare(b.horario));
}

function renderizarAgenda() {
  const container = document.getElementById('conteudoAgenda');
  if (!container) return;

  const { ano, mes, diaSelecionado, servicoBloqueado, filtroServicoAtivo, termoBusca } = agendaEstado;
  const hojeObj = new Date();
  const chaveHoje = formatarChaveData(hojeObj.getFullYear(), hojeObj.getMonth(), hojeObj.getDate());
  const chaveSelecionada = formatarChaveData(ano, mes, diaSelecionado);

  const eventosFiltrados = obterEventosFiltrados();
  const diasComEvento = new Set(eventosFiltrados.map(ev => normalizarChaveData(ev.data)));

  const primeiroDiaSemana = new Date(ano, mes, 1).getDay();
  const totalDiasMes = new Date(ano, mes + 1, 0).getDate();
  const totalDiasMesAnterior = new Date(ano, mes, 0).getDate();

  // Monta grade de 35 ou 42 células para preencher semanas completas
  const totalCelulas = (primeiroDiaSemana + totalDiasMes) > 35 ? 42 : 35;
  const celulas = [];

  for (let i = 0; i < totalCelulas; i++) {
    const numeroDia = i - primeiroDiaSemana + 1;
    if (numeroDia < 1) {
      celulas.push({
        dia: totalDiasMesAnterior + numeroDia,
        mesAtual: false,
        chave: ''
      });
    } else if (numeroDia > totalDiasMes) {
      celulas.push({
        dia: numeroDia - totalDiasMes,
        mesAtual: false,
        chave: ''
      });
    } else {
      celulas.push({
        dia: numeroDia,
        mesAtual: true,
        chave: formatarChaveData(ano, mes, numeroDia)
      });
    }
  }

  const rotulosServico = {
    biblioteca: 'Agenda • Biblioteca',
    cantina: 'Agenda • Cantina',
    atividades: 'Agenda • Atividades'
  };

  const tituloTopo = servicoBloqueado ? (rotulosServico[servicoBloqueado] || 'Agenda') : 'Agenda';
  const bannerImg = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=900&q=80';
  const eventoAtualBanner = appData?.usuarioLogado?.unidade
    ? `Evento atual:<br>Aula Sala - 67`
    : 'Evento atual:<br>Aula Sala - 67';

  const pílulasFiltro = [
    { id: 'todos', nome: 'Todos' },
    { id: 'aulas', nome: 'Aulas' },
    { id: 'biblioteca', nome: 'Biblioteca' },
    { id: 'cantina', nome: 'Cantina' },
    { id: 'atividades', nome: 'Atividades' }
  ];

  const linhaTempo = obterLinhaDoTempoDoDia();

  container.innerHTML = `
    <!-- TOPO COM SALA DE AULA E DEGRADÊ -->
    <div class="agenda-hero" style="background-image: url('${bannerImg}');">
      <div class="agenda-hero-overlay">
        <div class="agenda-top-bar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="icon-btn" title="Voltar" onclick="voltarDaAgenda()">
              <i data-lucide="arrow-left" style="width:22px; height:22px;"></i>
            </button>
            <h2 style="font-size:20px; font-weight:700;">${tituloTopo}</h2>
          </div>

          <button class="icon-btn" title="Ir para Hoje" onclick="irParaHojeAgenda()">
            <i data-lucide="calendar" style="width:21px; height:21px;"></i>
          </button>
        </div>

        <div class="agenda-hero-current">
          <h1>${eventoAtualBanner}</h1>
        </div>
      </div>
    </div>

    <!-- BARRA DE PESQUISA -->
    <div style="padding: 6px 16px 12px 16px;">
      <div class="search-pill">
        <input
          type="text"
          id="searchAgendaInput"
          placeholder="Procurar Eventos"
          value="${termoBusca}"
          oninput="atualizarBuscaAgenda(this.value)"
        >
        <i data-lucide="search"></i>
      </div>
    </div>

    <!-- FILTROS POR SERVIÇO (APENAS QUANDO NÃO ESTÁ TRAVADO EM UM SERVIÇO) -->
    ${!servicoBloqueado ? `
      <div class="agenda-chips-row">
        ${pílulasFiltro.map(p => `
          <button
            class="agenda-chip ${filtroServicoAtivo === p.id ? 'active' : ''}"
            onclick="selecionarFiltroServicoAgenda('${p.id}')"
          >
            ${p.nome}
          </button>
        `).join('')}
      </div>
    ` : ''}

    <!-- GRADE MENSAL INTERATIVA -->
    <div class="agenda-calendar-box">
      <div class="agenda-month-header">
        <h3>${obterNomeMesAno(ano, mes)}</h3>
        <div class="agenda-month-controls">
          <button class="agenda-today-btn" onclick="irParaHojeAgenda()">Hoje</button>
          <button class="agenda-nav-btn" title="Mês anterior" onclick="navegarMesAgenda(-1)">
            <i data-lucide="chevron-left" style="width:16px; height:16px;"></i>
          </button>
          <button class="agenda-nav-btn" title="Próximo mês" onclick="navegarMesAgenda(1)">
            <i data-lucide="chevron-right" style="width:16px; height:16px;"></i>
          </button>
        </div>
      </div>

      <div class="agenda-weekdays">
        <span>Dom</span>
        <span>Seg</span>
        <span>Ter</span>
        <span>Qua</span>
        <span>Qui</span>
        <span>Sex</span>
        <span>Sáb</span>
      </div>

      <div class="agenda-days-grid">
        ${celulas.map(c => {
          if (!c.mesAtual) {
            return `<div class="agenda-day-cell outside"><span>${c.dia}</span></div>`;
          }
          const ehHoje = c.chave === chaveHoje;
          const ehSelecionado = c.chave === chaveSelecionada;
          const temEvento = diasComEvento.has(c.chave);

          return `
            <button
              type="button"
              class="agenda-day-cell ${ehHoje ? 'is-today' : ''} ${ehSelecionado ? 'is-selected' : ''}"
              onclick="selecionarDiaAgenda(${c.dia})"
            >
              <span>${c.dia}</span>
              <span class="agenda-event-dot ${temEvento ? 'visible' : ''}"></span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="agenda-legend-bar">
        <div class="agenda-legend-left">
          <span><i class="legend-dot-red"></i> Com eventos</span>
          <span><i class="legend-ring-today"></i> Hoje</span>
        </div>
        <span class="agenda-selected-label">${diaSelecionado} selecionado</span>
      </div>
    </div>

    <!-- LINHA DO TEMPO DE EVENTOS -->
    <div class="agenda-timeline-section">
      <h3 class="agenda-timeline-title">Eventos</h3>

      ${linhaTempo.length === 0 ? `
        <p style="font-size:12.5px; color:var(--text-muted); padding:12px 0;">
          Nenhum evento encontrado para este dia/filtro.
        </p>
      ` : `
        <div class="agenda-timeline-list">
          ${linhaTempo.map(item => `
            <div class="agenda-timeline-row">
              <span class="agenda-time-col">${item.horario}</span>
              <div class="agenda-event-card ${item.destaque ? 'highlighted' : ''}">
                <strong>${item.titulo}</strong>
                <p>${item.descricao}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>
  `;

  lucide.createIcons();
}

function voltarDaAgenda() {
  const destino = agendaEstado.telaOrigem || 'perfil';
  agendaEstado.servicoBloqueado = null;
  trocarTela(destino);
}

function selecionarDiaAgenda(dia) {
  agendaEstado.diaSelecionado = dia;
  renderizarAgenda();
}

function navegarMesAgenda(delta) {
  const novaData = new Date(agendaEstado.ano, agendaEstado.mes + delta, 1);
  agendaEstado.ano = novaData.getFullYear();
  agendaEstado.mes = novaData.getMonth();
  const maxDias = new Date(agendaEstado.ano, agendaEstado.mes + 1, 0).getDate();
  if (agendaEstado.diaSelecionado > maxDias) {
    agendaEstado.diaSelecionado = maxDias;
  }
  renderizarAgenda();
}

function irParaHojeAgenda() {
  const hoje = new Date();
  agendaEstado.ano = hoje.getFullYear();
  agendaEstado.mes = hoje.getMonth();
  agendaEstado.diaSelecionado = hoje.getDate();
  renderizarAgenda();
}

function selecionarFiltroServicoAgenda(servico) {
  if (agendaEstado.servicoBloqueado) return;
  agendaEstado.filtroServicoAtivo = servico;
  renderizarAgenda();
}

function atualizarBuscaAgenda(valor) {
  agendaEstado.termoBusca = valor;
  renderizarAgenda();
  const input = document.getElementById('searchAgendaInput');
  if (input) {
    input.focus();
    input.setSelectionRange(valor.length, valor.length);
  }
}