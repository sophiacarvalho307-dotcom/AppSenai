// ============================================================================
// DADOS INICIAIS EXCLUSIVOS DO PAINEL ADMIN DA CANTINA (FIEL AO FIGMA)
// ============================================================================
function garantirDadosAdminCantina() {
  if (!appData.adminCantina) {
    appData.adminCantina = {
      nome: 'Ana Luiza freitas',
      slogan: 'Sua cantina em um só lugar',
      avatar: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=200&q=80',
      capa: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      ilustracaoCantina: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80',
      cardapio: [
        // LANCHES
        { id: 101, categoria: 'Lanches', nome: 'Pão na chapa', descricao: 'Pão quentinho, dourado e crocante, preparado na hora.', preco: 'R$ 10,00', imagem: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80', destaqueHoje: true },
        { id: 102, categoria: 'Lanches', nome: 'Sanduíche Caprese', descricao: 'Pão macio com frango grelhado, queijo, tomate, alface e molho cremoso.', preco: 'R$ 14,90', imagem: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80', destaqueHoje: true },
        { id: 103, categoria: 'Lanches', nome: 'Pão de queijo', descricao: 'Pão de queijo quentinho, dourado por fora, macio por dentro.', preco: 'R$ 6,00', imagem: 'https://images.unsplash.com/photo-1598142982901-df6cec10ae35?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 104, categoria: 'Lanches', nome: 'Enroladinho misto', descricao: 'Massa fofinha recheada com presunto e queijo derretido.', preco: 'R$ 12,00', imagem: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 105, categoria: 'Lanches', nome: 'Coxinha de Frango', descricao: 'Massa crocante com recheio cremoso de frango desfiado.', preco: 'R$ 8,00', imagem: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 106, categoria: 'Lanches', nome: 'Tapioca de Ovo', descricao: 'Tapioca macia recheada com ovos mexidos e temperos.', preco: 'R$ 17,00', imagem: 'https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        // BEBIDAS
        { id: 201, categoria: 'Bebidas', nome: 'Suco natural', descricao: 'Suco natural da fruta geladinho e refrescante.', preco: 'R$ 5,00', imagem: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=300&q=80', destaqueHoje: true },
        { id: 202, categoria: 'Bebidas', nome: 'Coca-Cola 350ml', descricao: 'Refrigerante gelado, sabor original e refrescante.', preco: 'R$ 10,00', imagem: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 203, categoria: 'Bebidas', nome: 'Fanta Laranja 350ml', descricao: 'Refrigerante gelado, doce e refrescante sabor laranja.', preco: 'R$ 10,00', imagem: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 204, categoria: 'Bebidas', nome: 'Café Expresso', descricao: 'Café preto quente servido na xícara com pires.', preco: 'R$ 6,50', imagem: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        // ALMOÇO
        { id: 301, categoria: 'Almoço', nome: 'Prato Feito de Bife Acebolado', descricao: 'Bife acebolado acompanhado de arroz soltinho, feijão, batata frita e salada.', preco: 'R$ 28,00', imagem: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 302, categoria: 'Almoço', nome: 'Parmegiana de Frango Completo', descricao: 'Filé de frango empanado com queijo e molho de tomate, arroz e fritas.', preco: 'R$ 30,00', imagem: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 303, categoria: 'Almoço', nome: 'Strogonoff de Frango', descricao: 'Suculento strogonoff de frango acompanhado de arroz branco e batata palha.', preco: 'R$ 29,00', imagem: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        // SOBREMESA
        { id: 401, categoria: 'Sobremesa', nome: 'Bolo de Cenoura com Chocolate', descricao: 'Delicioso bolo de cenoura bem fofinho, coberto com brigadeiro.', preco: 'R$ 12,00', imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80', destaqueHoje: false },
        { id: 402, categoria: 'Sobremesa', nome: 'Pudim', descricao: 'Tradicional e cremoso pudim de leite com calda de caramelo.', preco: 'R$ 15,00', imagem: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=300&q=80', destaqueHoje: false }
      ],
      pedidos: [
        { id: 1, cliente: 'Aluna Sophia', numero: '01', itens: '3x Pães Franceses, 1x Café com Leite', horario: '08:45', status: 'Aguardando', historico: false },
        { id: 2, cliente: 'Aluno Thiago', numero: '02', itens: '2x Sanduíche Caprese, 1x Suco Natural', horario: '09:15', status: 'Em preparo', historico: false },
        { id: 3, cliente: 'Aluna Isabela', numero: '03', itens: '1x Fatia de bolo de cenoura, 1x Suco Natural', horario: '09:20', status: 'Pronto para Retirada', historico: false },
        { id: 4, cliente: 'Aluna Nicole', numero: '04', itens: '2x Pão na Chapa, 1x Café', horario: '09:40', status: 'Aguardando', historico: false },
        { id: 5, cliente: 'Aluno Samuel', numero: '05', itens: '2x Misto-Quente, 1x Cappuccino', horario: '10:00', status: 'Em preparo', historico: false }
      ],
      estoque: [
        { id: 1, nome: 'Pão Francês: 50 unidades', qtd: 5, minimo: 10, imagem: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=200&q=80' },
        { id: 2, nome: 'Feijão : 1 kg', qtd: 0, minimo: 5, imagem: 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?auto=format&fit=crop&w=200&q=80' },
        { id: 3, nome: 'Queijo: 2 kg', qtd: 0, minimo: 4, imagem: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=200&q=80' },
        { id: 4, nome: 'Batata Frita: 2 kg', qtd: 0, minimo: 4, imagem: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=200&q=80' },
        { id: 5, nome: 'Suco de Laranja: 5L', qtd: 3, minimo: 5, imagem: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=200&q=80' }
      ],
      agendaPedidos: [
        { id: 1, hora: '08:00', turno: 'MANHÃ', cliente: 'Aluna Centina', resumo: '1x Pão na Chapa, 1x Suco Natural', status: 'Confirmado', tipo: 'Retirada' },
        { id: 2, hora: '09:00', turno: 'MANHÃ', cliente: 'Ana Oliveira', resumo: '1x Café com Leite, 1x Tapioca de Ovo', status: 'Confirmado', tipo: 'Balcão' },
        { id: 3, hora: '10:00', turno: 'MANHÃ', cliente: 'Turma 2B', resumo: '15x Pão na Chapa, 10x Suco', status: 'Confirmado', tipo: 'Retirada' },
        { id: 4, hora: '11:40', turno: 'MANHÃ', cliente: 'Prof. Carlos', resumo: '2x Sanduíche Caprese', status: 'Confirmado', tipo: 'Balcão' },
        { id: 5, hora: '12:00', turno: 'TARDE', cliente: 'Turma 3A', resumo: '10x Tapioca de Ovo', status: 'Pendente', tipo: 'Retirada' },
        { id: 6, hora: '12:30', turno: 'TARDE', cliente: 'Equipe da Secretaria', resumo: '6x Coxinha de Frango, 6x Suco', status: 'Pendente', tipo: 'Retirada' }
      ]
    };
  }
}

let abaPerfilCantinaAtual = 'planner';
let abaCardapioCantina = 'Lanches';
let abaPedidosCantina = 'andamento';
let diaAgendaCantina = 8;

// ============================================================================
// 1. TELA PRINCIPAL DO PERFIL ADMIN CANTINA (FIGMA + PLANNER/MENSAGENS)
// ============================================================================
function abrirAdminCantina() {
  garantirDadosAdminCantina();
  renderizarAdminCantina();
  trocarTela('admin-cantina');
}

function mudarAbaPerfilCantina(aba) {
  abaPerfilCantinaAtual = aba;
  renderizarAdminCantina();
}

function renderizarAdminCantina() {
  garantirDadosAdminCantina();
  const container = document.getElementById('conteudoAdminCantina');
  if (!container) return;

  const adm = appData.adminCantina;
  const user = appData.usuarioLogado;
  const cantAberta = appData.cantina.aberta;
  const comidasHoje = adm.cardapio.filter(c => c.destaqueHoje);

  const termo = (document.getElementById('searchAdminCantinaPosts')?.value || '').toLowerCase();
  const postsFiltrados = appData.posts.filter(p =>
    p.texto.toLowerCase().includes(termo) || p.autor.toLowerCase().includes(termo)
  );

  container.innerHTML = `
    <!-- BANNER SUPERIOR -->
    <div class="profile-banner" style="background-image: url('${adm.capa}');">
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

    <!-- AVATAR, NOME E SLOGAN -->
    <div class="profile-header-info">
      <div class="profile-avatar-row">
        <img src="${adm.avatar}" alt="${adm.nome}" class="profile-avatar-lg">
        <button class="icon-btn" title="Editar Perfil" onclick="editarPerfilCantina()">
          <i data-lucide="pencil" style="width:18px; height:18px;"></i>
        </button>
      </div>

      <h2 class="profile-name">${adm.nome}</h2>
      <p style="font-size:13px; color:#d96b6b; font-weight:600; margin-top:2px;">${adm.slogan}</p>
    </div>

    <!-- CARD CANTINA DA ESCOLA (Ilustração + Aberta agora + Editar perfil) -->
    <div style="margin: 14px 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 14px; display: flex; align-items: center; gap: 14px;">
      <img src="${adm.ilustracaoCantina}" alt="Cantina" style="width: 115px; height: 85px; object-fit: cover; border-radius: 12px;">
      <div style="flex:1;">
        <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 4px;">Cantina da escola</h3>
        <div onclick="alternarStatusCantinaFigma()" style="cursor:pointer; display:inline-flex; align-items:center; gap:6px; font-size:12px; color:${cantAberta ? '#4ade80' : '#f87171'}; margin-bottom:10px;">
          <span>● ${cantAberta ? 'Aberta agora' : 'Fechada agora'}</span>
        </div>
        <button onclick="editarPerfilCantina()" style="display:flex; align-items:center; justify-content:center; gap:6px; width:100%; padding:7px 12px; border-radius:8px; border:none; background:#a64d4d; color:white; font-size:12px; font-weight:600; cursor:pointer;">
          <i data-lucide="pencil" style="width:13px; height:13px;"></i> Editar perfil
        </button>
      </div>
    </div>

    <!-- CARD PLANNER / MENSAGENS (Mesmo widget do perfil do aluno) -->
    <div class="profile-widget-card">
      <div class="widget-header">
        <div class="widget-tabs">
          <button class="widget-tab ${abaPerfilCantinaAtual === 'planner' ? 'active' : ''}" onclick="mudarAbaPerfilCantina('planner')">Planner</button>
          <button class="widget-tab ${abaPerfilCantinaAtual === 'mensagens' ? 'active' : ''}" onclick="mudarAbaPerfilCantina('mensagens')">Mensagens</button>
        </div>

        ${abaPerfilCantinaAtual === 'planner' ? `
          <button class="icon-btn" title="Abrir Agenda da Cantina" onclick="abrirSubtelaCantina('agenda')">
            <i data-lucide="calendar" style="width:18px; height:18px;"></i>
          </button>
        ` : `
          <button class="icon-btn" title="Abrir Todas as Mensagens" onclick="abrirTelaExtra('chat')">
            <i data-lucide="message-circle" style="width:18px; height:18px;"></i>
          </button>
        `}
      </div>

      ${abaPerfilCantinaAtual === 'planner' ? `
        <div class="planner-list">
          <div class="planner-item">
            <div class="planner-item-top">
              <div>
                <strong>Turno Atual • Atendimento</strong>
                <p>Intervalo Manhã / Tarde</p>
                <small>09:30 - 15:30</small>
              </div>
              <span class="badge-sala">${cantAberta ? 'balcão ativo ✓' : 'em preparo'}</span>
            </div>
          </div>
          <div class="planner-item">
            <strong>Próxima Encomenda Agendada</strong>
            <p>${adm.agendaPedidos[0]?.cliente || 'Turma 2B'} • ${adm.agendaPedidos[0]?.resumo || '15x Pão na Chapa'}</p>
            <small>${adm.agendaPedidos[0]?.hora || '10:00'}</small>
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

    <!-- 4 ATALHOS COLORIDOS (Cardápio, Pedidos, Agenda, Estoque) -->
    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; padding: 4px 16px 16px 16px;">
      <div onclick="abrirSubtelaCantina('cardapio')" style="background:#3d2442; border-radius:14px; padding:12px 6px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:6px;">
        <i data-lucide="book-open" style="width:22px; height:22px; color:#e0aaff;"></i>
        <span style="font-size:11px; font-weight:600;">Cardápio</span>
      </div>

      <div onclick="abrirSubtelaCantina('pedidos')" style="background:#8a3b3b; border-radius:14px; padding:12px 6px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:6px;">
        <i data-lucide="shopping-bag" style="width:22px; height:22px; color:#ffd6d6;"></i>
        <span style="font-size:11px; font-weight:600;">Pedidos</span>
      </div>

      <div onclick="abrirSubtelaCantina('agenda')" style="background:#bfa136; border-radius:14px; padding:12px 6px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:6px;">
        <i data-lucide="calendar" style="width:22px; height:22px; color:#fff8d6;"></i>
        <span style="font-size:11px; font-weight:600;">Agenda</span>
      </div>

      <div onclick="abrirSubtelaCantina('estoque')" style="background:#388e8e; border-radius:14px; padding:12px 6px; text-align:center; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:6px;">
        <i data-lucide="package" style="width:22px; height:22px; color:#d6ffff;"></i>
        <span style="font-size:11px; font-weight:600;">Estoque</span>
      </div>
    </div>

    <!-- BLOCO COMIDAS DE HOJE (+ Adicionar comidas) -->
    <div style="margin: 0 16px 18px 16px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <i data-lucide="chef-hat" style="width:18px; height:18px; color:#e0a83b;"></i>
          <strong style="font-size:14px;">Comidas de hoje</strong>
        </div>
        <button onclick="abrirModalNovoItemCantina(true)" style="background:#a64d4d; color:white; border:none; padding:6px 10px; border-radius:8px; font-size:11px; font-weight:600; cursor:pointer;">
          + Adicionar comidas
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:10px;">
        ${comidasHoje.map(item => `
          <div style="display:flex; align-items:center; justify-content:space-between; padding-bottom:8px; border-bottom:1px solid rgba(255,255,255,0.07);">
            <div style="display:flex; align-items:center; gap:10px;">
              <img src="${item.imagem}" alt="${item.nome}" style="width:52px; height:38px; object-fit:cover; border-radius:8px;">
              <div>
                <strong style="font-size:13px; display:block;">${item.nome}</strong>
                <span style="font-size:11px; color:var(--text-muted);">${item.preco}</span>
              </div>
            </div>
            <button class="icon-btn" onclick="editarPrecoComidaHoje(${item.id})" title="Editar item">
              <i data-lucide="pencil" style="width:15px; height:15px;"></i>
            </button>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- BARRA DE PESQUISA DE POSTAGENS -->
    <div class="profile-search-row">
      <div class="search-pill" style="flex:1;">
        <input type="text" id="searchAdminCantinaPosts" placeholder="Procurar Postagens" value="${termo}" onkeyup="renderizarAdminCantina()">
        <i data-lucide="search"></i>
      </div>
      <button class="add-post-btn" title="Nova Postagem" onclick="abrirNovoPost()">
        <i data-lucide="plus"></i>
      </button>
    </div>

    <!-- FEED DE POSTAGENS -->
    <div class="profile-section">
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
              <button class="action-btn ${post.curtido ? 'liked' : ''}" onclick="curtirPost(${post.id}); renderizarAdminCantina();">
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
// 2. SUBTELAS DO FIGMA: CARDÁPIO, PEDIDOS, ESTOQUE E AGENDA
// ============================================================================
function abrirSubtelaCantina(tipo) {
  garantirDadosAdminCantina();
  if (tipo === 'cardapio') renderizarSubtelaCardapio();
  if (tipo === 'pedidos') renderizarSubtelaPedidos();
  if (tipo === 'estoque') renderizarSubtelaEstoque();
  if (tipo === 'agenda') renderizarSubtelaAgendaCantina();
  trocarTela('admin-cantina-sub');
}

// --- SUBTELA A: CARDÁPIO ---
function renderizarSubtelaCardapio() {
  const container = document.getElementById('conteudoAdminCantinaSub');
  const categorias = ['Lanches', 'Bebidas', 'Almoço', 'Sobremesa'];
  const itens = appData.adminCantina.cardapio.filter(i => i.categoria === abaCardapioCantina);

  container.innerHTML = `
    <div style="padding: 18px 16px 90px 16px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:16px;">
        <button class="icon-btn" onclick="abrirAdminCantina()" style="background:rgba(255,255,255,0.1); padding:8px; border-radius:50%;">
          <i data-lucide="arrow-left" style="width:18px; height:18px;"></i>
        </button>
        <h2 style="font-size:19px; font-weight:700;">Cardápio</h2>
        <button onclick="abrirModalNovoItemCantina(false)" style="background:#a64d4d; color:white; border:none; padding:6px 10px; border-radius:8px; font-size:11px; font-weight:600; cursor:pointer;">+ Novo</button>
      </div>

      <div style="display:flex; gap:6px; margin-bottom:16px; overflow-x:auto;">
        ${categorias.map(cat => `
          <button onclick="abaCardapioCantina='${cat}'; renderizarSubtelaCardapio();" style="flex:1; padding:8px 10px; border-radius:10px; border:none; font-size:12px; font-weight:600; cursor:pointer; background:${abaCardapioCantina === cat ? '#a64d4d' : 'rgba(255,255,255,0.08)'}; color:white;">
            ${cat}
          </button>
        `).join('')}
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${itens.map(item => `
          <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:10px; display:flex; gap:12px; align-items:center;">
            <img src="${item.imagem}" alt="${item.nome}" style="width:82px; height:72px; object-fit:cover; border-radius:10px;">
            <div style="flex:1;">
              <strong style="font-size:14px; display:block; margin-bottom:2px;">${item.nome}</strong>
              <p style="font-size:11px; color:var(--text-muted); line-height:1.3; margin-bottom:8px;">${item.descricao}</p>
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span style="font-size:13px; font-weight:700;">${item.preco}</span>
                <button onclick="alternarDestaqueHoje(${item.id})" style="background:${item.destaqueHoje ? '#4ade80' : '#a64d4d'}; color:${item.destaqueHoje ? '#000' : '#fff'}; border:none; padding:5px 10px; border-radius:8px; font-size:11px; font-weight:700; cursor:pointer;">
                  ${item.destaqueHoje ? '✓ Em Hoje' : '+ Adicionar'}
                </button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  lucide.createIcons();
}

// --- SUBTELA B: PEDIDOS ---
function renderizarSubtelaPedidos() {
  const container = document.getElementById('conteudoAdminCantinaSub');
  const lista = appData.adminCantina.pedidos.filter(p => abaPedidosCantina === 'historico' ? p.historico : !p.historico);

  const corBadge = (status) => {
    if (status === 'Aguardando') return '#2e7d32';
    if (status === 'Em preparo') return '#bfa136';
    return '#388e3c';
  };

  container.innerHTML = `
    <div style="padding: 18px 16px 90px 16px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:16px;">
        <button class="icon-btn" onclick="abrirAdminCantina()" style="background:rgba(255,255,255,0.1); padding:8px; border-radius:50%;">
          <i data-lucide="arrow-left" style="width:18px; height:18px;"></i>
        </button>
        <h2 style="font-size:20px; font-weight:700;">Pedidos</h2>
        <div style="width:32px;"></div>
      </div>

      <div style="display:flex; border-bottom:1px solid rgba(255,255,255,0.1); margin-bottom:16px;">
        <button onclick="abaPedidosCantina='andamento'; renderizarSubtelaPedidos();" style="flex:1; padding:10px; background:none; border:none; border-bottom:2px solid ${abaPedidosCantina === 'andamento' ? '#d96b6b' : 'transparent'}; color:${abaPedidosCantina === 'andamento' ? '#d96b6b' : 'var(--text-muted)'}; font-weight:700; cursor:pointer;">
          Em andamento
        </button>
        <button onclick="abaPedidosCantina='historico'; renderizarSubtelaPedidos();" style="flex:1; padding:10px; background:none; border:none; border-bottom:2px solid ${abaPedidosCantina === 'historico' ? '#d96b6b' : 'transparent'}; color:${abaPedidosCantina === 'historico' ? '#d96b6b' : 'var(--text-muted)'}; font-weight:700; cursor:pointer;">
          Histórico
        </button>
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${lista.map(p => `
          <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <strong style="font-size:14px;">${p.cliente}</strong>
              <span style="background:${corBadge(p.status)}; color:white; padding:3px 10px; border-radius:99px; font-size:10px; font-weight:700;">${p.status}</span>
            </div>
            <span style="font-size:10px; color:var(--text-muted); display:block; margin-bottom:6px;">Pedido Número: ${p.numero}</span>
            <p style="font-size:12px; margin-bottom:8px;">${p.itens}</p>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <small style="color:var(--text-muted); font-size:11px;">Horário: ${p.horario}</small>
              ${!p.historico ? `
                <button onclick="avancarStatusPedido(${p.id})" style="background:#a64d4d; color:white; border:none; padding:5px 12px; border-radius:8px; font-size:11px; font-weight:600; cursor:pointer;">
                  Avançar Etapa →
                </button>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  lucide.createIcons();
}

// --- SUBTELA C: ESTOQUE ---
function renderizarSubtelaEstoque() {
  const container = document.getElementById('conteudoAdminCantinaSub');
  const termo = (document.getElementById('searchEstoqueInput')?.value || '').toLowerCase();
  const itens = appData.adminCantina.estoque.filter(e => e.nome.toLowerCase().includes(termo));

  container.innerHTML = `
    <div style="padding: 18px 16px 90px 16px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <button class="icon-btn" onclick="abrirAdminCantina()" style="background:rgba(255,255,255,0.1); padding:8px; border-radius:50%;">
          <i data-lucide="arrow-left" style="width:18px; height:18px;"></i>
        </button>
        <h2 style="font-size:19px; font-weight:700;">Estoque</h2>
        <div style="width:32px;"></div>
      </div>

      <div class="search-pill" style="margin-bottom:16px;">
        <i data-lucide="search"></i>
        <input type="text" id="searchEstoqueInput" placeholder="Busca" value="${termo}" onkeyup="renderizarSubtelaEstoque()">
      </div>

      <div style="display:flex; flex-direction:column; gap:12px;">
        ${itens.map(item => `
          <div style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:12px;">
            <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
              <img src="${item.imagem}" alt="${item.nome}" style="width:68px; height:58px; object-fit:cover; border-radius:10px;">
              <div>
                <strong style="font-size:14px; display:block; margin-bottom:4px;">${item.nome}</strong>
                ${item.qtd < item.minimo ? `
                  <span style="display:inline-flex; align-items:center; gap:4px; background:rgba(220,38,38,0.2); border:1px solid #f87171; color:#fca5a5; padding:2px 8px; border-radius:6px; font-size:11px;">
                    ⚠ Baixo
                  </span>
                ` : `<span style="font-size:11px; color:#4ade80;">✓ Nível normal</span>`}
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid rgba(255,255,255,0.07); padding-top:8px;">
              <span style="font-size:13px; font-weight:600;">Quantidade: ${item.qtd}</span>
              <div style="display:flex; gap:6px;">
                <button onclick="alterarQtdEstoque(${item.id}, 1)" style="width:30px; height:26px; border-radius:6px; border:none; background:#a64d4d; color:white; font-weight:bold; cursor:pointer;">+</button>
                <button onclick="alterarQtdEstoque(${item.id}, -1)" style="width:30px; height:26px; border-radius:6px; border:none; background:#a64d4d; color:white; font-weight:bold; cursor:pointer;">-</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  lucide.createIcons();
}

// --- SUBTELA D: AGENDA ---
function renderizarSubtelaAgendaCantina() {
  const container = document.getElementById('conteudoAdminCantinaSub');
  const diasComPedido = [3, 8, 12, 15, 19, 24];
  const diasMes = Array.from({ length: 31 }, (_, i) => i + 1);

  container.innerHTML = `
    <div style="padding: 18px 16px 90px 16px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
        <button class="icon-btn" onclick="abrirAdminCantina()">
          <i data-lucide="chevron-left" style="width:22px; height:22px;"></i>
        </button>
        <h2 style="font-size:19px; font-weight:700;">Agenda</h2>
        <i data-lucide="calendar" style="width:20px; height:20px;"></i>
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <strong style="font-size:16px;">Dezembro 2026</strong>
        <span style="font-size:11px; background:rgba(255,255,255,0.1); padding:3px 8px; border-radius:6px;">Hoje</span>
      </div>

      <div style="display:grid; grid-template-columns: repeat(7, 1fr); gap:6px; text-align:center; font-size:11px; margin-bottom:16px;">
        <span style="color:var(--text-muted);">Dom</span><span style="color:var(--text-muted);">Seg</span><span style="color:var(--text-muted);">Ter</span><span style="color:var(--text-muted);">Qua</span><span style="color:var(--text-muted);">Qui</span><span style="color:var(--text-muted);">Sex</span><span style="color:var(--text-muted);">Sáb</span>
        ${diasMes.map(d => {
          const selecionado = d === diaAgendaCantina;
          const temPedido = diasComPedido.includes(d);
          return `
            <div onclick="diaAgendaCantina=${d}; renderizarSubtelaAgendaCantina();" style="padding:7px 0; border-radius:8px; cursor:pointer; background:${selecionado ? '#a64d4d' : 'rgba(255,255,255,0.04)'}; border:${temPedido ? '1px solid #d96b6b' : '1px solid transparent'}; font-weight:${selecionado ? '700' : '400'};">
              ${d}
            </div>
          `;
        }).join('')}
      </div>

      <h3 style="font-size:14px; margin-bottom:10px;">Pedidos agendados • Dia ${diaAgendaCantina}/12</h3>
      <div style="display:flex; flex-direction:column; gap:10px;">
        ${appData.adminCantina.agendaPedidos.map(ag => `
          <div style="display:flex; gap:10px; align-items:flex-start;">
            <span style="font-size:11px; color:var(--text-muted); width:38px; padding-top:10px;">${ag.hora}</span>
            <div style="flex:1; background:${ag.status === 'Confirmado' ? 'rgba(166,77,77,0.35)' : 'rgba(255,255,255,0.06)'}; border-radius:12px; padding:10px 12px;">
              <strong style="font-size:13px; display:block;">${ag.cliente}</strong>
              <p style="font-size:11px; color:var(--text-muted); margin:2px 0 6px 0;">${ag.resumo}</p>
              <div style="display:flex; gap:6px;">
                <span style="font-size:10px; background:rgba(0,0,0,0.3); padding:2px 8px; border-radius:6px;">${ag.status}</span>
                <span style="font-size:10px; background:rgba(0,0,0,0.3); padding:2px 8px; border-radius:6px;">${ag.tipo}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <button onclick="agendarNovoPedidoCantina()" style="width:100%; margin-top:16px; padding:12px; border-radius:12px; border:none; background:#a64d4d; color:white; font-weight:700; cursor:pointer;">
        + Agendar Pedido
      </button>
    </div>
  `;
  lucide.createIcons();
}

// ============================================================================
// 3. AÇÕES INTERATIVAS
// ============================================================================
function alternarStatusCantinaFigma() {
  appData.cantina.aberta = !appData.cantina.aberta;
  salvarDados();
  renderizarAdminCantina();
  if (typeof renderizarCantina === 'function') renderizarCantina();
}

function editarPerfilCantina() {
  const novoNome = prompt('Nome da responsável pela Cantina:', appData.adminCantina.nome);
  if (novoNome) appData.adminCantina.nome = novoNome;
  const novoSlogan = prompt('Slogan da Cantina:', appData.adminCantina.slogan);
  if (novoSlogan) appData.adminCantina.slogan = novoSlogan;
  salvarDados();
  renderizarAdminCantina();
}

function editarPrecoComidaHoje(id) {
  const item = appData.adminCantina.cardapio.find(i => i.id === id);
  if (!item) return;
  const novoPreco = prompt(`Novo preço para ${item.nome}:`, item.preco);
  if (novoPreco) {
    item.preco = novoPreco;
    salvarDados();
    renderizarAdminCantina();
  }
}

function alternarDestaqueHoje(id) {
  const item = appData.adminCantina.cardapio.find(i => i.id === id);
  if (!item) return;
  item.destaqueHoje = !item.destaqueHoje;
  salvarDados();
  renderizarSubtelaCardapio();
}

function avancarStatusPedido(id) {
  const p = appData.adminCantina.pedidos.find(x => x.id === id);
  if (!p) return;
  if (p.status === 'Aguardando') p.status = 'Em preparo';
  else if (p.status === 'Em preparo') p.status = 'Pronto para Retirada';
  else p.historico = true;
  salvarDados();
  renderizarSubtelaPedidos();
}

function alterarQtdEstoque(id, delta) {
  const item = appData.adminCantina.estoque.find(e => e.id === id);
  if (!item) return;
  item.qtd = Math.max(0, item.qtd + delta);
  salvarDados();
  renderizarSubtelaEstoque();
}

function agendarNovoPedidoCantina() {
  const cliente = prompt('Nome do aluno ou turma (ex: Turma 1A):');
  if (!cliente) return;
  const resumo = prompt('Itens do pedido (ex: 10x Coxinha, 10x Suco):', '5x Pão na Chapa');
  appData.adminCantina.agendaPedidos.push({
    id: Date.now(),
    hora: '14:30',
    turno: 'TARDE',
    cliente,
    resumo: resumo || 'Pedido agendado',
    status: 'Confirmado',
    tipo: 'Retirada'
  });
  salvarDados();
  renderizarSubtelaAgendaCantina();
}

function abrirModalNovoItemCantina(destaqueHoje) {
  const nome = prompt('Nome do prato ou lanche:');
  if (!nome) return;
  const preco = prompt('Preço (ex: R$ 10,00):', 'R$ 10,00');
  const desc = prompt('Descrição rápida:', 'Preparado na hora na cantina.');
  appData.adminCantina.cardapio.unshift({
    id: Date.now(),
    categoria: abaCardapioCantina,
    nome,
    descricao: desc || '',
    preco: preco || 'R$ 10,00',
    imagem: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=300&q=80',
    destaqueHoje: destaqueHoje
  });
  salvarDados();
  renderizarAdminCantina();
  if (document.getElementById('tela-admin-cantina-sub').classList.contains('ativa')) {
    renderizarSubtelaCardapio();
  }
}