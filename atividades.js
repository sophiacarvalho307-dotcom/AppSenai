// ============================================================================
// MÓDULO ATIVIDADES (Estilo Google Classroom: Mural, Pendentes, Entregues e Envio)
// ============================================================================
let abaAtividadesAtual = 'entregues'; // Aba ativa inicial conforme protótipo
let atividadeExpandidaId = null;     // Controla qual card mostra o botão "Ver atividade:"

function renderizarAtividades() {
  const container = document.getElementById('conteudoAtividades');
  if (!container) return;

  const atvData = appData.atividades;
  const termo = (document.getElementById('searchAtividadesInput')?.value || '').toLowerCase();

  // Filtra os itens conforme a aba selecionada (Mural, Pendentes ou Entregues)
  const itensFiltrados = atvData.lista.filter(item => {
    const bateBusca = item.titulo.toLowerCase().includes(termo) || item.professor.toLowerCase().includes(termo);
    if (!bateBusca) return false;

    if (abaAtividadesAtual === 'mural') return true;
    if (abaAtividadesAtual === 'pendentes') return item.status === 'pendente';
    if (abaAtividadesAtual === 'entregues') return item.status === 'entregue';
    return true;
  });

  // Banner ilustrativo azulado igual ao protótipo
  const bannerImg = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80';

  container.innerHTML = `
    <!-- TOPO COM ILUSTRAÇÃO AZULADA E DEGRADÊ -->
    <div class="atv-hero" style="background-image: url('${bannerImg}');">
      <div class="atv-hero-overlay">
        <div class="service-top-bar">
          <div style="display:flex; align-items:center; gap:8px;">
            <button class="icon-btn" title="Voltar para o Perfil" onclick="trocarTela('perfil')">
              <i data-lucide="arrow-left" style="width:22px; height:22px;"></i>
            </button>
            <h2 style="font-size:19px; font-weight:700;">Atividades</h2>
          </div>

          <!-- Ícone de Calendário substituindo a prancheta -->
          <button class="icon-btn" title="Calendário de Atividades" onclick="abrirCalendarioServico('atividades', 'Calendário • Atividades')">
            <i data-lucide="calendar" style="width:20px; height:20px;"></i>
          </button>
        </div>

        <div class="atv-hero-subject">
          <h1>${atvData.materiaAtual}</h1>
        </div>
      </div>
    </div>

    <!-- BARRA DE PESQUISA -->
    <div style="padding: 8px 16px 14px 16px;">
      <div class="search-pill">
        <input type="text" id="searchAtividadesInput" placeholder="Procurar Atividades" value="${termo}" onkeyup="renderizarAtividades()">
        <i data-lucide="search"></i>
      </div>
    </div>

    <!-- BARRA DE ABAS (Mural | Pendentes | Entregues) COM TRACINHO LATERAL -->
    <div class="atv-tabs-wrapper">
      <div class="atv-tabs-indicator"></div>
      <div class="atv-tabs-box">
        <button class="atv-tab ${abaAtividadesAtual === 'mural' ? 'active' : ''}" onclick="mudarAbaAtividades('mural')">Mural</button>
        <button class="atv-tab ${abaAtividadesAtual === 'pendentes' ? 'active' : ''}" onclick="mudarAbaAtividades('pendentes')">Pendentes</button>
        <button class="atv-tab ${abaAtividadesAtual === 'entregues' ? 'active' : ''}" onclick="mudarAbaAtividades('entregues')">Entregues</button>
      </div>
    </div>

    <!-- LISTA DE CARDS DE ATIVIDADES -->
    <div class="atv-cards-list">
      ${itensFiltrados.length === 0 ? `
        <p style="text-align:center; color:var(--text-muted); font-size:13px; padding:24px 0;">
          Nenhuma atividade encontrada nesta aba.
        </p>
      ` : itensFiltrados.map(atv => {
        const isExpanded = atividadeExpandidaId === atv.id;
        return `
          <div class="atv-card" onclick="toggleExpandirAtividade(${atv.id})">
            <div class="atv-card-main">
              <div class="atv-card-icon">
                <i data-lucide="${atv.tipo === 'aviso' ? 'message-square' : 'clipboard-list'}" style="width:20px; height:20px;"></i>
              </div>
              <div class="atv-card-content">
                <h4>${atv.professor}</h4>
                <p class="atv-card-title">${atv.titulo}</p>
                <span class="atv-card-sub">${atv.subtituloStatus}</span>
              </div>
            </div>

            ${isExpanded ? `
              <div class="atv-card-expand">
                <button class="btn-ver-atividade" onclick="event.stopPropagation(); abrirDetalheAtividade(${atv.id})">
                  Ver atividade:
                </button>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;

  lucide.createIcons();
}

function mudarAbaAtividades(aba) {
  abaAtividadesAtual = aba;
  atividadeExpandidaId = null;
  renderizarAtividades();
}

function toggleExpandirAtividade(id) {
  atividadeExpandidaId = (atividadeExpandidaId === id) ? null : id;
  renderizarAtividades();
}

// ============================================================================
// TELA DE VISUALIZAÇÃO DA ATIVIDADE (ESTILO GOOGLE CLASSROOM)
// ============================================================================
function abrirDetalheAtividade(id) {
  const atv = appData.atividades.lista.find(a => a.id === id);
  if (!atv) return;

  const container = document.getElementById('conteudoDetalhes');
  const isEntregue = atv.status === 'entregue';

  container.innerHTML = `
    <!-- TOPO DA ATIVIDADE -->
    <div class="classroom-top-bar">
      <button class="icon-btn" onclick="trocarTela('atividades')">
        <i data-lucide="arrow-left" style="width:22px; height:22px;"></i>
      </button>
      <span style="font-size:13px; color:var(--text-muted);">${appData.atividades.materiaAtual}</span>
      <div style="width:24px;"></div>
    </div>

    <div class="detail-body" style="margin-top: 8px; padding-bottom: 40px;">
      <!-- CABEÇALHO DO CLASSROOM -->
      <div style="border-bottom: 1px solid rgba(179, 83, 83, 0.35); padding-bottom: 14px; margin-bottom: 14px;">
        <span style="font-size:11px; color:var(--accent); font-weight:600;">${atv.prazo}</span>
        <h1 style="font-size:20px; font-weight:700; margin: 4px 0 6px 0;">${atv.titulo}</h1>
        <div style="display:flex; justify-content:space-between; font-size:11.5px; color:var(--text-muted);">
          <span>Prof. ${atv.professor}</span>
          <strong style="color:var(--text-color);">${atv.pontos}</strong>
        </div>
      </div>

      <!-- DESCRIÇÃO / INSTRUÇÕES -->
      <p style="font-size:12.5px; line-height:1.5; color:var(--text-color); margin-bottom: 16px;">
        ${atv.descricao}
      </p>

      <!-- ANEXO DO PROFESSOR -->
      ${atv.anexoProfessor ? `
        <div class="detail-info-box" style="display:flex; align-items:center; gap:10px; margin-bottom: 18px;">
          <i data-lucide="file-text" style="width:20px; height:20px; color:var(--accent);"></i>
          <div>
            <strong style="font-size:12px; display:block;">${atv.anexoProfessor}</strong>
            <small style="font-size:10px; color:var(--text-muted);">Material de apoio anexado</small>
          </div>
        </div>
      ` : ''}

      <!-- CAIXA "SEU TRABALHO" (IGUAL AO GOOGLE CLASSROOM) -->
      <div class="classroom-work-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
          <h3 style="font-size:15px; font-weight:700;">Seu trabalho</h3>
          <span style="font-size:11px; font-weight:700; color:${isEntregue ? '#4caf50' : '#e0a83b'};">
            ${isEntregue ? 'Entregue ✓' : 'Atribuído'}
          </span>
        </div>

        <!-- Mostra arquivo anexado pelo aluno, se houver -->
        ${atv.arquivoAluno ? `
          <div class="classroom-file-pill">
            <div style="display:flex; align-items:center; gap:8px;">
              <i data-lucide="paperclip" style="width:14px; height:14px; color:var(--accent);"></i>
              <span style="font-size:11.5px;">${atv.arquivoAluno}</span>
            </div>
            ${!isEntregue ? `<button class="icon-btn" onclick="removerArquivoAtividade(${atv.id})"><i data-lucide="x" style="width:14px;"></i></button>` : ''}
          </div>
        ` : ''}

        <!-- Botão de escolher arquivo (quando ainda não entregou) -->
        ${!isEntregue ? `
          <label class="classroom-upload-btn">
            <i data-lucide="plus" style="width:16px; height:16px;"></i>
            <span>Adicionar ou criar arquivo</span>
            <input type="file" style="display:none;" onchange="anexarArquivoAtividade(${atv.id}, this)">
          </label>
        ` : ''}

        <!-- Botão principal Entregar / Cancelar Envio -->
        <button class="classroom-submit-btn ${isEntregue ? 'entregue' : ''}" onclick="alternarEntregaAtividade(${atv.id})">
          ${isEntregue ? 'Cancelar envio' : 'Entregar atividade'}
        </button>
      </div>

      <!-- COMENTÁRIOS DA TURMA -->
      <div style="margin-top: 20px;">
        <h3 style="font-size:13px; font-weight:700; margin-bottom: 10px;">Comentários da turma (${(atv.comentarios || []).length})</h3>
        <div class="search-pill" style="margin-bottom: 12px;">
          <input type="text" id="inputComentarioAtv" placeholder="Adicionar comentário para a turma..." onkeydown="if(event.key==='Enter') enviarComentarioAtividade(${atv.id})">
          <button class="icon-btn" onclick="enviarComentarioAtividade(${atv.id})"><i data-lucide="send"></i></button>
        </div>

        <div class="reviews-list">
          ${(atv.comentarios || []).map(c => `
            <div class="review-card">
              <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
                <strong>${c.autor}</strong>
                <span style="color:var(--text-muted);">${c.tempo}</span>
              </div>
              <p style="font-size:12px; color:var(--text-color);">${c.texto}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  trocarTela('detalhes');
  lucide.createIcons();
}

function anexarArquivoAtividade(id, input) {
  if (!input.files || !input.files[0]) return;
  const atv = appData.atividades.lista.find(a => a.id === id);
  atv.arquivoAluno = input.files[0].name;
  salvarDados();
  abrirDetalheAtividade(id);
}

function removerArquivoAtividade(id) {
  const atv = appData.atividades.lista.find(a => a.id === id);
  atv.arquivoAluno = null;
  salvarDados();
  abrirDetalheAtividade(id);
}

function alternarEntregaAtividade(id) {
  const atv = appData.atividades.lista.find(a => a.id === id);
  if (!atv) return;

  if (atv.status === 'pendente') {
    atv.status = 'entregue';
    atv.subtituloStatus = 'Entregue • Aguardando correção';
  } else {
    atv.status = 'pendente';
    atv.subtituloStatus = `Pendente • ${atv.prazo}`;
  }

  salvarDados();
  renderizarAtividades();
  abrirDetalheAtividade(id);
}

function enviarComentarioAtividade(id) {
  const input = document.getElementById('inputComentarioAtv');
  const texto = input.value.trim();
  if (!texto) return;

  const atv = appData.atividades.lista.find(a => a.id === id);
  if (!atv.comentarios) atv.comentarios = [];
  atv.comentarios.unshift({
    autor: appData.usuarioLogado.nome,
    tempo: 'Agora',
    texto: texto
  });

  salvarDados();
  abrirDetalheAtividade(id);
}