// ============================================================================
// MÓDULO CANTINA (Lista de Lanches, Filtros por Selo e Agendamento)
// ============================================================================
let filtroSeloCantina = 'Todos';

function renderizarCantina() {
  const cant = appData.cantina;
  const container = document.getElementById('conteudoCantina');
  if (!container) return;

  const termo = (document.getElementById('searchLanchesInput')?.value || '').toLowerCase();

  // Filtra por texto digitado E pelo selo nutricional selecionado
  const lanchesFiltrados = cant.lanches.filter(lanche => {
    const bateTexto = lanche.nome.toLowerCase().includes(termo) || lanche.descricao.toLowerCase().includes(termo);
    const bateSelo = filtroSeloCantina === 'Todos' || lanche.selos.includes(filtroSeloCantina);
    return bateTexto && bateSelo;
  });

  const bannerImg = cant.aberta
    ? 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
    : 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80';

  const mensagemTopo = cant.aberta
    ? 'A Cantina está<br>aberta agora!'
    : 'Ainda não é o<br>seu intervalo...';

  const filtrosDisponiveis = [
    { nome: 'Todos', icone: '' },
    { nome: 'Vegetariano', icone: 'leaf', cor: '#4caf50' },
    { nome: 'Vegano', icone: 'sprout', cor: '#4caf50' },
    { nome: 'Sem glúten', icone: 'wheat-off', cor: '#e0a83b' },
    { nome: 'Contém glúten', icone: 'wheat', cor: '#e0a83b' },
    { nome: 'Contém leite', icone: 'milk', cor: '#5c9ce6' }
  ];

  container.innerHTML = `
    <!-- TOPO COM IMAGEM E MENSAGEM DINÂMICA -->
    <div class="service-hero" style="background-image: url('${bannerImg}');">
      <div class="service-hero-overlay">
        <div class="service-top-bar">
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="icon-btn" title="Voltar para o Perfil" onclick="trocarTela('perfil')">
              <i data-lucide="chevron-left" style="width:24px; height:24px;"></i>
            </button>
            <h2 style="font-size:19px; font-weight:700;">Cantina</h2>
          </div>

          <button class="icon-btn" title="Calendário da Cantina" onclick="abrirCalendarioServico('cantina', 'Calendário • Cantina')">
            <i data-lucide="calendar" style="width:20px; height:20px;"></i>
          </button>
        </div>

        <div class="service-hero-message">
          <h1>${mensagemTopo}</h1>
        </div>
      </div>
    </div>

    <!-- BARRA DE PESQUISA + PÍLULAS DE FILTRO -->
    <div style="padding: 4px 16px 14px 16px;">
      <div class="search-pill" style="margin-bottom: 12px;">
        <input type="text" id="searchLanchesInput" placeholder="Procurar Lanches" value="${termo}" onkeyup="renderizarCantina()">
        <i data-lucide="search"></i>
      </div>

      <div class="selo-filters">
        ${filtrosDisponiveis.map(f => `
          <button class="selo-filter-btn ${filtroSeloCantina === f.nome ? 'active' : ''}" onclick="mudarFiltroCantina('${f.nome}')">
            ${f.icone ? `<i data-lucide="${f.icone}" style="width:12px; height:12px; color:${f.cor};"></i>` : ''}
            <span>${f.nome}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- TÍTULO DA LISTA -->
    <div class="service-list-header">
      <h2 class="section-title" style="margin:0;">Lanches</h2>
    </div>

    <!-- CARDS DOS LANCHES -->
    <div class="service-items-list">
      ${lanchesFiltrados.map(lanche => `
        <div class="item-card-horizontal" onclick="abrirDetalhesItem('cantina', ${lanche.id})">
          <img src="${lanche.imagem}" alt="${lanche.nome}" class="food-thumb">
          <div class="item-card-info">
            <div>
              <h3 class="item-card-title">${lanche.nome}</h3>
              <p class="item-card-desc">${lanche.descricao}</p>
              <div class="mini-selos-row">
                ${lanche.selos.map(s => renderizarMiniSelo(s)).join('')}
              </div>
            </div>
            <div class="item-card-footer">
              <div class="item-rating">
                ${gerarEstrelas(lanche.nota)}
                <span>${lanche.nota.toFixed(1).replace('.', ',')}</span>
              </div>
              <button class="btn-agendar ${lanche.agendado ? 'agendado' : ''}" onclick="event.stopPropagation(); agendarLanche(${lanche.id})">
                ${lanche.agendado ? 'Agendado ✓' : 'Agendar'}
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  lucide.createIcons();
}

function mudarFiltroCantina(selo) {
  filtroSeloCantina = selo;
  renderizarCantina();
}

function renderizarMiniSelo(nomeSelo) {
  const estilos = {
    'Sem glúten': { bg: '#6e5826', icone: 'wheat-off' },
    'Contém glúten': { bg: '#8a6b24', icone: 'wheat' },
    'Vegetariano': { bg: '#3e6b2c', icone: 'leaf' },
    'Vegano': { bg: '#2c6b42', icone: 'sprout' },
    'Contém leite': { bg: '#2b4b75', icone: 'milk' }
  };
  const st = estilos[nomeSelo] || { bg: '#444', icone: 'info' };
  return `<span class="mini-selo" style="background:${st.bg};"><i data-lucide="${st.icone}" style="width:10px; height:10px;"></i> ${nomeSelo}</span>`;
}

function agendarLanche(id) {
  const lanche = appData.cantina.lanches.find(l => l.id === id);
  if (!lanche) return;

  lanche.agendado = !lanche.agendado;

  if (lanche.agendado) {
    const hoje = new Date().toLocaleDateString('pt-BR');
    appData.eventosServicos.push({
      id: 'lanche-' + lanche.id,
      servico: 'cantina',
      titulo: `Retirada Cantina: ${lanche.nome} (${lanche.preco})`,
      data: hoje,
      horario: 'Intervalo • 15:00'
    });
  } else {
    appData.eventosServicos = appData.eventosServicos.filter(e => e.id !== 'lanche-' + lanche.id);
  }

  salvarDados();
  renderizarCantina();
}