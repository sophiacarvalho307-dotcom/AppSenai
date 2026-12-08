// ============================================================================
// TELA UNIFICADA DE DETALHES & AVALIAÇÕES (Funciona para Cantina e Biblioteca)
// ============================================================================
let detalheAtual = { servico: null, id: null };

function abrirDetalhesItem(servico, id) {
  detalheAtual = { servico, id };
  const container = document.getElementById('conteudoDetalhes');

  const isCantina = servico === 'cantina';
  const item = isCantina
    ? appData.cantina.lanches.find(l => l.id === id)
    : appData.biblioteca.livros.find(b => b.id === id);

  if (!item) return;

  const titulo = isCantina ? item.nome : item.titulo;
  const imagem = isCantina ? item.imagem : item.capa;
  const descricao = isCantina ? item.descricao : item.sinopse;
  const avaliacoes = item.avaliacoes || [];

  const descricoesSelos = {
    'Sem glúten': 'Este prato não contém ingredientes com glúten, mas pode haver contaminação cruzada na cozinha.',
    'Vegetariano': 'Não contém carne ou frango, apenas ingredientes vegetais.',
    'Vegano': 'Este prato não contém ingredientes de origem animal.',
    'Contém leite': 'Contém queijo ou ingredientes derivados de leite.',
    'Contém glúten': 'Este prato contém glúten.'
  };

  container.innerHTML = `
    <!-- IMAGEM DE TOPO COM BOTÃO VOLTAR E FAVORITAR -->
    <div class="detail-hero" style="background-image: url('${imagem}');">
      <div class="detail-hero-overlay">
        <div class="detail-top-actions">
          <button class="circle-glass-btn" onclick="trocarTela('${servico}')">
            <i data-lucide="arrow-left" style="width:18px; height:18px;"></i>
          </button>
          <button class="circle-glass-btn" onclick="toggleFavoritoDetalhe()">
            <i data-lucide="heart" style="width:18px; height:18px; ${item.favorito ? 'fill:#B35353; color:#B35353;' : ''}"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- CORPO DE INFORMAÇÕES -->
    <div class="detail-body">
      <h1 class="detail-title">${titulo}</h1>
      <p class="detail-subtitle">${descricao}</p>

      ${isCantina ? `
        <div class="detail-price">${item.preco}</div>

        <!-- INFORMAÇÕES PARA VOCÊ (SELOS DETALHADOS) -->
        <h3 class="detail-section-heading">Informações para você</h3>
        <p class="detail-helper-text">Selecionamos os selos abaixo para te ajudar na escolha:</p>

        <div class="detail-selos-grid">
          ${item.selos.map(s => `
            <div class="detail-selo-col">
              ${renderizarMiniSelo(s)}
              <p>${descricoesSelos[s] || ''}</p>
            </div>
          `).join('')}
        </div>

        <!-- CARD INGREDIENTES -->
        <div class="detail-info-box">
          <div class="detail-box-header">
            <i data-lucide="soup" style="width:16px; height:16px; color:var(--accent);"></i>
            <strong>Ingredientes</strong>
          </div>
          <p>${item.ingredientes}</p>
        </div>

        <!-- CARD INFORMAÇÕES NUTRICIONAIS -->
        <div class="detail-info-box">
          <div class="detail-box-header">
            <i data-lucide="bar-chart-2" style="width:16px; height:16px; color:var(--accent);"></i>
            <strong>Informações nutricionais (aprox.)</strong>
          </div>
          <div class="nutri-table">
            <div><span>Calorias</span><strong>${item.nutricao.calorias}</strong></div>
            <div><span>Proteínas</span><strong>${item.nutricao.proteinas}</strong></div>
            <div><span>Carboidratos</span><strong>${item.nutricao.carboidratos}</strong></div>
            <div><span>Gorduras</span><strong>${item.nutricao.gorduras}</strong></div>
            <div><span>Fibra</span><strong>${item.nutricao.fibra}</strong></div>
          </div>
        </div>
      ` : `
        <!-- INFORMAÇÕES DO LIVRO (Autor, Gênero, Páginas) -->
        <div class="detail-info-box">
          <div class="detail-box-header">
            <i data-lucide="book-open" style="width:16px; height:16px; color:var(--accent);"></i>
            <strong>Ficha Técnica do Livro</strong>
          </div>
          <div class="nutri-table">
            <div><span>Autor</span><strong>${item.autor || 'Autor SENAI'}</strong></div>
            <div><span>Gênero</span><strong>${item.genero || 'Ficção'}</strong></div>
            <div><span>Páginas</span><strong>${item.paginas || '320'}</strong></div>
          </div>
        </div>
      `}

      <!-- SEÇÃO DE AVALIAÇÕES COM BOTÃO + -->
      <div class="reviews-header">
        <div>
          <h3 class="detail-section-heading" style="margin-bottom:4px;">Avaliações</h3>
          <div class="item-rating">
            ${gerarEstrelas(item.nota)}
            <strong style="margin-left:4px;">${item.nota.toFixed(1).replace('.', ',')}</strong>
            <span style="color:var(--text-muted);">(${avaliacoes.length} avaliações)</span>
          </div>
        </div>
        <button class="icon-btn" title="Escrever Avaliação" onclick="abrirModalAvaliacao()">
          <i data-lucide="plus" style="width:22px; height:22px;"></i>
        </button>
      </div>

      <!-- LISTA DE COMENTÁRIOS -->
      <div class="reviews-list">
        ${avaliacoes.map(av => `
          <div class="review-card">
            <div class="review-card-top">
              <div style="display:flex; align-items:center; gap:10px;">
                <div class="review-avatar"><i data-lucide="user" style="width:18px; height:18px;"></i></div>
                <div>
                  <strong style="font-size:13px; display:block;">${av.usuario}</strong>
                  <div>${gerarEstrelas(av.nota)}</div>
                </div>
              </div>
              <small style="color:var(--text-muted); font-size:11px;">${av.tempo}</small>
            </div>
            <p style="font-size:12px; margin-top:8px; color:var(--text-color);">${av.comentario}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- BARRA INFERIOR FIXA DE AGENDAMENTO (Igual ao Figma) -->
    <div class="detail-bottom-bar">
      <div class="detail-bottom-price">
        ${isCantina ? item.preco : 'Disponível'}
      </div>
      <button class="detail-bottom-btn ${item.agendado ? 'agendado' : ''}" onclick="agendarPeloDetalhe()">
        ${item.agendado ? 'Agendado ✓' : 'Agendar'}
      </button>
    </div>
  `;

  trocarTela('detalhes');
  lucide.createIcons();
}

function toggleFavoritoDetalhe() {
  const isCantina = detalheAtual.servico === 'cantina';
  const item = isCantina
    ? appData.cantina.lanches.find(l => l.id === detalheAtual.id)
    : appData.biblioteca.livros.find(b => b.id === detalheAtual.id);

  if (!item) return;
  item.favorito = !item.favorito;
  salvarDados();
  abrirDetalhesItem(detalheAtual.servico, detalheAtual.id);
}

function agendarPeloDetalhe() {
  if (detalheAtual.servico === 'cantina') {
    agendarLanche(detalheAtual.id);
  } else {
    agendarLivro(detalheAtual.id);
  }
  abrirDetalhesItem(detalheAtual.servico, detalheAtual.id);
}

function abrirModalAvaliacao() {
  const notaStr = prompt("Qual sua nota de 1 a 5?");
  const nota = Math.min(5, Math.max(1, parseInt(notaStr) || 5));
  const comentario = prompt("Escreva seu comentário sobre este item:");
  if (!comentario || !comentario.trim()) return;

  const isCantina = detalheAtual.servico === 'cantina';
  const item = isCantina
    ? appData.cantina.lanches.find(l => l.id === detalheAtual.id)
    : appData.biblioteca.livros.find(b => b.id === detalheAtual.id);

  item.avaliacoes.unshift({
    usuario: appData.usuarioLogado.nome,
    nota: nota,
    tempo: 'Agora',
    comentario: comentario.trim()
  });

  // Recalcula média
  const soma = item.avaliacoes.reduce((acc, a) => acc + a.nota, 0);
  item.nota = soma / item.avaliacoes.length;

  salvarDados();
  abrirDetalhesItem(detalheAtual.servico, detalheAtual.id);
  renderizarCantina();
  renderizarBiblioteca();
}