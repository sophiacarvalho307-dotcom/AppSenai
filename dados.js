const DADOS_INICIAIS = {
  usuarioLogado: {
    tipo: "aluno",
    nome: "Caio Andrade Silva",
    cargo: "Técnico em Desenvolvimento de Sistemas",
    bio: "Desenvolvendo soluções IoT e apps no SENAI 🚀",
    unidade: "Unidade Brás",
    matricula: "#202689",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    capa: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    conexoes: 309,
    seguidores: 327,
    mensagens: [
      {
        remetente: "Silvinha123_",
        texto: "Posso te entregar hoje?",
        tempo: "1 min atrás",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
      },
      {
        remetente: "Gabriela",
        texto: "Vamos sair hoje?",
        tempo: "00:30",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
      }
    ]
  },
  destaques: [
    {
      curso: "Desenvolvimento de Jogos",
      titulo: "Sistema de coleta de dados",
      imagem: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
    },
    {
      curso: "Automação Industrial",
      titulo: "Braço robótico com visão computacional",
      imagem: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80"
    },
    {
      curso: "Internet das Coisas (IoT)",
      titulo: "Monitoramento inteligente de energia",
      imagem: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
    }
  ],
  posts: [
    {
      id: 1,
      autor: "Ratinho",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      subtitulo: "Gerente • Unidade Brás",
      texto: "Real ou feiki? Notícia inédita super confiável verídica sobre o projeto integrador da turma!",
      imagem: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
      categorias: ["seguindo", "todos", "unidade"],
      curtido: false,
      curtidas: 14
    },
    {
      id: 2,
      autor: "Coordenação Pedagógica",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
      subtitulo: "SENAI Nacional",
      texto: "Inscrições abertas para o Grand Prix de Inovação SENAI. Monte sua equipe e inscreva seu projeto!",
      imagem: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      categorias: ["todos"],
      curtido: false,
      curtidas: 32
    },
    {
      id: 3,
      autor: "Laboratório Maker",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
      subtitulo: "Unidade Brás",
      texto: "Novas impressoras 3D liberadas para agendamento dos grupos de TCC nesta semana.",
      imagem: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80",
      categorias: ["seguindo", "todos", "unidade"],
      curtido: false,
      curtidas: 9
    }
  ],
biblioteca: {
    aberta: true,
    registrosPresenca: [],
    livros: [
      {
        id: 1,
        titulo: "Duna",
        autor: "Frank Herbert",
        genero: "Ficção Científica",
        paginas: "680",
        sinopse: "No planeta desértico de Arrakis, única fonte da substância mais valiosa do universo, o jovem Paul Atreides precisa sobreviver a uma traição e liderar uma rebelião épica.",
        nota: 4.5,
        capa: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80",
        agendado: false,
        favorito: false,
        avaliacoes: [
          { usuario: "Lucas R.", nota: 5, tempo: "Há 3 dias", comentario: "Leitura obrigatória, a construção de mundo é absurda!" }
        ]
      },
      {
        id: 2,
        titulo: "A paciente silenciosa",
        autor: "Alex Michaelides",
        genero: "Suspense",
        paginas: "364",
        sinopse: "Após matar o marido e nunca mais dizer uma palavra, uma pintora famosa desperta a obsessão de um terapeuta determinado a fazê-la revelar a verdade.",
        nota: 4.8,
        capa: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80",
        agendado: false,
        favorito: false,
        avaliacoes: [
          { usuario: "Mariana S.", nota: 5, tempo: "Há 2 dias", comentario: "O final me deixou sem palavras, li em dois dias." }
        ]
      },
      {
        id: 3,
        titulo: "O homem de Giz",
        autor: "C. J. Tudor",
        genero: "Mistério",
        paginas: "272",
        sinopse: "Em 1986, Eddie e seus amigos usavam desenhos de giz para trocar segredos, até que um desenho misterioso os leva a um corpo na floresta.",
        nota: 4.2,
        capa: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80",
        agendado: false,
        favorito: false,
        avaliacoes: [
          { usuario: "Ana C.", nota: 4, tempo: "Há 5 dias", comentario: "Clima muito bom de suspense o livro todo." }
        ]
      }
    ]
  },
  cantina: {
    aberta: true, // Mude para false para ver "Ainda não é o seu intervalo..."
    lanches: [
      {
        id: 1,
        nome: "Salada Mediterrânea",
        descricao: "Mix de folhas frescas, tomate cereja, pepino, azeitonas pretas, queijo feta e um toque de azeite.",
        preco: "R$ 16,90",
        imagem: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
        selos: ["Sem glúten", "Vegetariano"],
        ingredientes: "Alface americana, rúcula, tomate cereja, pepino, azeitonas pretas, queijo feta, azeite de oliva, orégano e sal.",
        nutricao: { calorias: "220 kcal", proteinas: "6 g", carboidratos: "12 g", gorduras: "15 g", fibra: "4 g" },
        nota: 4.5,
        agendado: false,
        favorito: false,
        avaliacoes: [
          { usuario: "Mariana S.", nota: 5, tempo: "Há 2 dias", comentario: "Muito fresca e saborosa! Meu almoço favorito." }
        ]
      },
      {
        id: 2,
        nome: "Sanduíche Caprese",
        descricao: "Pão integral, muçarela de búfala, tomate fresco, manjericão e pesto.",
        preco: "R$ 14,90",
        imagem: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
        selos: ["Contém glúten", "Vegetariano", "Contém leite"],
        ingredientes: "Pão integral, muçarela de búfala, tomate fresco, manjericão e pesto.",
        nutricao: { calorias: "340 kcal", proteinas: "14 g", carboidratos: "42 g", gorduras: "16 g", fibra: "6 g" },
        nota: 4.5,
        agendado: false,
        favorito: false,
        avaliacoes: [
          { usuario: "Lucas R.", nota: 5, tempo: "Há 3 dias", comentario: "Muito saboroso! O pesto faz toda a diferença." }
        ]
      },
      {
        id: 3,
        nome: "Brownie de Chocolate",
        descricao: "Brownie macio e úmido com pedaços de chocolate.",
        preco: "R$ 8,90",
        imagem: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
        selos: ["Contém glúten"],
        ingredientes: "Farinha de trigo, chocolate, manteiga, ovos e açúcar.",
        nutricao: { calorias: "310 kcal", proteinas: "4 g", carboidratos: "38 g", gorduras: "16 g", fibra: "2 g" },
        nota: 4.7,
        agendado: false,
        favorito: false,
        avaliacoes: [
          { usuario: "Ana C.", nota: 5, tempo: "Há 1 dia", comentario: "Perfeito para os amantes de chocolate." }
        ]
      }
    ]
  },
  atividades: {
    materiaAtual: "Introdução à Programação",
    lista: [
      {
        id: 1,
        professor: "Gabriel Eduardo Almeida",
        titulo: "Atividade 01: Algoritmos e Fluxogramas",
        subtituloStatus: "Entregue • Nota: 10/10",
        status: "entregue",
        prazo: "Entregue em 18/11",
        pontos: "10,0 pontos",
        descricao: "Desenvolva o fluxograma e o pseudocódigo para um sistema de controle de acesso da catraca do SENAI utilizando estruturas condicionais.",
        anexoProfessor: "Roteiro_Aula01_Fluxogramas.pdf",
        arquivoAluno: "Fluxograma_Catraca_Caio.pdf",
        comentarios: [
          { autor: "Gabriel Eduardo Almeida", tempo: "Há 4 dias", texto: "Excelente lógica aplicada na validação de matrícula!" }
        ]
      },
      {
        id: 2,
        professor: "Gabriel Eduardo Almeida",
        titulo: "Exercício de Fixação: Entrada e Saída",
        subtituloStatus: "Entregue • Nota: 9,5/10",
        status: "entregue",
        prazo: "Entregue em 22/11",
        pontos: "10,0 pontos",
        descricao: "Crie um programa em Python que leia as notas de 3 avaliações, calcule a média ponderada e informe se o aluno foi aprovado.",
        anexoProfessor: "Exercicios_Python_Basico.pdf",
        arquivoAluno: "media_alunos.py",
        comentarios: []
      },
      {
        id: 3,
        professor: "Gabriel Eduardo Almeida",
        titulo: "Questionário Diagnóstico",
        subtituloStatus: "Entregue • Aguardando correção",
        status: "entregue",
        prazo: "Entregue ontem",
        pontos: "5,0 pontos",
        descricao: "Responda às questões sobre lógica booleana, operadores aritméticos e tipos primitivos de dados.",
        anexoProfessor: "Formulario_Diagnostico.pdf",
        arquivoAluno: "Respostas_Questionario.docx",
        comentarios: []
      },
      {
        id: 4,
        professor: "Gabriel Eduardo Almeida",
        titulo: "Instalação do Ambiente (VS Code + Python)",
        subtituloStatus: "Entregue • Concluído",
        status: "entregue",
        prazo: "Concluído",
        pontos: "Sem nota",
        descricao: "Realize a instalação do Python 3 e da extensão oficial no Visual Studio Code e anexe um print do terminal funcionando.",
        anexoProfessor: "Guia_Instalacao_Ambiente.pdf",
        arquivoAluno: "print_vscode.png",
        comentarios: []
      },
      {
        id: 5,
        professor: "Gabriel Eduardo Almeida",
        titulo: "Projeto Integrador: Protótipo Tela Inicial",
        subtituloStatus: "Pendente • Entrega 05/12",
        status: "pendente",
        prazo: "Data de entrega: 05/12/2026",
        pontos: "10,0 pontos",
        descricao: "Envie os arquivos HTML, CSS e JS da primeira entrega do aplicativo SENAI Connect com navegação entre telas.",
        anexoProfessor: "Requisitos_Projeto_Integrador.pdf",
        arquivoAluno: null,
        comentarios: [
          { autor: "Silvinha123_", tempo: "Ontem", texto: "Professor, podemos entregar em dupla pelo mesmo arquivo?" }
        ]
      }
    ]
  },
  eventosServicos: [
    {
      id: 'bib-1',
      servico: 'biblioteca',
      titulo: 'Clube do Livro SENAI',
      data: '28/11/2026',
      horario: '14:00 - 15:30'
    },
    {
      id: 'cantina-1',
      servico: 'cantina',
      titulo: 'Cardápio Especial: Sexta do Hambúrguer',
      data: '27/11/2026',
      horario: '11:30 - 13:30'
    },
    {
      id: 'atv-1',
      servico: 'atividades',
      titulo: 'Entrega: Projeto Integrador (Protótipo)',
      data: '05/12/2026',
      horario: 'Até 23:59'
    }
  ]
};

let salvo = JSON.parse(localStorage.getItem('appSenaiDB'));
let appData = salvo ? salvo : DADOS_INICIAIS;
appData.usuarioLogado = { ...DADOS_INICIAIS.usuarioLogado, ...appData.usuarioLogado };
appData.biblioteca = { ...DADOS_INICIAIS.biblioteca, ...appData.biblioteca };
appData.cantina = { ...DADOS_INICIAIS.cantina, ...appData.cantina };
appData.atividades = { ...DADOS_INICIAIS.atividades, ...appData.atividades };
appData.eventosServicos = appData.eventosServicos || DADOS_INICIAIS.eventosServicos;

function salvarDados() {
  try {
    localStorage.setItem('appSenaiDB', JSON.stringify(appData));
  } catch (e) {
    localStorage.removeItem('appSenaiDB');
    localStorage.setItem('appSenaiDB', JSON.stringify(appData));
  }
}