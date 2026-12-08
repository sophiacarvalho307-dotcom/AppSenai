let abaAtual = 'seguindo';

function renderizarDestaques() {
  const container = document.getElementById('destaquesCarousel');
  container.innerHTML = appData.destaques.map(item => `
    <div class="highlight-card" style="background-image: url('${item.imagem}');">
      <div class="highlight-overlay">
        <span class="highlight-tag">${item.curso}</span>
        <h3 class="highlight-title">${item.titulo}</h3>
      </div>
    </div>
  `).join('');
}

function renderizarFeed() {
  const termo = document.getElementById('searchInput').value.toLowerCase();
  const container = document.getElementById('feedContainer');

  const postsFiltrados = appData.posts.filter(post => {
    const pertenceAba = post.categorias.includes(abaAtual);
    const bateBusca = post.autor.toLowerCase().includes(termo) || post.texto.toLowerCase().includes(termo);
    return pertenceAba && bateBusca;
  });

  container.innerHTML = postsFiltrados.map(post => {
    // Se o post for do usuário logado, usa sempre a foto atual dele
    const fotoAutor = post.ehMeu ? appData.usuarioLogado.avatar : (post.avatar || '');
    return `
      <article class="post-card">
        <div class="post-header">
          ${fotoAutor
            ? `<img src="${fotoAutor}" class="avatar" alt="${post.autor}">`
            : `<div class="avatar"></div>`
          }
          <div class="author-info">
            <h4>${post.autor}</h4>
            <span>${post.subtitulo}</span>
          </div>
        </div>
        <p class="post-caption">${post.texto}</p>
        ${post.imagem ? `<img class="post-image" src="${post.imagem}" alt="Post">` : ''}
        <div class="post-actions">
          <button class="action-btn ${post.curtido ? 'liked' : ''}" onclick="curtirPost(${post.id})">
            <i data-lucide="heart"></i> <span>${post.curtidas}</span>
          </button>
          <button class="action-btn"><i data-lucide="message-circle"></i></button>
          <button class="action-btn"><i data-lucide="send"></i></button>
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

function curtirPost(id) {
  const post = appData.posts.find(p => p.id === id);
  if (post) {
    post.curtido = !post.curtido;
    post.curtidas += post.curtido ? 1 : -1;
    salvarDados();
    renderizarFeed();
  }
}

function mudarTimeline(tipo, botaoClicado) {
  abaAtual = tipo;
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  botaoClicado.classList.add('active');

  const destaques = document.getElementById('destaquesSection');
  if (tipo === 'todos' || tipo === 'unidade') {
    destaques.classList.remove('hidden');
  } else {
    destaques.classList.add('hidden');
  }

  renderizarFeed();
}

function toggleSearch() {
  const wrapper = document.getElementById('searchWrapper');
  const input = document.getElementById('searchInput');
  wrapper.classList.toggle('open');

  if (wrapper.classList.contains('open')) {
    setTimeout(() => input.focus(), 150);
  } else {
    input.value = '';
    renderizarFeed();
  }
}

// Arrastar destaques com mouse no PC
function iniciarArrasteCarrossel() {
  const carousel = document.getElementById('destaquesCarousel');
  let isDown = false, startX, scrollLeft;

  carousel.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - carousel.offsetLeft;
    scrollLeft = carousel.scrollLeft;
  });
  carousel.addEventListener('mouseleave', () => isDown = false);
  carousel.addEventListener('mouseup', () => isDown = false);
  carousel.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carousel.offsetLeft;
    carousel.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
}