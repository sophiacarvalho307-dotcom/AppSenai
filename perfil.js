// ============================================================================
// VARIÁVEL DE CONTROLE DO PERFIL (Controla se está na aba Planner ou Mensagens)
// ============================================================================
let abaPerfilAtual = 'planner';


// ============================================================================
// 1. FUNÇÃO PRINCIPAL: DESENHA TODA A TELA DE PERFIL
// ============================================================================
function renderizarPerfil() {
  const user = appData.usuarioLogado;
  const container = document.getElementById('conteudoPerfil');
  if (!container) return;

  // Garante que o objeto da biblioteca exista mesmo se houver dados antigos salvos
  const bibAberta = appData.biblioteca ? appData.biblioteca.aberta : true;

  // Filtra as postagens mostradas no perfil conforme o que for digitado na busca
  const termo = (document.getElementById('searchPerfilInput')?.value || '').toLowerCase();
  const meusPosts = appData.posts.filter(p =>
    p.texto.toLowerCase().includes(termo) || p.autor.toLowerCase().includes(termo)
  );

  container.innerHTML = `
    <!-- BLOCO A: BANNER E BARRA SUPERIOR (Menu, Logo e Sino) -->
    <div class="profile-banner" style="background-image: url('${user.capa}');">
      <div class="profile-banner-overlay">
        <div class="profile-top-bar">
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="icon-btn" onclick="toggleDrawer()"><i data-lucide="menu"></i></button>
            <span class="brand-title"><strong>SENAI</strong> <span style="font-weight:300; opacity:0.8;">Connect</span></span>
          </div>
         <div style="display:flex; align-items:center; gap:8px;">
              ${seletorPerfilHTML()}
              <button class="icon-btn" onclick="alert('Sem novas notificações no momento.')"><i data-lucide="bell"></i></button>
            </div>
        </div>
      </div>
    </div>

    <!-- BLOCO B: FOTO DE PERFIL, LÁPIS DE EDIÇÃO, NOME, CURSO E BIO -->
    <div class="profile-header-info">
      <div class="profile-avatar-row">
        <img src="${user.avatar}" alt="Avatar" class="profile-avatar-lg">
        <button class="icon-btn" title="Editar Perfil" onclick="abrirModalEditarPerfil()">
          <i data-lucide="pencil" style="width:18px; height:18px;"></i>
        </button>
      </div>

      <h2 class="profile-name">${user.nome}</h2>
      <p class="profile-course">${user.cargo}</p>
      ${user.bio ? `<p style="font-size:12px; color:var(--text-color); margin-top:6px; line-height:1.4;">${user.bio}</p>` : ''}
      <div class="profile-stats">
        <span>${user.conexoes} conexões</span>
        <span>${user.seguidores} seguidores</span>
      </div>
    </div>

    <!-- BLOCO C: CARD PLANNER / MENSAGENS -->
    <div class="profile-widget-card">
      <div class="widget-header">
        <div class="widget-tabs">
          <button class="widget-tab ${abaPerfilAtual === 'planner' ? 'active' : ''}" onclick="mudarAbaPerfil('planner')">Planner</button>
          <button class="widget-tab ${abaPerfilAtual === 'mensagens' ? 'active' : ''}" onclick="mudarAbaPerfil('mensagens')">Mensagens</button>
        </div>

        <!-- Botão do canto superior direito: abre Calendário ou Chat completo -->
        ${abaPerfilAtual === 'planner' ? `
          <button class="icon-btn" title="Abrir Calendário Completo" onclick="abrirTelaAgenda({ origem: 'perfil' })">
            <i data-lucide="calendar" style="width:18px; height:18px;"></i>
          </button>
        ` : `
          <button class="icon-btn" title="Abrir Todas as Mensagens" onclick="abrirTelaExtra('chat')">
            <i data-lucide="message-circle" style="width:18px; height:18px;"></i>
          </button>
        `}
      </div>

      ${abaPerfilAtual === 'planner' ? `
        <!-- Conteúdo da Aba Planner -->
        <div class="planner-list">
          <div class="planner-item">
            <div class="planner-item-top">
              <div>
                <strong>Evento Atual - Agenda</strong>
                <p>Aula Sala - 67</p>
                <small>12:00 - 15:00</small>
              </div>
              <span class="badge-sala">professor em sala ✓</span>
            </div>
          </div>
          <div class="planner-item">
            <strong>Atividade em progresso</strong>
            <p>PROJETO FINAL 2º SEMESTRE</p>
            <small>13:00 - 17:00</small>
          </div>
        </div>
      ` : `
        <!-- Conteúdo da Aba Mensagens -->
        <div class="messages-list">
          ${(user.mensagens || []).map(msg => `
            <div class="message-item" onclick="abrirTelaExtra('chat', '${msg.remetente}')">
              <img src="${msg.avatar}" class="msg-avatar" alt="">
              <div class="msg-content">
                <strong>${msg.remetente}</strong>
                <p>${msg.texto}</p>
                <small>${msg.tempo}</small>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>

    <!-- BLOCO D: CARROSSEL DE SERVIÇOS (Biblioteca, Cantina, Agenda, Atividades) -->
    <div class="profile-section">
      <h3 class="profile-section-title">Serviços</h3>
      <div class="services-carousel">
        <div class="service-card" style="background-color: #2c2d6e;" onclick="trocarTela('biblioteca')">
          <i data-lucide="book-open"></i>
          <div class="service-card-text">
            <strong>Biblioteca</strong>
            <span>${bibAberta ? 'Aberta' : 'Fechada'}</span>
          </div>
        </div>

        <div class="service-card" style="background-color: #7c5c2d;" onclick="trocarTela('cantina')">
          <i data-lucide="utensils"></i>
          <div class="service-card-text">
            <strong>Cantina</strong>
            <span>${appData.cantina.aberta ? 'Aberta' : 'Fechada'}</span>
          </div>
        </div>

        <div class="service-card" style="background-color: #823535;" onclick="abrirTelaAgenda({ origem: 'perfil' })">
          <i data-lucide="calendar"></i>
          <div class="service-card-text">
            <strong>Agenda</strong>
            <span> </span>
          </div>
        </div>

        <div class="service-card" style="background-color: #287a7b;" onclick="trocarTela('atividades')">
          <i data-lucide="clipboard-list"></i>
          <div class="service-card-text">
            <strong>Atividades</strong>
            <span> </span>
          </div>
        </div>
      </div>
    </div>

    <!-- BLOCO E: PESQUISA DE POSTAGENS E BOTÃO + (NOVA POSTAGEM) -->
    <div class="profile-search-row">
      <div class="search-pill" style="flex:1;">
        <input type="text" id="searchPerfilInput" placeholder="Procurar Postagens" value="${termo}" onkeyup="renderizarPerfil()">
        <i data-lucide="search"></i>
      </div>
      <button class="add-post-btn" title="Nova Postagem" onclick="abrirNovoPost()">
        <i data-lucide="plus"></i>
      </button>
    </div>

    <!-- BLOCO F: LISTA DE POSTAGENS DO PERFIL -->
    <div class="profile-section">
      <h3 class="profile-section-title" style="margin-bottom: 14px;">Suas Postagens</h3>
      <div class="feed" style="padding: 0;">
        ${meusPosts.map(post => {
          const fotoAutor = post.ehMeu ? user.avatar : (post.avatar || '');
          return `
            <article class="post-card">
              <div class="post-header" style="justify-content: space-between;">
                <div style="display:flex; align-items:center; gap:12px;">
                  ${fotoAutor
                    ? `<img src="${fotoAutor}" class="avatar" alt="${post.autor}">`
                    : `<div class="avatar"></div>`
                  }
                  <div class="author-info">
                    <h4>${post.autor}</h4>
                    <span>${post.subtitulo}</span>
                  </div>
                </div>
                <button class="icon-btn"><i data-lucide="more-vertical" style="width:18px;"></i></button>
              </div>
              <p class="post-caption">${post.texto}</p>
              ${post.imagem ? `<img class="post-image" src="${post.imagem}" alt="Post">` : ''}
              <div class="post-actions">
                <button class="action-btn ${post.curtido ? 'liked' : ''}" onclick="curtirPostPerfil(${post.id})">
                  <i data-lucide="heart"></i> <span>${post.curtidas}</span>
                </button>
                <button class="action-btn"><i data-lucide="message-circle"></i></button>
                <button class="action-btn"><i data-lucide="send"></i></button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </div>
  `;

  lucide.createIcons();
}


// ============================================================================
// 2. FUNÇÕES DE INTERAÇÃO (Abas Planner/Mensagens e Curtidas)
// ============================================================================
function mudarAbaPerfil(aba) {
  abaPerfilAtual = aba;
  renderizarPerfil();
}

function curtirPostPerfil(id) {
  curtirPost(id);
  renderizarPerfil();
}

// Converte imagem escolhida do computador/celular para salvar no navegador
function lerArquivoImagem(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.readAsDataURL(file);
  });
}


// ============================================================================
// 3. MODAL DE EDITAR PERFIL (Nome, Biografia, Foto e Banner)
// ============================================================================
function abrirModalEditarPerfil() {
  document.getElementById('editNomeInput').value = appData.usuarioLogado.nome;
  document.getElementById('editBioInput').value = appData.usuarioLogado.bio || '';
  document.getElementById('editAvatarInput').value = '';
  document.getElementById('editBannerInput').value = '';
  document.getElementById('modalEditarPerfil').classList.add('open');
}

function fecharModalEditarPerfil() {
  document.getElementById('modalEditarPerfil').classList.remove('open');
}

function salvarEdicaoPerfil() {
  const novoNome = document.getElementById('editNomeInput').value.trim();
  const novaBio = document.getElementById('editBioInput').value.trim();
  const inputAvatar = document.getElementById('editAvatarInput');
  const inputBanner = document.getElementById('editBannerInput');

  if (novoNome) appData.usuarioLogado.nome = novoNome;
  appData.usuarioLogado.bio = novaBio;

  Promise.all([
    inputAvatar.files[0] ? lerArquivoImagem(inputAvatar.files[0]) : Promise.resolve(null),
    inputBanner.files[0] ? lerArquivoImagem(inputBanner.files[0]) : Promise.resolve(null)
  ]).then(([novaAvatar, novaCapa]) => {
    if (novaAvatar) appData.usuarioLogado.avatar = novaAvatar;
    if (novaCapa) appData.usuarioLogado.capa = novaCapa;
    salvarDados();
    renderizarPerfil();
    renderizarFeed();
    fecharModalEditarPerfil();
  });
}


// ============================================================================
// 4. MODAL DE NOVA POSTAGEM (Legenda + Foto)
// ============================================================================
function abrirNovoPost() {
  document.getElementById('novoPostTexto').value = '';
  document.getElementById('novoPostImagem').value = '';
  document.getElementById('modalNovoPost').classList.add('open');
}

function fecharNovoPost() {
  document.getElementById('modalNovoPost').classList.remove('open');
}

function publicarNovoPost() {
  const texto = document.getElementById('novoPostTexto').value.trim();
  const inputImg = document.getElementById('novoPostImagem');

  if (!texto && !inputImg.files[0]) {
    alert('Escreva uma legenda ou escolha uma imagem para publicar.');
    return;
  }

  const finalizarPost = (imagemBase64) => {
    appData.posts.unshift({
      id: Date.now(),
      ehMeu: true,
      autor: appData.usuarioLogado.nome,
      avatar: appData.usuarioLogado.avatar,
      subtitulo: appData.usuarioLogado.cargo,
      texto: texto,
      imagem: imagemBase64 || null,
      categorias: ["seguindo", "todos", "unidade"],
      curtido: false,
      curtidas: 0
    });
    salvarDados();
    renderizarPerfil();
    renderizarFeed();
    fecharNovoPost();
  };

  if (inputImg.files[0]) {
    lerArquivoImagem(inputImg.files[0]).then(img => finalizarPost(img));
  } else {
    finalizarPost(null);
  }
}


// ============================================================================
// 5. TELAS EXTRAS (Chat)
// ============================================================================
function abrirTelaExtra(tipo, contato = '') {
  if (tipo === 'calendario' && typeof abrirTelaAgenda === 'function') {
    abrirTelaAgenda({ origem: 'perfil' });
    return;
  }

  const modal = document.getElementById('modalTelaExtra');
  const titulo = document.getElementById('telaExtraTitulo');
  const corpo = document.getElementById('telaExtraCorpo');

  if (tipo === 'chat') {
    titulo.innerText = contato ? `Chat • ${contato}` : 'Mensagens';
    corpo.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:10px; text-align:left; margin-top:12px;">
        ${(appData.usuarioLogado.mensagens || []).map(m => `
          <div class="message-item">
            <img src="${m.avatar}" class="msg-avatar">
            <div class="msg-content">
              <strong>${m.remetente}</strong>
              <p>${m.texto}</p>
              <small>${m.tempo}</small>
            </div>
          </div>
        `).join('')}
        <div class="search-pill" style="margin-top:10px;">
          <input type="text" placeholder="Escrever mensagem...">
          <i data-lucide="send"></i>
        </div>
      </div>
    `;
  }

  modal.classList.add('open');
  lucide.createIcons();
}

function fecharTelaExtra() {
  document.getElementById('modalTelaExtra').classList.remove('open');
}