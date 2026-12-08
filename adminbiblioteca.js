function garantirDadosAdminBiblioteca() {
  if (!appData.adminBiblioteca) {
    appData.adminBiblioteca = {
      saudacao: 'Bom dia, Silvia!',
      slogan: 'Sua biblioteca em um lugar só',
      conexoes: '1000 conexões',
      seguidores: '327 seguidores',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      capa: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
      pendencias: [
        { id: 1, titulo: 'Devolução em Atraso', detalhe: 'Caio Andrade Silva (Romance) • 2 dias' },
        { id: 2, titulo: 'Reserva Pendente', detalhe: 'Lucas Mendes (Automação) • Retirar hoje 16h', horario: '13:00 - 17:00' }
      ],
      acervo: [
        { id: 1, titulo: 'A Hipótese do Amor', autor: 'Ali Hazelwood', categoria: 'Romance', isbn: '978-6555653304', status: 'Disponível', capa: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=200&q=80' },
        { id: 2, titulo: 'O Iluminado', autor: 'Stephen King', categoria: 'Terror', isbn: '978-8581050485', status: 'Disponível', capa: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=200&q=80' },
        { id: 3, titulo: 'A Paciente Silenciosa', autor: 'Alex Michaelides', categoria: 'Suspense', isbn: '978-8501116437', status: 'Disponível', capa: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=200&q=80' },
        { id: 4, titulo: 'É Assim que Acaba', autor: 'Colleen Hoover', categoria: 'Romance', isbn: '978-8501112514', status: 'Emprestado', capa: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=200&q=80' },
        { id: 5, titulo: 'It: A Coisa', autor: 'Stephen King', categoria: 'Terror', isbn: '978-8560280940', status: 'Disponível', capa: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=200&q=80' },
        { id: 6, titulo: 'Verity', autor: 'Colleen Hoover', categoria: 'Suspense', isbn: '978-8501117847', status: 'Disponível', capa: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=200&q=80' }
      ],
      emprestimosAtivos: [
        { id: 1, aluno: 'Caio Andrade Silva', curso: 'Técnico Desenvolvimento de Sistemas', livro: 'A Hipótese do Amor', capa: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=200&q=80' },
        { id: 2, aluno: 'Mariana Costa Lima', curso: 'Técnico em Logística', livro: 'A Paciente Silenciosa', capa: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=200&q=80' },
        { id: 3, aluno: 'Lucas Mendes Rocha', curso: 'Técnico Programação de Jogos', livro: 'O Iluminado', capa: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=200&q=80' },
        { id: 4, aluno: 'Beatriz Alves Souza', curso: 'Técnico Desenvolvimento de Sistemas', livro: 'É Assim que Acaba', capa: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=200&q=80' }
      ],
      atrasos: [
        { id: 1, aluno: 'Caio Andrade Silva', curso: 'Técnico Desenvolvimento de Sistemas', livro: 'A Hipótese do Amor', tempoAtraso: '1 mês de atraso', critico: true, notificado: false, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
        { id: 2, aluno: 'Rafael Gomes Oliveira', curso: 'Técnico Programação de Jogos', livro: 'O Iluminado', tempoAtraso: '12 dias de atraso', critico: true, notificado: false, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
        { id: 3, aluno: 'Juliana Martins Pereira', curso: 'Técnico em Logística', livro: 'A Paciente Silenciosa', tempoAtraso: '9 dias de atraso', critico: true, notificado: true, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
        { id: 4, aluno: 'Pedro Henrique Santos', curso: 'Técnico Desenvolvimento de Sistemas', livro: 'Verity', tempoAtraso: '4 dias de atraso', critico: false, notificado: false, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80' },
        { id: 5, aluno: 'Camila Ferreira Dias', curso: 'Técnico em Automação', livro: 'It: A Coisa', tempoAtraso: '3 dias de atraso', critico: false, notificado: true, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' }
      ]
    };
  }
}

let abaPerfilBibAtual = 'pendencias';
let filtroAcervoBib = 'Todos';
let filtroAtrasosBib = 'Todos';
let metricaRelatorio1 = 'Utilização por Curso';
let metricaRelatorio2 = '1º Semestre 2026';

function abrirAdminBiblioteca() {
  modoPerfilAtual = 'admin-biblioteca';
  garantirDadosAdminBiblioteca();
  renderizarAdminBiblioteca();
  trocarTela('admin-biblioteca');
}

function mudarAbaPerfilBib(aba) {
  abaPerfilBibAtual = aba;
  renderizarAdminBiblioteca();
}

function renderizarAdminBiblioteca() {
  garantirDadosAdminBiblioteca();
  const container = document.getElementById('conteudoAdminBiblioteca');
  if (!container) return;

  const bib = appData.adminBiblioteca;
  const user = appData.usuarioLogado;
  const termo = (document.getElementById('searchAdminBibPosts')?.value || '').toLowerCase();
  const postsFiltrados = appData.posts.filter(p =>
    p.texto.toLowerCase().includes(termo) || p.autor.toLowerCase().includes(termo)
  );

  container.innerHTML = `
    <div class="profile-banner" style="background-image: url('${bib.capa}');">
      <div class="profile-banner-overlay">
        <div class="profile-top-bar">
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="icon-btn" onclick="toggleDrawer()"><i data-lucide="menu"></i></button>
            <span class="brand-title"><strong>SENAI</strong> <span style="font-weight:300; opacity:0.8;">Connect</span></span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${seletorPerfilHTML()}
            <button class="icon-btn" onclick="alert('Sem novas notificações.')"><i data-lucide="bell"></i></button>
          </div>
        </div>
      </div>
    </div>

    <div class="profile-header-info">
      <div class="profile-avatar-row">
        <img src="${bib.avatar}" alt="Silvia" class="profile-avatar-lg">
        <button class="icon-btn" title="Editar Perfil" onclick="editarPerfilBiblioteca()">
          <i data-lucide="pencil" style="width:18px; height:18px;"></i>
        </button>
      </div>
      <h2 class="profile-name">${bib.saudacao}</h2>
      <p style="font-size:13px; color:#d96b6b; font-weight:600; margin-top:2px;">${bib.slogan}</p>
      <p style="font-size:11px; color:#d96b6b; margin-top:4px; opacity:0.85;">${bib.conexoes} &nbsp; ${bib.seguidores}</p>
    </div>

    <div class="profile-widget-card">
      <div class="widget-header">
        <div class="widget-tabs">
          <button class="widget-tab ${abaPerfilBibAtual === 'pendencias' ? 'active' : ''}" onclick="mudarAbaPerfilBib('pendencias')">Pendências</button>
          <button class="widget-tab ${abaPerfilBibAtual === 'mensagens' ? 'active' : ''}" onclick="mudarAbaPerfilBib('mensagens')">Mensagens</button>
        </div>
        ${abaPerfilBibAtual === 'pendencias' ? `
          <button class="icon-btn" onclick="abrirSubtelaBiblioteca('agenda')"><i data-lucide="calendar" style="width:18px; height:18px;"></i></button>
        ` : `
          <button class="icon-btn" onclick="abrirTelaExtra('chat')"><i data-lucide="message-circle" style="width:18px; height:18px;"></i></button>
        `}
      </div>

      ${abaPerfilBibAtual === 'pendencias' ? `
        <div class="planner-list">
          ${bib.pendencias.map(p => `
            <div class="planner-item">
              <strong>${p.titulo}</strong>
              <p>${p.detalhe}</p>
              ${p.horario ? `<small>${p.horario}</small>` : ''}
            </div>
          `).join('')}
        </div>
      ` : `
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

    <div style="padding: 4px 16px 16px 16px;">
      <h3 style="font-size:15px; font-weight:700; margin-bottom:10px;">Acessar</h3>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
        <div onclick="abrirSubtelaBiblioteca('emprestimo')" style="background:#384980; border-radius:14px; padding:12px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:5px;">
          <i data-lucide="barcode" style="width:22px; height:22px; color:#c7d8ff;"></i>
          <strong style="font-size:11px;">Empréstimo</strong>
          <span style="font-size:9px; opacity:0.8;">Registrar</span>
        </div>
        <div onclick="abrirSubtelaBiblioteca('acervo')" style="background:#9c6b30; border-radius:14px; padding:12px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:5px;">
          <i data-lucide="library" style="width:22px; height:22px; color:#ffe6c2;"></i>
          <strong style="font-size:11px;">Acervo</strong>
          <span style="font-size:9px; opacity:0.8;">Gerenciar</span>
        </div>
        <div onclick="abrirSubtelaBiblioteca('atrasos')" style="background:#8a3b3b; border-radius:14px; padding:12px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:5px;">
          <i data-lucide="clock-alert" style="width:22px; height:22px; color:#ffd6d6;"></i>
          <strong style="font-size:11px;">Atrasos</strong>
          <span style="font-size:9px; opacity:0.8;">${bib.atrasos.length} Pendentes</span>
        </div>
        <div onclick="abrirSubtelaBiblioteca('relatorios')" style="background:#388e8e; border-radius:14px; padding:12px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:5px;">
          <i data-lucide="bar-chart-3" style="width:22px; height:22px; color:#d6ffff;"></i>
          <strong style="font-size:11px;">Relatórios</strong>
          <span style="font-size:9px; opacity:0.8;">Semanal</span>
        </div>
      </div>
    </div>

    <div class="profile-search-row">
      <div class="search-pill" style="flex:1;">
        <input type="text" id="searchAdminBibPosts" placeholder="Procurar Postagens" value="${termo}" onkeyup="renderizarAdminBiblioteca()">
        <i data-lucide="search"></i>
      </div>
      <button class="add-post-btn" title="Nova Postagem" onclick="abrirNovoPost()">
        <i data-lucide="plus"></i>
      </button>
    </div>

    <div class="profile-section">
      <h3 class="section-title" style="padding:0; margin-bottom:12px;">Suas Postagens</h3>
      <div class="feed" style="padding: 0;">
        ${postsFiltrados.map(post => `
          <article class="post-card">
            <div class="post-header" style="justify-content: space-between;">
              <div style="display:flex; align-items:center; gap:12px;">
                ${post.avatar ? `<img src="${post.avatar}" class="avatar" alt="${post.autor}">` : `<div class="avatar"></div>`}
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
              <button class="action-btn ${post.curtido ? 'liked' : ''}" onclick="curtirPost(${post.id}); renderizarAdminBiblioteca();">
                <i data-lucide="heart"></i> <span>${post.curtidas}</span>
              </button>
              <button class="action-btn"><i data-lucide="message-circle"></i></button>
              <button class="action-btn"><i data-lucide="send"></i></button>
            </div>
          </article>
        `).join('')}
      </div>
    </div>
  `;

  lucide.createIcons();
}

function abrirSubtelaBiblioteca(tipo) {
  garantirDadosAdminBiblioteca();
  if (tipo === 'emprestimo') renderizarSubtelaEmprestimoBib();
  if (tipo === 'acervo') renderizarSubtelaAcervoBib();
  if (tipo === 'atrasos') renderizarSubtelaAtrasosBib();
  if (tipo === 'relatorios') renderizarSubtelaRelatoriosBib();
  if (tipo === 'agenda') renderizarSubtelaAgendaBib();
  trocarTela('admin-biblioteca-sub');
}

function cabecalhoBannerBib(titulo) {
  const bib = appData.adminBiblioteca;
  return `
    <div class="profile-banner" style="background-image: url('${bib.capa}'); height: 115px;">
      <div class="profile-banner-overlay">
        <div class="profile-top-bar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="icon-btn" onclick="abrirAdminBiblioteca()"><i data-lucide="arrow-left"></i></button>
            <span class="brand-title"><strong>SENAI</strong> <span style="font-weight:300; opacity:0.8;">Connect</span></span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${seletorPerfilHTML()}
            <button class="icon-btn" onclick="alert('Sem novas notificações.')"><i data-lucide="bell"></i></button>
          </div>
        </div>
      </div>
    </div>
    <div style="padding: 14px 16px 6px 16px; display:flex; align-items:center; justify-content:space-between;">
      <h2 style="font-size:18px; font-weight:700; ${titulo === 'Registrar' ? 'border-left:3px solid #d96b6b; padding-left:8px;' : ''}">${titulo}</h2>
      <button class="icon-btn" onclick="abrirAdminBiblioteca()"><i data-lucide="pencil" style="width:16px;"></i></button>
    </div>
  `;
}

function renderizarSubtelaEmprestimoBib() {
  const container = document.getElementById('conteudoAdminBibliotecaSub');
  const bib = appData.adminBiblioteca;

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerBib('Registrar')}
      <div style="margin: 10px 16px 18px 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <strong style="font-size:14px;">Novo Empréstimo +</strong>
          <i data-lucide="camera" style="width:18px; height:18px; color:var(--text-muted);"></i>
        </div>
        <div style="display:flex; justify-content:center; margin: 10px 0 16px 0;">
          <i data-lucide="qr-code" style="width:72px; height:72px; color:rgba(255,255,255,0.4);"></i>
        </div>
        <input type="text" id="empEmailInput" placeholder="Ler e-mail institucional ou nome do aluno" style="width:100%; padding:10px 12px; margin-bottom:10px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.06); color:white; font-size:12px;">
        <input type="text" id="empIsbnInput" placeholder="Ler ISBN ou Título do Livro" style="width:100%; padding:10px 12px; margin-bottom:14px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.06); color:white; font-size:12px;">
        <button onclick="registrarNovoEmprestimoBib()" style="width:100%; padding:10px; border-radius:10px; border:none; background:#a64d4d; color:white; font-weight:700; font-size:13px; cursor:pointer;">Confirmar</button>
      </div>
      <div style="padding: 0 16px;">
        <h3 style="font-size:14px; font-weight:700; margin-bottom:10px;">Últimos Empréstimos Ativos</h3>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${bib.emprestimosAtivos.map(emp => `
            <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px 12px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <div>
                <strong style="font-size:13px; display:block;">${emp.aluno}</strong>
                <span style="font-size:10px; color:var(--text-muted); display:block; margin-top:2px;">Livro:</span>
                <span style="font-size:12px; font-weight:600;">${emp.livro}</span>
              </div>
              <img src="${emp.capa}" alt="${emp.livro}" style="width:42px; height:58px; object-fit:cover; border-radius:6px;">
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function renderizarSubtelaAcervoBib() {
  const container = document.getElementById('conteudoAdminBibliotecaSub');
  const categorias = ['Todos', 'Suspense', 'Terror', 'Romance'];
  const termo = (document.getElementById('searchAcervoBibInput')?.value || '').toLowerCase();

  const livrosFiltrados = appData.adminBiblioteca.acervo.filter(l => {
    const bateCat = filtroAcervoBib === 'Todos' || l.categoria === filtroAcervoBib;
    const bateBusca = l.titulo.toLowerCase().includes(termo) || l.autor.toLowerCase().includes(termo) || l.isbn.includes(termo);
    return bateCat && bateBusca;
  });

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerBib('Gerenciamento de Acervo')}
      <div style="padding: 6px 16px 12px 16px;">
        <div class="search-pill" style="margin-bottom:12px;">
          <input type="text" id="searchAcervoBibInput" placeholder="Buscar por Título, Autor, ISBN" value="${termo}" onkeyup="renderizarSubtelaAcervoBib()">
          <i data-lucide="search"></i>
        </div>
        <div style="display:flex; gap:6px; overflow-x:auto; margin-bottom:14px;">
          ${categorias.map(cat => `
            <button onclick="filtroAcervoBib='${cat}'; renderizarSubtelaAcervoBib();" style="padding:6px 12px; border-radius:99px; border:none; font-size:11px; font-weight:600; cursor:pointer; background:${filtroAcervoBib === cat ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; color:white;">${cat}</button>
          `).join('')}
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${livrosFiltrados.map(livro => `
            <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px; display:flex; align-items:center; justify-content:space-between; gap:12px;">
              <div style="display:flex; align-items:center; gap:12px;">
                <img src="${livro.capa}" alt="${livro.titulo}" style="width:46px; height:64px; object-fit:cover; border-radius:6px;">
                <div>
                  <strong style="font-size:13px; display:block;">${livro.titulo}</strong>
                  <span style="font-size:11px; color:var(--text-muted); display:block; margin-bottom:4px;">(${livro.autor})</span>
                  <span style="font-size:11px; font-weight:700; color:${livro.status === 'Disponível' ? '#4ade80' : '#f87171'};">${livro.status}</span>
                </div>
              </div>
              <button class="icon-btn" onclick="alternarStatusLivroAcervo(${livro.id})"><i data-lucide="more-vertical" style="width:16px;"></i></button>
            </div>
          `).join('')}
        </div>
        <div style="display:flex; justify-content:flex-end; align-items:center; gap:8px; margin-top:16px;">
          <button onclick="adicionarNovoLivroAcervo()" style="background:rgba(255,255,255,0.12); color:white; border:none; padding:8px 14px; border-radius:99px; font-size:12px; font-weight:600; cursor:pointer;">Adicionar Novo Livro</button>
          <button onclick="adicionarNovoLivroAcervo()" class="add-post-btn" style="width:36px; height:36px;"><i data-lucide="plus"></i></button>
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function renderizarSubtelaAtrasosBib() {
  const container = document.getElementById('conteudoAdminBibliotecaSub');
  const bib = appData.adminBiblioteca;
  const termo = (document.getElementById('searchAtrasosBibInput')?.value || '').toLowerCase();

  const listaFiltrada = bib.atrasos.filter(a => {
    const bateBusca = a.aluno.toLowerCase().includes(termo) || a.livro.toLowerCase().includes(termo);
    if (filtroAtrasosBib === 'Criticos') return bateBusca && a.critico;
    if (filtroAtrasosBib === 'Notificados') return bateBusca && a.notificado;
    return bateBusca;
  });

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerBib('Atrasos')}
      <div style="padding: 6px 16px 12px 16px;">
        <div style="display:flex; gap:8px; align-items:center; margin-bottom:12px;">
          <div class="search-pill" style="flex:1;">
            <input type="text" id="searchAtrasosBibInput" placeholder="Procurar Aluno ou Livro" value="${termo}" onkeyup="renderizarSubtelaAtrasosBib()">
            <i data-lucide="search"></i>
          </div>
          <button class="add-post-btn" onclick="alert('Alertas sincronizados.')"><i data-lucide="plus"></i></button>
        </div>
        <div style="display:flex; gap:6px; margin-bottom:14px;">
          <button onclick="filtroAtrasosBib='Todos'; renderizarSubtelaAtrasosBib();" style="padding:6px 12px; border-radius:99px; border:none; font-size:11px; font-weight:600; cursor:pointer; background:${filtroAtrasosBib === 'Todos' ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; color:white;">Todos (${bib.atrasos.length})</button>
          <button onclick="filtroAtrasosBib='Criticos'; renderizarSubtelaAtrasosBib();" style="padding:6px 12px; border-radius:99px; border:none; font-size:11px; font-weight:600; cursor:pointer; background:${filtroAtrasosBib === 'Criticos' ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; color:white;">Críticos (+7 Dias)</button>
          <button onclick="filtroAtrasosBib='Notificados'; renderizarSubtelaAtrasosBib();" style="padding:6px 12px; border-radius:99px; border:none; font-size:11px; font-weight:600; cursor:pointer; background:${filtroAtrasosBib === 'Notificados' ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; color:white;">Notificados</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${listaFiltrada.map(at => `
            <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px; display:flex; align-items:flex-start; justify-content:space-between; gap:10px;">
              <div style="display:flex; gap:10px; align-items:center;">
                <img src="${at.avatar}" alt="${at.aluno}" style="width:40px; height:40px; border-radius:50%; object-fit:cover;">
                <div>
                  <strong style="font-size:13px; display:block;">${at.aluno}</strong>
                  <span style="font-size:10px; color:var(--text-muted); display:block;">${at.curso}</span>
                  <span style="font-size:11px; display:block; margin:3px 0 6px 0;">Livro: ${at.livro}</span>
                  ${at.notificado ? `<span style="background:rgba(255,255,255,0.14); color:white; padding:3px 10px; border-radius:99px; font-size:10px; font-weight:600;">Notificado</span>` : `<span style="background:#a64d4d; color:white; padding:3px 10px; border-radius:99px; font-size:10px; font-weight:600;">${at.tempoAtraso}</span>`}
                </div>
              </div>
              <button class="icon-btn" onclick="notificarAlunoAtraso(${at.id})"><i data-lucide="bell" style="width:16px; color:${at.notificado ? '#4ade80' : 'white'};"></i></button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function renderizarSubtelaRelatoriosBib() {
  const container = document.getElementById('conteudoAdminBibliotecaSub');
  const barras = [
    { curso: 'Téc. Dev', terror: 60, romance: 30, suspense: 10 },
    { curso: 'Téc. Jogos', terror: 50, romance: 40, suspense: 10 },
    { curso: 'Téc. Automação', terror: 70, romance: 20, suspense: 10 },
    { curso: 'Téc. Logística', terror: 40, romance: 40, suspense: 20 }
  ];

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerBib('Relatórios')}
      <div style="padding: 6px 16px 16px 16px;">
        <label style="font-size:12px; font-weight:600; display:block; margin-bottom:6px;">Métrica de Comparação</label>
        <select onchange="metricaRelatorio1=this.value" style="width:100%; padding:10px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:#1f1616; color:white; font-size:12px; margin-bottom:12px;">
          <option ${metricaRelatorio1 === 'Utilização por Curso' ? 'selected' : ''}>Utilização por Curso</option>
          <option ${metricaRelatorio1 === 'Gêneros Mais Lidos' ? 'selected' : ''}>Gêneros Mais Lidos</option>
        </select>
        <label style="font-size:12px; font-weight:600; display:block; margin-bottom:6px;">Período de Análise</label>
        <select onchange="metricaRelatorio2=this.value" style="width:100%; padding:10px 12px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:#1f1616; color:white; font-size:12px; margin-bottom:16px;">
          <option ${metricaRelatorio2 === '1º Semestre 2026' ? 'selected' : ''}>1º Semestre 2026</option>
          <option ${metricaRelatorio2 === '2º Semestre 2026' ? 'selected' : ''}>2º Semestre 2026</option>
        </select>
        <h3 style="font-size:14px; font-weight:700; margin-bottom:10px;">Empréstimo por Área Técnica</h3>
        <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:14px; margin-bottom:18px;">
          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:12px;">
            ${barras.map(b => `
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:11px; width:82px; color:var(--text-muted);">${b.curso}</span>
                <div style="flex:1; display:flex; height:22px; border-radius:6px; overflow:hidden; font-size:10px; font-weight:700;">
                  <div style="width:${b.terror}%; background:#5c749c; display:flex; align-items:center; justify-content:center;">${b.terror}%</div>
                  <div style="width:${b.romance}%; background:#d4b44c; color:#000; display:flex; align-items:center; justify-content:center;">${b.romance}%</div>
                  <div style="width:${b.suspense}%; background:#b85656; display:flex; align-items:center; justify-content:center;">${b.suspense}%</div>
                </div>
              </div>
            `).join('')}
          </div>
          <div style="display:flex; justify-content:center; gap:14px; font-size:11px;">
            <span style="display:flex; align-items:center; gap:5px;"><i style="width:12px; height:12px; background:#5c749c; border-radius:3px; display:inline-block;"></i> Terror</span>
            <span style="display:flex; align-items:center; gap:5px;"><i style="width:12px; height:12px; background:#d4b44c; border-radius:3px; display:inline-block;"></i> Romance</span>
            <span style="display:flex; align-items:center; gap:5px;"><i style="width:12px; height:12px; background:#b85656; border-radius:3px; display:inline-block;"></i> Suspense</span>
          </div>
        </div>
        <h3 style="font-size:14px; font-weight:700; margin-bottom:10px;">Destaques do Semestre</h3>
        <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
          <div style="background:rgba(255,255,255,0.05); border-radius:12px; padding:12px; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:12px; font-weight:600;">1. Curso</span>
            <div style="text-align:right;"><strong style="font-size:12px; display:block;">Téc. Dev</strong><small style="font-size:10px; color:var(--text-muted);">1200 empréstimos</small></div>
          </div>
          <div style="background:rgba(255,255,255,0.05); border-radius:12px; padding:12px; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:12px; font-weight:600;">2. Curso com Maior Crescimento</span>
            <div style="text-align:right;"><strong style="font-size:12px; display:block;">Téc. Jogos</strong><small style="font-size:10px; color:var(--text-muted);">+34% este semestre</small></div>
          </div>
          <div style="background:rgba(255,255,255,0.05); border-radius:12px; padding:12px; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:12px; font-weight:600;">3. Categoria mais lida</span>
            <div style="text-align:right;"><strong style="font-size:12px; display:block;">Terror & Suspense</strong><small style="font-size:10px; color:var(--text-muted);">58% do acervo</small></div>
          </div>
        </div>
        <button onclick="alert('Comparativo detalhado da Biblioteca exportado com sucesso!')" style="width:100%; padding:12px; border-radius:12px; border:none; background:#a64d4d; color:white; font-weight:700; font-size:13px; cursor:pointer;">Expor Comparativo Detalhado</button>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function editarPerfilBiblioteca() {
  const novaSaudacao = prompt('Saudação do painel:', appData.adminBiblioteca.saudacao);
  if (novaSaudacao) appData.adminBiblioteca.saudacao = novaSaudacao;
  const novoSlogan = prompt('Slogan da Biblioteca:', appData.adminBiblioteca.slogan);
  if (novoSlogan) appData.adminBiblioteca.slogan = novoSlogan;
  salvarDados();
  renderizarAdminBiblioteca();
}

function registrarNovoEmprestimoBib() {
  const aluno = document.getElementById('empEmailInput')?.value.trim();
  const livro = document.getElementById('empIsbnInput')?.value.trim();
  if (!aluno || !livro) {
    alert('Preencha o e-mail/nome do aluno e o livro ou ISBN!');
    return;
  }
  appData.adminBiblioteca.emprestimosAtivos.unshift({
    id: Date.now(),
    aluno,
    curso: 'Aluno SENAI',
    livro,
    capa: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=200&q=80'
  });
  salvarDados();
  renderizarSubtelaEmprestimoBib();
}

function alternarStatusLivroAcervo(id) {
  const livro = appData.adminBiblioteca.acervo.find(l => l.id === id);
  if (!livro) return;
  livro.status = livro.status === 'Disponível' ? 'Emprestado' : 'Disponível';
  salvarDados();
  renderizarSubtelaAcervoBib();
}

function adicionarNovoLivroAcervo() {
  const titulo = prompt('Título do novo livro:');
  if (!titulo) return;
  const autor = prompt('Autor(a):', 'Autor SENAI');
  const categoria = prompt('Categoria (Romance, Terror ou Suspense):', 'Suspense');
  appData.adminBiblioteca.acervo.unshift({
    id: Date.now(),
    titulo,
    autor: autor || 'Autor Desconhecido',
    categoria: ['Romance', 'Terror', 'Suspense'].includes(categoria) ? categoria : 'Romance',
    isbn: '978-8500000000',
    status: 'Disponível',
    capa: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=200&q=80'
  });
  salvarDados();
  renderizarSubtelaAcervoBib();
}

function notificarAlunoAtraso(id) {
  const item = appData.adminBiblioteca.atrasos.find(a => a.id === id);
  if (!item) return;
  item.notificado = !item.notificado;
  salvarDados();
  renderizarSubtelaAtrasosBib();
}

let diaAgendaBib = 8;

function renderizarSubtelaAgendaBib() {
  const container = document.getElementById('conteudoAdminBibliotecaSub');
  const bib = appData.adminBiblioteca;
  const dias = [
    { sem: 'Dom', num: 4 },
    { sem: 'Seg', num: 5 },
    { sem: 'Ter', num: 6 },
    { sem: 'Qua', num: 7 },
    { sem: 'Qui', num: 8 },
    { sem: 'Sex', num: 9 },
    { sem: 'Sáb', num: 10 }
  ];

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerBib('Agenda da Biblioteca')}
      <div style="padding: 6px 16px 16px 16px;">
        <div style="display:flex; justify-content:space-between; margin-bottom:16px; background:rgba(255,255,255,0.05); padding:10px; border-radius:14px;">
          ${dias.map(d => `
            <div onclick="diaAgendaBib=${d.num}; renderizarSubtelaAgendaBib();" style="text-align:center; padding:8px 10px; border-radius:10px; cursor:pointer; background:${diaAgendaBib === d.num ? '#a64d4d' : 'transparent'};">
              <span style="font-size:10px; display:block; opacity:0.8;">${d.sem}</span>
              <strong style="font-size:13px;">${d.num}</strong>
            </div>
          `).join('')}
        </div>

        <h3 style="font-size:14px; font-weight:700; margin-bottom:10px;">Compromissos • Dia ${diaAgendaBib}</h3>
        <div class="planner-list">
          ${bib.pendencias.map(p => `
            <div class="planner-item">
              <strong>${p.titulo}</strong>
              <p>${p.detalhe}</p>
              ${p.horario ? `<small>${p.horario}</small>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}