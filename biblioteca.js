// ============================================================================
// MÓDULO BIBLIOTECA (Acervo, Chamada Física, Agendamento e Detalhes)
// ============================================================================
function renderizarBiblioteca() {
  const bib = appData.biblioteca;
  const container = document.getElementById('conteudoBiblioteca');
  if (!container) return;

  const termo = (document.getElementById('searchLivrosInput')?.value || '').toLowerCase();

  const livrosFiltrados = bib.livros.filter(livro =>
    livro.titulo.toLowerCase().includes(termo) ||
    livro.sinopse.toLowerCase().includes(termo)
  );

  const bannerImg = bib.aberta
    ? 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80'
    : 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80';

  const statusTexto = bib.aberta
    ? 'A Biblioteca está<br>aberta agora!'
    : 'A Biblioteca está<br>fechada no momento.';

  container.innerHTML = `
    <!-- TOPO COM ILUSTRAÇÃO E DEGRADÊ -->
    <div class="service-hero" style="background-image: url('${bannerImg}');">
      <div class="service-hero-overlay">
        <div class="service-top-bar">
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="icon-btn" title="Voltar para o Perfil" onclick="trocarTela('perfil')">
              <i data-lucide="chevron-left" style="width:24px; height:24px;"></i>
            </button>
            <h2 style="font-size:19px; font-weight:700;">Biblioteca</h2>
          </div>

          <button class="icon-btn" title="Calendário da Biblioteca" onclick="abrirCalendarioServico('biblioteca', 'Calendário • Biblioteca')">
            <i data-lucide="calendar" style="width:20px; height:20px;"></i>
          </button>
        </div>

        <div class="service-hero-message">
          <h1>${statusTexto}</h1>
        </div>
      </div>
    </div>

    <!-- BARRA DE PESQUISA -->
    <div style="padding: 4px 16px 16px 16px;">
      <div class="search-pill">
        <input type="text" id="searchLivrosInput" placeholder="Procurar Livros" value="${termo}" onkeyup="renderizarBiblioteca()">
        <i data-lucide="search"></i>
      </div>
    </div>

    <!-- CABEÇALHO DA LISTA + BOTÃO CHAMADA FÍSICA -->
    <div class="service-list-header">
      <h2 class="section-title" style="margin:0;">livros</h2>
      <button class="btn-presenca" onclick="registrarPresencaBiblioteca()">
        Adicionar Nome a Lista
      </button>
    </div>

    <!-- LISTA DE LIVROS (Clicar no card abre a tela completa de detalhes e avaliações) -->
    <div class="service-items-list">
      ${livrosFiltrados.map(livro => `
        <div class="item-card-horizontal" onclick="abrirDetalhesItem('biblioteca', ${livro.id})">
          <img src="${livro.capa}" alt="${livro.titulo}" class="book-cover">
          <div class="item-card-info">
            <div>
              <h3 class="item-card-title">${livro.titulo}</h3>
              <p class="item-card-desc">${livro.sinopse}</p>
            </div>
            <div class="item-card-footer">
              <div class="item-rating">
                ${gerarEstrelas(livro.nota)}
                <span>${livro.nota.toFixed(1).replace('.', ',')}</span>
              </div>
              <button class="btn-agendar ${livro.agendado ? 'agendado' : ''}" onclick="event.stopPropagation(); agendarLivro(${livro.id})">
                ${livro.agendado ? 'Agendado ✓' : 'Agendar'}
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  lucide.createIcons();
}

function gerarEstrelas(nota) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    const preenchida = i <= Math.round(nota);
    html += `<i data-lucide="star" style="width:11px; height:11px; ${preenchida ? 'fill:#f5c542; color:#f5c542;' : 'color:rgba(255,255,255,0.35);'}"></i>`;
  }
  return html;
}

function registrarPresencaBiblioteca() {
  const user = appData.usuarioLogado;
  const agora = new Date();
  const horario = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const data = agora.toLocaleDateString('pt-BR');

  if (!appData.biblioteca.registrosPresenca) appData.biblioteca.registrosPresenca = [];
  appData.biblioteca.registrosPresenca.unshift({
    nome: user.nome,
    matricula: user.matricula,
    data: data,
    horario: horario
  });

  salvarDados();
  alert(`Presença confirmada!\n\nAluno: ${user.nome}\nHorário: ${horario} (${data})\nEnviado para o controle da Biblioteca.`);
}

function agendarLivro(id) {
  const livro = appData.biblioteca.livros.find(l => l.id === id);
  if (!livro) return;

  livro.agendado = !livro.agendado;

  if (livro.agendado) {
    const devolucao = new Date();
    devolucao.setDate(devolucao.getDate() + 7);
    appData.eventosServicos.push({
      id: 'livro-' + livro.id,
      servico: 'biblioteca',
      titulo: `Devolução: ${livro.titulo}`,
      data: devolucao.toLocaleDateString('pt-BR'),
      horario: 'Até 17:00'
    });
  } else {
    appData.eventosServicos = appData.eventosServicos.filter(e => e.id !== 'livro-' + livro.id);
  }

  salvarDados();
  renderizarBiblioteca();
}