// ============================================================================
// DADOS INICIAIS DO PAINEL DO PROFESSOR (GABRIEL JAN LUQUETE)
// ============================================================================
function garantirDadosAdminProfessor() {
  if (!appData.adminProfessor) {
    appData.adminProfessor = {
      nome: 'Gabriel Jan Luquete',
      conexoes: '1000 conexões',
      seguidores: '998 seguidores',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
      capa: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
      avisos: [
        { id: 1, turma: 'Téc. Dev. Sistemas - 2B', titulo: 'Entrega do Protótipo Figma', mensagem: 'Pessoal, lembrem-se de anexar o link navegável do projeto até sexta-feira às 17h.', data: 'Hoje • 08:30', fixado: true },
        { id: 2, turma: 'Téc. Dev. Sistemas - 2B', titulo: 'Aula Prática no Lab B15', mensagem: 'Hoje teremos revisão de HTML, CSS e integração com JavaScript.', data: 'Ontem • 14:15', fixado: false },
        { id: 3, turma: 'Téc. Programação de Jogos', titulo: 'Apresentação de Pitch', mensagem: 'Cada grupo terá 5 minutos para demonstrar a mecânica principal do jogo.', data: '05/12 • 10:00', fixado: false }
      ],
      agendaAulas: [
        { id: 1, dia: 8, hora: '13:00 - 15:00', turma: 'Téc. Dev. Sistemas - 2B', sala: 'Sala B15', assunto: 'Desenvolvimento Web: HTML, CSS & JS', status: 'Em andamento' },
        { id: 2, dia: 8, hora: '15:20 - 17:00', turma: 'Téc. Dev. Sistemas - 2B', sala: 'Lab 03', assunto: 'Mentoria: Projeto Final 2º Semestre', status: 'Confirmada' },
        { id: 3, dia: 10, hora: '13:00 - 17:00', turma: 'Téc. Programação de Jogos', sala: 'Lab 02', assunto: 'Lógica de Programação e Interfaces', status: 'Agendada' },
        { id: 4, dia: 15, hora: '13:00 - 17:00', turma: 'Téc. Dev. Sistemas - 2B', sala: 'Auditório', assunto: 'Banca Avaliadora • Projeto Final', status: 'Agendada' }
      ],
      notasAlunos: [
        { id: 1, aluno: 'Caio Andrade Silva', curso: 'Téc. Dev. Sistemas', atividade: 'Projeto Final 2º Semestre', nota: 9.5, status: 'Avaliado', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' },
        { id: 2, aluno: 'Sophia Mendes Costa', curso: 'Téc. Dev. Sistemas', atividade: 'Projeto Final 2º Semestre', nota: 10.0, status: 'Avaliado', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
        { id: 3, aluno: 'Lucas Ferreira Rocha', curso: 'Téc. Dev. Sistemas', atividade: 'Layout Responsivo HTML/CSS', nota: null, status: 'Pendente', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
        { id: 4, aluno: 'Isabela Santos Lima', curso: 'Téc. Dev. Sistemas', atividade: 'Layout Responsivo HTML/CSS', nota: 8.5, status: 'Avaliado', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' }
      ],
      atividadesProf: [
        { id: 1, titulo: 'Projeto Final 2º Semestre', materia: 'Desenvolvimento de Sistemas', turma: 'Turma 2B', entrega: '15/12/2026', entregues: 28, totalAlunos: 32, status: 'Em progresso' },
        { id: 2, titulo: 'Landing Page Responsiva HTML & CSS', materia: 'Front-End Web', turma: 'Turma 2B', entrega: '02/12/2026', entregues: 32, totalAlunos: 32, status: 'Concluída' },
        { id: 3, titulo: 'Consumo de API e LocalStorage', materia: 'JavaScript Aplicado', turma: 'Turma 2B', entrega: '20/12/2026', entregues: 14, totalAlunos: 32, status: 'Em progresso' }
      ]
    };
  }
}

let abaPerfilProfAtual = 'planner';
let diaAgendaProf = 8;
let filtroNotasProf = 'Todos';
let filtroAtividadesProf = 'Todas';

// ============================================================================
// 1. TELA PRINCIPAL: PERFIL DO PROF (GABRIEL JAN LUQUETE)
// ============================================================================
function abrirAdminProfessor() {
  garantirDadosAdminProfessor();
  renderizarAdminProfessor();
  trocarTela('admin-professor');
}

function mudarAbaPerfilProf(aba) {
  abaPerfilProfAtual = aba;
  renderizarAdminProfessor();
}

function renderizarAdminProfessor() {
  garantirDadosAdminProfessor();
  const container = document.getElementById('conteudoAdminProfessor');
  if (!container) return;

  const prof = appData.adminProfessor;
  const user = appData.usuarioLogado;
  const termo = (document.getElementById('searchAdminProfPosts')?.value || '').toLowerCase();
  const postsFiltrados = appData.posts.filter(p =>
    p.texto.toLowerCase().includes(termo) || p.autor.toLowerCase().includes(termo)
  );

  container.innerHTML = `
    <!-- BANNER DESENVOLVIMENTO DE SISTEMAS HTML & CSS -->
    <div class="profile-banner" style="background-image: url('${prof.capa}');">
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
        <div style="position:absolute; right:16px; bottom:14px; text-align:right; pointer-events:none;">
          <span style="font-size:10px; color:#cbd5e1; display:block;">Desenvolvimento de Sistemas</span>
          <strong style="font-size:15px; letter-spacing:0.5px;">HTML <span style="color:#d96b6b;">&</span> CSS</strong>
        </div>
      </div>
    </div>

    <!-- AVATAR, NOME E CONEXÕES -->
    <div class="profile-header-info">
      <div class="profile-avatar-row">
        <img src="${prof.avatar}" alt="${prof.nome}" class="profile-avatar-lg">
        <button class="icon-btn" title="Editar Perfil" onclick="editarPerfilProfessor()">
          <i data-lucide="pencil" style="width:18px; height:18px;"></i>
        </button>
      </div>

      <h2 class="profile-name">${prof.nome}</h2>
      <p style="font-size:11px; color:#d96b6b; margin-top:4px; font-weight:600;">${prof.conexoes} &nbsp; ${prof.seguidores}</p>
    </div>

    <!-- CARD PLANNER / MENSAGENS -->
    <div class="profile-widget-card">
      <div class="widget-header">
        <div class="widget-tabs">
          <button class="widget-tab ${abaPerfilProfAtual === 'planner' ? 'active' : ''}" onclick="mudarAbaPerfilProf('planner')">Planner</button>
          <button class="widget-tab ${abaPerfilProfAtual === 'mensagens' ? 'active' : ''}" onclick="mudarAbaPerfilProf('mensagens')">Mensagens</button>
        </div>

        ${abaPerfilProfAtual === 'planner' ? `
          <button class="icon-btn" title="Abrir Agenda do Professor" onclick="abrirSubtelaProfessor('agenda')">
            <i data-lucide="calendar" style="width:18px; height:18px;"></i>
          </button>
        ` : `
          <button class="icon-btn" title="Abrir Todas as Mensagens" onclick="abrirTelaExtra('chat')">
            <i data-lucide="message-circle" style="width:18px; height:18px;"></i>
          </button>
        `}
      </div>

      ${abaPerfilProfAtual === 'planner' ? `
        <div class="planner-list">
          <div class="planner-item">
            <div class="planner-item-top">
              <div>
                <strong>Evento Atual - Agenda</strong>
                <p>Aula Sala - B15</p>
                <small>13:00 - 15:00</small>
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

    <!-- SEÇÃO SERVIÇOS (4 CARDS COLORIDOS DO PRINT) -->
    <div style="padding: 4px 16px 16px 16px;">
      <h3 style="font-size:15px; font-weight:700; margin-bottom:10px;">Serviços</h3>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;">
        <div onclick="abrirSubtelaProfessor('avisos')" style="background:#384980; border-radius:14px; padding:14px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:7px;">
          <i data-lucide="megaphone" style="width:22px; height:22px; color:#c7d8ff;"></i>
          <strong style="font-size:11px;">Avisos</strong>
        </div>

        <div onclick="abrirSubtelaProfessor('agenda')" style="background:#9c6b30; border-radius:14px; padding:14px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:7px;">
          <i data-lucide="calendar" style="width:22px; height:22px; color:#ffe6c2;"></i>
          <strong style="font-size:11px;">Agenda</strong>
        </div>

        <div onclick="abrirSubtelaProfessor('notas')" style="background:#8a3b3b; border-radius:14px; padding:14px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:7px;">
          <i data-lucide="bar-chart-2" style="width:22px; height:22px; color:#ffd6d6;"></i>
          <strong style="font-size:11px; line-height:1.15;">Gerenciar<br>Notas</strong>
        </div>

        <div onclick="abrirSubtelaProfessor('atividades')" style="background:#388e8e; border-radius:14px; padding:14px 4px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:7px;">
          <i data-lucide="clipboard-list" style="width:22px; height:22px; color:#d6ffff;"></i>
          <strong style="font-size:11px;">Atividades</strong>
        </div>
      </div>
    </div>

    <!-- BARRA DE PESQUISA DE POSTAGENS -->
    <div class="profile-search-row">
      <div class="search-pill" style="flex:1;">
        <input type="text" id="searchAdminProfPosts" placeholder="Procurar Postagens" value="${termo}" onkeyup="renderizarAdminProfessor()">
        <i data-lucide="search"></i>
      </div>
      <button class="add-post-btn" title="Nova Postagem" onclick="abrirNovoPost()">
        <i data-lucide="plus"></i>
      </button>
    </div>

    <!-- SUAS POSTAGENS (FEED) -->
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
              <button class="action-btn ${post.curtido ? 'liked' : ''}" onclick="curtirPost(${post.id}); renderizarAdminProfessor();">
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

// ============================================================================
// 2. SUBTELAS DO PROFESSOR: AVISOS, AGENDA, GERENCIAR NOTAS E ATIVIDADES
// ============================================================================
function abrirSubtelaProfessor(tipo) {
  garantirDadosAdminProfessor();
  if (tipo === 'avisos') renderizarSubtelaAvisosProf();
  if (tipo === 'agenda') renderizarSubtelaAgendaProf();
  if (tipo === 'notas') renderizarSubtelaNotasProf();
  if (tipo === 'atividades') renderizarSubtelaAtividadesProf();
  trocarTela('admin-professor-sub');
}

function cabecalhoBannerProf(titulo) {
  const prof = appData.adminProfessor;
  return `
    <div class="profile-banner" style="background-image: url('${prof.capa}'); height: 115px;">
      <div class="profile-banner-overlay">
        <div class="profile-top-bar">
          <div style="display:flex; align-items:center; gap:10px;">
            <button class="icon-btn" onclick="abrirAdminProfessor()"><i data-lucide="arrow-left"></i></button>
            <span class="brand-title"><strong>SENAI</strong> <span style="font-weight:300; opacity:0.8;">Connect</span></span>
          </div>
          <button class="icon-btn" onclick="alert('Sem novas notificações.')"><i data-lucide="bell"></i></button>
        </div>
      </div>
    </div>
    <div style="padding: 14px 16px 8px 16px; display:flex; align-items:center; justify-content:space-between;">
      <h2 style="font-size:18px; font-weight:700; border-left:3px solid #d96b6b; padding-left:8px;">${titulo}</h2>
      <button class="icon-btn" onclick="abrirAdminProfessor()" title="Voltar ao Perfil"><i data-lucide="user" style="width:16px;"></i></button>
    </div>
  `;
}

// --- SUBTELA A: AVISOS ---
function renderizarSubtelaAvisosProf() {
  const container = document.getElementById('conteudoAdminProfessorSub');
  const avisos = appData.adminProfessor.avisos;

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerProf('Avisos da Turma')}

      <div style="margin: 8px 16px 16px 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 14px;">
        <strong style="font-size:13px; display:block; margin-bottom:10px;">Publicar Novo Comunicado</strong>
        <input type="text" id="novoAvisoTitulo" placeholder="Título do aviso (ex: Prova Prática)" style="width:100%; padding:9px 12px; margin-bottom:8px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.06); color:white; font-size:12px;">
        <textarea id="novoAvisoTexto" rows="2" placeholder="Escreva a mensagem para os alunos..." style="width:100%; padding:9px 12px; margin-bottom:10px; border-radius:10px; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.06); color:white; font-size:12px; resize:none;"></textarea>
        <button onclick="publicarNovoAvisoProf()" style="width:100%; padding:10px; border-radius:10px; border:none; background:#a64d4d; color:white; font-weight:700; font-size:12px; cursor:pointer;">
          Enviar Aviso
        </button>
      </div>

      <div style="padding: 0 16px; display:flex; flex-direction:column; gap:10px;">
        ${avisos.map(av => `
          <div style="background:rgba(255,255,255,0.05); border:1px solid ${av.fixado ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; border-radius:14px; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size:10px; background:#384980; color:#c7d8ff; padding:2px 8px; border-radius:99px; font-weight:600;">${av.turma}</span>
              <small style="font-size:10px; color:var(--text-muted);">${av.data}</small>
            </div>
            <strong style="font-size:14px; display:block; margin:4px 0;">${av.titulo}</strong>
            <p style="font-size:12px; color:var(--text-muted); line-height:1.4;">${av.mensagem}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  lucide.createIcons();
}

// --- SUBTELA B: AGENDA DO PROFESSOR ---
function renderizarSubtelaAgendaProf() {
  const container = document.getElementById('conteudoAdminProfessorSub');
  const diasComAula = [8, 10, 15, 17, 22];
  const diasMes = Array.from({ length: 31 }, (_, i) => i + 1);
  const aulasDoDia = appData.adminProfessor.agendaAulas.filter(a => a.dia === diaAgendaProf);
  const listaExibida = aulasDoDia.length > 0 ? aulasDoDia : appData.adminProfessor.agendaAulas;

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerProf('Agenda de Aulas')}

      <div style="padding: 6px 16px 16px 16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
          <strong style="font-size:15px;">Dezembro 2026</strong>
          <span style="font-size:11px; background:rgba(255,255,255,0.1); padding:3px 8px; border-radius:6px;">Dia ${diaAgendaProf}</span>
        </div>

        <div style="display:grid; grid-template-columns: repeat(7, 1fr); gap:6px; text-align:center; font-size:11px; margin-bottom:16px;">
          <span style="color:var(--text-muted);">Dom</span><span style="color:var(--text-muted);">Seg</span><span style="color:var(--text-muted);">Ter</span><span style="color:var(--text-muted);">Qua</span><span style="color:var(--text-muted);">Qui</span><span style="color:var(--text-muted);">Sex</span><span style="color:var(--text-muted);">Sáb</span>
          ${diasMes.map(d => {
            const selecionado = d === diaAgendaProf;
            const temAula = diasComAula.includes(d);
            return `
              <div onclick="diaAgendaProf=${d}; renderizarSubtelaAgendaProf();" style="padding:7px 0; border-radius:8px; cursor:pointer; background:${selecionado ? '#a64d4d' : 'rgba(255,255,255,0.04)'}; border:${temAula ? '1px solid #d96b6b' : '1px solid transparent'}; font-weight:${selecionado ? '700' : '400'};">
                ${d}
              </div>
            `;
          }).join('')}
        </div>

        <h3 style="font-size:14px; font-weight:700; margin-bottom:10px;">Cronograma & Salas</h3>
        <div style="display:flex; flex-direction:column; gap:10px;">
          ${listaExibida.map(aula => `
            <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <span style="font-size:11px; font-weight:700; color:#e0a83b;">${aula.hora} •${aula.sala}</span>
                <span style="font-size:10px; background:rgba(166,77,77,0.4); padding:2px 8px; border-radius:99px;">${aula.status}</span>
              </div>
              <strong style="font-size:13px; display:block;">${aula.assunto}</strong>
              <span style="font-size:11px; color:var(--text-muted);">${aula.turma}</span>
            </div>
          `).join('')}
        </div>

        <button onclick="agendarNovaAulaProf()" style="width:100%; margin-top:14px; padding:11px; border-radius:12px; border:none; background:#a64d4d; color:white; font-weight:700; font-size:13px; cursor:pointer;">
          + Agendar Aula / Reserva de Lab
        </button>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// --- SUBTELA C: GERENCIAR NOTAS ---
function renderizarSubtelaNotasProf() {
  const container = document.getElementById('conteudoAdminProfessorSub');
  const termo = (document.getElementById('searchNotasProfInput')?.value || '').toLowerCase();

  const lista = appData.adminProfessor.notasAlunos.filter(n => {
    const bateBusca = n.aluno.toLowerCase().includes(termo) || n.atividade.toLowerCase().includes(termo);
    if (filtroNotasProf === 'Pendentes') return bateBusca && n.status === 'Pendente';
    if (filtroNotasProf === 'Avaliados') return bateBusca && n.status === 'Avaliado';
    return bateBusca;
  });

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerProf('Gerenciar Notas')}

      <div style="padding: 6px 16px 14px 16px;">
        <div class="search-pill" style="margin-bottom:12px;">
          <input type="text" id="searchNotasProfInput" placeholder="Buscar aluno ou atividade" value="${termo}" onkeyup="renderizarSubtelaNotasProf()">
          <i data-lucide="search"></i>
        </div>

        <div style="display:flex; gap:6px; margin-bottom:14px;">
          ${['Todos', 'Pendentes', 'Avaliados'].map(f => `
            <button onclick="filtroNotasProf='${f}'; renderizarSubtelaNotasProf();" style="padding:6px 12px; border-radius:99px; border:none; font-size:11px; font-weight:600; cursor:pointer; background:${filtroNotasProf === f ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; color:white;">
              ${f}
            </button>
          `).join('')}
        </div>

        <div style="display:flex; flex-direction:column; gap:10px;">
          ${lista.map(item => `
            <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
              <div style="display:flex; align-items:center; gap:10px;">
                <img src="${item.avatar}" alt="${item.aluno}" style="width:40px; height:40px; border-radius:50%; object-fit:cover;">
                <div>
                  <strong style="font-size:13px; display:block;">${item.aluno}</strong>
                  <span style="font-size:11px; color:var(--text-muted); display:block;">${item.atividade}</span>
                  <span style="font-size:10px; font-weight:700; color:${item.status === 'Avaliado' ? '#4ade80' : '#fbbf24'};">${item.status}</span>
                </div>
              </div>

              <button onclick="lancarNotaAluno(${item.id})" style="background:${item.nota !== null ? 'rgba(74,222,128,0.18)' : '#a64d4d'}; color:white; border:1px solid ${item.nota !== null ? '#4ade80' : 'transparent'}; padding:7px 12px; border-radius:10px; font-size:12px; font-weight:700; cursor:pointer;">
                ${item.nota !== null ? `Nota: ${item.nota.toFixed(1)}` : 'Lançar Nota'}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// --- SUBTELA D: ATIVIDADES ---
function renderizarSubtelaAtividadesProf() {
  const container = document.getElementById('conteudoAdminProfessorSub');
  const lista = appData.adminProfessor.atividadesProf.filter(a =>
    filtroAtividadesProf === 'Todas' ? true : a.status === filtroAtividadesProf
  );

  container.innerHTML = `
    <div style="padding-bottom: 90px;">
      ${cabecalhoBannerProf('Atividades & Entregas')}

      <div style="padding: 6px 16px 14px 16px;">
        <div style="display:flex; gap:6px; margin-bottom:14px;">
          ${['Todas', 'Em progresso', 'Concluída'].map(st => `
            <button onclick="filtroAtividadesProf='${st}'; renderizarSubtelaAtividadesProf();" style="padding:6px 12px; border-radius:99px; border:none; font-size:11px; font-weight:600; cursor:pointer; background:${filtroAtividadesProf === st ? '#d96b6b' : 'rgba(255,255,255,0.08)'}; color:white;">
              ${st}
            </button>
          `).join('')}
        </div>

        <div style="display:flex; flex-direction:column; gap:12px;">
          ${lista.map(at => {
            const pct = Math.round((at.entregues / at.totalAlunos) * 100);
            return `
              <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                  <span style="font-size:10px; color:#388e8e; font-weight:700;">${at.turma}</span>
                  <span style="font-size:10px; background:rgba(255,255,255,0.1); padding:2px 8px; border-radius:99px;">Entrega: ${at.entrega}</span>
                </div>
                <strong style="font-size:14px; display:block; margin:4px 0;">${at.titulo}</strong>
                <p style="font-size:11px; color:var(--text-muted); margin-bottom:10px;">${at.materia}</p>

                <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
                  <span>Entregas dos alunos</span>
                  <strong>${at.entregues}/${at.totalAlunos} (${pct}%)</strong>
                </div>
                <div style="width:100%; height:7px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden; margin-bottom:10px;">
                  <div style="width:${pct}%; height:100%; background:#4ade80;"></div>
                </div>

                <div style="display:flex; justify-content:flex-end;">
                  <button onclick="abrirSubtelaProfessor('notas')" style="background:#a64d4d; color:white; border:none; padding:6px 12px; border-radius:8px; font-size:11px; font-weight:600; cursor:pointer;">
                    Avaliar Entregas →
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <button onclick="criarNovaAtividadeProf()" style="width:100%; margin-top:16px; padding:12px; border-radius:12px; border:none; background:#a64d4d; color:white; font-weight:700; font-size:13px; cursor:pointer;">
          + Criar Nova Atividade
        </button>
      </div>
    </div>
  `;
  lucide.createIcons();
}

// ============================================================================
// 3. AÇÕES INTERATIVAS DO PROFESSOR
// ============================================================================
function editarPerfilProfessor() {
  const novoNome = prompt('Nome do Professor:', appData.adminProfessor.nome);
  if (novoNome) {
    appData.adminProfessor.nome = novoNome;
    salvarDados();
    renderizarAdminProfessor();
  }
}

function publicarNovoAvisoProf() {
  const titulo = document.getElementById('novoAvisoTitulo')?.value.trim();
  const mensagem = document.getElementById('novoAvisoTexto')?.value.trim();
  if (!titulo || !mensagem) {
    alert('Preencha o título e a mensagem do aviso!');
    return;
  }
  appData.adminProfessor.avisos.unshift({
    id: Date.now(),
    turma: 'Téc. Dev. Sistemas - 2B',
    titulo,
    mensagem,
    data: 'Agora mesmo',
    fixado: false
  });
  salvarDados();
  renderizarSubtelaAvisosProf();
}

function agendarNovaAulaProf() {
  const assunto = prompt('Assunto da aula ou atividade no laboratório:');
  if (!assunto) return;
  const sala = prompt('Sala ou Laboratório (ex: Lab B15):', 'Lab B15');
  appData.adminProfessor.agendaAulas.push({
    id: Date.now(),
    dia: diaAgendaProf,
    hora: '13:00 - 17:00',
    turma: 'Téc. Dev. Sistemas - 2B',
    sala: sala || 'Lab B15',
    assunto,
    status: 'Confirmada'
  });
  salvarDados();
  renderizarSubtelaAgendaProf();
}

function lancarNotaAluno(id) {
  const item = appData.adminProfessor.notasAlunos.find(n => n.id === id);
  if (!item) return;
  const valor = prompt(`Digite a nota de ${item.aluno} (0 a 10):`, item.nota !== null ? item.nota : '9.0');
  if (valor === null) return;
  const num = parseFloat(valor.replace(',', '.'));
  if (!isNaN(num) && num >= 0 && num <= 10) {
    item.nota = num;
    item.status = 'Avaliado';
    salvarDados();
    renderizarSubtelaNotasProf();
  }
}

function criarNovaAtividadeProf() {
  const titulo = prompt('Título da nova atividade:');
  if (!titulo) return;
  const materia = prompt('Disciplina:', 'Desenvolvimento de Sistemas');
  const entrega = prompt('Data de entrega (ex: 22/12/2026):', '22/12/2026');
  appData.adminProfessor.atividadesProf.unshift({
    id: Date.now(),
    titulo,
    materia: materia || 'Desenvolvimento de Sistemas',
    turma: 'Turma 2B',
    entrega: entrega || '22/12/2026',
    entregues: 0,
    totalAlunos: 32,
    status: 'Em progresso'
  });
  salvarDados();
  renderizarSubtelaAtividadesProf();
}