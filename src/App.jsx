import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

// URLs de imagens de fundo pra cada série
const fundosSeries = {
  dexter: 'https://wallpapers.ispazio.net/wp-content/uploads/2021/02/dexter-768x1663.jpg',
  you: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUxGaX4Rr6-Sy6ANP3dekvi9FT1nzyWxdBjQ&s',
  acasadodragao: 'https://preview.redd.it/house-of-dragon-3840x2400-v0-cwgvyg33bhlc1.jpeg?auto=webp&s=9367f258e13f430e7975357d9715714c03969e0f',
  thelastofus: 'https://preview.redd.it/wallpaper-the-last-of-us-ep-6-i-made-3-version-ratio-v0-nvshyv84llja1.png?width=640&crop=smart&auto=webp&s=22ccfb8a20adab3c8c6f9e3b0e8c48f9aa33a0f9',
  thewalkingdead: 'https://i.pinimg.com/736x/aa/c0/80/aac080118e4fd9205346b0965d78d94c.jpg',
};


// Temas de cores personalizados para cada série (as cores são usadas para a interface do quiz)
const temas = {
  dexter: {
    containerCor: 'rgba(0, 0, 0, 0.8)',
    principalCor: '#E53E3E', 
    secundariaCor: '#FFFFFF', 
    fundo: fundosSeries.dexter,
  },
  you: {
    containerCor: 'rgba(0, 0, 0, 0.8)',
    principalCor: '#FFFFFF',
    secundariaCor: '#FFFFFF', 
    fundo: fundosSeries.you,
  },
  acasadodragao: {
    containerCor: 'rgba(0, 0, 0, 0.8)',
    principalCor: '#FFD700', 
    secundariaCor: '#FFFFFF', 
    fundo: fundosSeries.acasadodragao,
  },
  thelastofus: {
    containerCor: 'rgba(0, 0, 0, 0.8)',
    principalCor: '#FFD700', 
    secundariaCor: '#FFFFFF', 
    fundo: fundosSeries.thelastofus,
  },
  thewalkingdead: {
    containerCor: 'rgba(0, 0, 0, 0.8)',
    principalCor: '#9AE6B4', 
    secundariaCor: '#FFFFFF', 
    fundo: fundosSeries.thewalkingdead,
  },
};

// URLs dos GIFs de vitória e derrota para cada série
const gifsSeries = {
  dexter: {
    win: 'https://media.tenor.com/H_WjeqhvDt0AAAAM/dexter-dexter-morgan.gif',
    lose: 'https://media3.giphy.com/media/V1D731Woq2tkA/giphy.gif',
  },
  you: {
    win: 'https://media.tenor.com/2MHoFOzYMokAAAAM/joe-goldberg.gif',
    lose: 'https://64.media.tumblr.com/21dc422be1283784b17b47ce8c01b9a1/39897a3112f89224-b0/s540x810/3ae1a2ee1ce3a5338b2987f20738ec40cdc2bbf1.gif',
  },
  acasadodragao: {
    win: 'https://media.tenor.com/nmxJN6k_lZ0AAAAM/rhaenyra-targaryen-milly-alcock.gif',
    lose: 'https://64.media.tumblr.com/9eb86e2a175bf6850db975e975150a19/98c358d087c98de6-4e/s540x810/73f9d723a08d617632890da7269d26d9735aeff6.gif',
  },
  thelastofus: {
    win: 'https://64.media.tumblr.com/31e5e871eaca0f6bd996587b6e11ac32/6aa8a512eec87c00-c9/s540x810/202c9bc120183587d905b37af15c88f18c505fa4.gifv',
    lose: 'https://media.tenor.com/D6eTI--KxDAAAAAM/crying-the-last-of-us.gif',
  },
  thewalkingdead: {
    win: 'https://i.pinimg.com/originals/ed/19/ff/ed19ffba85ad343375c38f4b0345d9c5.gif',
    lose: 'https://media.tenor.com/zg5RceadyrcAAAAM/envy1.gif',
  },
};


// Frases clássicas de cada serie para vitória e derrota
const frasesSeries = {
  dexter: {
    win: "O Passageiro Sombrio está satisfeito.",
    lose: "Os pecados estão por toda parte... e as consequências também.",
  },
  you: {
    win: "Você é o meu 'você' perfeito.",
    lose: "Às vezes, as coisas ficam um pouco... confusas.",
  },
  acasadodragao: {
    win: "Fogo e Sangue!",
    lose: "A história não se lembra do sangue. Ela se lembra dos nomes.",
  },
  thelastofus: {
    win: "Endure e sobreviva.",
    lose: "Não importa o quanto você lute. Nada vai mudar.",
  },
  thewalkingdead: {
    win: "Somos os que sobrevivem.",
    lose: "Já faz muito tempo que perdemos a humanidade.",
  },
};

// Dados principais do quiz: informações da série, imagem de capa e um array de perguntas
const dadosQuiz = [
  {
    id: 'dexter',
    nome: 'Dexter',
    imagem: 'https://occ-0-8407-90.1.nflxso.net/dnm/api/v6/Z-WHgqd_TeJxSuha8aZ5WpyLcX8/AAAABdOFFWbaDXbYTI6r-gmWQ23X_QIyDcXV3zT7-k-3PNEtVTP2AGCeSsn2mXxqk_BJ-JKGZhW4507KBLB08lVWKUm2ZVIHbJpQ5R8Z.jpg?r=3ea',
    questoes: [
      { id: 'protagonista', texto: 'Qual o nome do protagonista?', opcoes: ["Joe Goldberg", "Walter White", "Sheldon Cooper", "Dexter Morgan"], resposta: 'Dexter Morgan' },
      { id: 'passageiro', texto: 'Como Dexter se refere à sua necessidade de matar?', opcoes: ['O Passageiro Obscuro', 'O Amigo Imaginário', 'O Código de Harry', 'O Anjo da Vingança'], resposta: 'O Passageiro Obscuro' },
      { id: 'irma', texto: 'Quem é a irmã de Dexter?', opcoes: ["Debra Morgan", "Rita Bennett", "Maria LaGuerta", "Hannah McKay"], resposta: 'Debra Morgan' },
      { id: 'ocupacao', texto: 'Qual a ocupação de Dexter Morgan?', opcoes: ["Professor de Química", "Perito Forense em Sangue", "Serial Killer", "Policial de Miami"], resposta: 'Perito Forense em Sangue' },
      { id: 'codigo', texto: 'Qual o nome do código moral que Dexter segue?', opcoes: ['O Código de Harry', 'O Código do Assassino', 'O Código de Honra', 'O Código da Vingança'], resposta: 'O Código de Harry' },
    ],
  },
  {
    id: 'you',
    nome: 'YOU',
    imagem: 'https://cdn.wallpapersafari.com/97/0/XvkBIS.jpg',
    questoes: [
      { id: 'protagonista', texto: 'Qual o nome do protagonista principal?', opcoes: ["Dan Humphrey", "Ted Mosby", "Joe Goldberg", "Sheldon Cooper"], resposta: 'Joe Goldberg' },
      { id: 'obsessao', texto: 'Qual a principal característica da história?', opcoes: ['Aventura', 'Mistério', 'Obsessão', 'Comédia'], resposta: 'Obsessão' },
      { id: 'loja', texto: 'Qual era a profissão de Joe no início da série?', opcoes: ["Gerente de uma livraria", "Jornalista", "Detetive particular", "Policial"], resposta: 'Gerente de uma livraria' },
      { id: 'primeira', texto: 'Quem foi a primeira grande obsessão de Joe?', opcoes: ["Love Quinn", "Beck", "Marienne Bellamy", "Candace Stone"], resposta: 'Beck' },
      { id: 'caixa', texto: 'Onde Joe costuma esconder as pessoas que mata?', opcoes: ['Em um armazém', 'Em um túnel', 'No sótão', 'Em uma caixa de vidro'], resposta: 'Em uma caixa de vidro' },
    ],
  },
  {
    id: 'acasadodragao',
    nome: 'A Casa do Dragão',
    imagem: 'https://images.justwatch.com/backdrop/300825993/s640/house-of-the-dragon',
    questoes: [
      { id: 'familia', texto: 'Qual o nome da família protagonista?', opcoes: ["Stark", "Lannister", "Targaryen", "Baratheon"], resposta: 'Targaryen' },
      { id: 'protagonista', texto: 'Quem é a protagonista principal?', opcoes: ["Daenerys Targaryen", "Rhaenyra Targaryen", "Cersei Lannister", "Arya Stark"], resposta: 'Rhaenyra Targaryen' },
      { id: 'lugar', texto: 'Onde se passa a maior parte da história?', opcoes: ["Winterfell", "Porto Real", "Harrenhal", "Casterly Rock"], resposta: 'Porto Real' },
      { id: 'livro', texto: 'Em qual livro a série é baseada?', opcoes: ['A Guerra dos Tronos', 'O Festim dos Corvos', 'Fogo & Sangue', 'A Fúria dos Reis'], resposta: 'Fogo & Sangue' },
      { id: 'autor', texto: 'Quem é o autor dos livros?', opcoes: ['J.K. Rowling', 'J.R.R. Tolkien', 'George R.R. Martin', 'Stephen King'], resposta: 'George R.R. Martin' },
    ],
  },
  {
    id: 'thelastofus',
    nome: 'The Last of Us',
    imagem: 'https://ichef.bbci.co.uk/ace/ws/640/cpsprodpb/039c/live/ef841d80-1901-11f0-8b11-7756b7b808cc.jpg.webp',
    questoes: [
      { id: 'protagonistas', texto: 'Quem são os protagonistas?', opcoes: ["Jesse e Ellie", "Joel e Ellie", "Joel e Tess", "Bill e Frank"], resposta: 'Joel e Ellie' },
      { id: 'infectado', texto: 'Qual o nome dado aos humanos infectados?', opcoes: ['Zumbis', 'Andarilhos', 'Corredores', 'Mordedores'], resposta: 'Corredores' },
      { id: 'fungo', texto: 'Qual o nome do fungo que causa a infecção?', opcoes: ['Cordyceps', 'Penicillium', 'Aspergillus', 'Zygomycota'], resposta: 'Cordyceps' },
      { id: 'faccional', texto: 'Qual o nome da facção paramilitar?', opcoes: ['Os Caçadores', 'Vagalumes', 'Serafitas', 'Os Salvadores'], resposta: 'Vagalumes' },
      { id: 'baseado', texto: 'A série é baseada em um jogo de videogame?', opcoes: ['Sim', 'Não'], resposta: 'Sim' },
    ],
  },
  {
    id: 'thewalkingdead',
    nome: 'The Walking Dead',
    imagem: 'https://m.media-amazon.com/images/M/MV5BYWQwMGRhNGEtZTNhMy00MzVjLWJhMjItYjcwMDljMTkyNTg2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    questoes: [
      { id: 'protagonista', texto: 'Quem é o protagonista da maior parte da série?', opcoes: ["Daryl Dixon", "Rick Grimes", "Negan", "Glenn Rhee"], resposta: 'Rick Grimes' },
      { id: 'zumbis', texto: 'Como os zumbis são chamados na série?', opcoes: ['Andarilhos', 'Corredores', 'Mordedores', 'Vivos Mortos'], resposta: 'Andarilhos' },
      { id: 'vilao', texto: 'Qual o nome do líder dos Salvadores?', opcoes: ["Shane Walsh", "O Governador", "Negan", "Beta"], resposta: 'Negan' },
      { id: 'primeiro_local', texto: 'Onde o Rick Grimes acorda no primeiro episódio?', opcoes: ["Em um hospital", "Em uma prisão", "Em uma fazenda", "Em um acampamento"], resposta: 'Em um hospital' },
      { id: 'espanhol', texto: 'O spin-off em espanhol é sobre qual personagem?', opcoes: ['Rick', 'Michonne', 'Daryl', 'Ezequiel'], resposta: 'Daryl' },
    ],
  },
];

// Função para sortear aleatoriamente uma série do array dadosQuiz
const sortearSerie = () => {
  const indice = Math.floor(Math.random() * dadosQuiz.length);
  return dadosQuiz[indice];
};

//ajustando as cores, fontes e imagem de fundo do corpo da página com base na série sorteada
const EstilosGlobais = ({ tema }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap');
    :root {
      font-size: 16px;
    }
    body {
      font-family: 'Roboto', sans-serif;
      margin: 0;
      background-color: #000;
      background-image: url(${tema.fundo});
      background-size: cover;
      background-position: center;
      background-attachment: fixed;
      transition: background-image 0.5s ease-in-out;
    }
    .main-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 1.25rem;
      background-color: rgba(0, 0, 0, 0.6);
    }
    .quiz-container {
      background-color: ${tema.containerCor};
      padding: 1.875rem;
      border-radius: 0.5rem;
      width: 100%;
      max-width: 37.5rem;
      border: 2px solid ${tema.principalCor};
      box-shadow: 0 0 20px ${tema.principalCor};
    }
    .game-title {
      text-align: center;
      color: ${tema.principalCor};
      font-size: 2.2rem;
      margin-top: 0;
      margin-bottom: 1.25rem;
      text-transform: uppercase;
      letter-spacing: 2px;
      font-weight: 700;
    }
    .game-image {
      width: 100%;
      height: 15rem;
      object-fit: cover;
      border-radius: 0.3rem;
      border: 1px solid ${tema.principalCor};
      margin-bottom: 1.875rem;
    }
    .question-block {
      margin-bottom: 1.5rem;
      padding: 0.625rem;
      border-left: 0.25rem solid transparent;
      transition: all 0.3s ease;
    }
    .question-block label {
      display: block;
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 0.625rem;
      color: ${tema.secundariaCor};
    }
    .question-block.incorrect {
      background-color: rgba(255, 0, 0, 0.1);
      border-left-color: #ff0000;
      border-radius: 0.5rem;
    }
    .correct-answer-text {
      color: ${tema.principalCor};
      font-weight: 700;
      margin-top: 0.625rem;
      display: block;
      font-size: 0.9rem;
    }
    .radio-group label {
      display: block;
      background-color: rgba(0, 0, 0, 0.4);
      color: ${tema.secundariaCor};
      padding: 0.75rem 1rem;
      border-radius: 0.3rem;
      margin-bottom: 0.5rem;
      cursor: pointer;
      transition: background-color 0.2s, box-shadow 0.2s;
      border: 1px solid ${tema.secundariaCor};
    }
    .radio-group label:hover {
      background-color: rgba(0, 0, 0, 0.6);
      box-shadow: 0 0 5px ${tema.principalCor};
    }
    .radio-group input[type="radio"] {
      margin-right: 0.75rem;
      accent-color: ${tema.principalCor};
    }
    .button-group {
      display: flex;
      gap: 0.9375rem;
      margin-top: 1.875rem;
    }
    button {
      flex-grow: 1;
      padding: 0.9375rem;
      border: none;
      border-radius: 0.3rem;
      font-size: 1.1rem;
      font-weight: 700;
      cursor: pointer;
      transition: background-color 0.2s, color 0.2s, box-shadow 0.2s;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .submit-btn {
      background-color: ${tema.principalCor};
      color: black;
    }
    .submit-btn:hover {
      background-color: ${tema.principalCor};
      filter: brightness(0.8);
      box-shadow: 0 0 10px ${tema.principalCor};
    }
    .new-game-btn {
      background-color: ${tema.secundariaCor};
      color: black;
    }
    .new-game-btn:hover {
      background-color: ${tema.secundariaCor};
      filter: brightness(0.8);
      box-shadow: 0 0 10px ${tema.secundariaCor};
    }
    .modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.9);
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
      z-index: 1000;
    }
    .modal.visible {
      opacity: 1;
      pointer-events: auto;
    }
    .modal-content {
      background: rgba(0, 0, 0, 0.9);
      padding: 2.5rem;
      border-radius: 0.5rem;
      text-align: center;
      width: 90%;
      max-width: 25rem;
      box-shadow: 0 0 20px ${tema.principalCor};
      border: 2px solid ${tema.principalCor};
      position: relative;
    }
    .close-btn {
      position: absolute;
      top: 0.625rem;
      right: 0.625rem;
      background: transparent;
      color: ${tema.principalCor};
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0.5rem;
    }
    .result-image {
      width: 9.375rem;
      height: 9.375rem;
      border-radius: 0.3rem;
      margin-bottom: 1.25rem;
      object-fit: cover;
      border: 1px solid ${tema.principalCor};
    }
    .result-percentage {
      font-size: 3rem;
      font-weight: 700;
      color: ${tema.principalCor};
      margin: 0;
    }
    .result-message {
      font-size: 1.2rem;
      margin-top: 0.625rem;
      margin-bottom: 1.875rem;
      color: ${tema.secundariaCor};
    }
  `}</style>
);

// Componente que exibe o resultado do quiz (ele decide qual GIF e qual frase mostrar com base na pontuação final)
function ModalResultado({ resultado, aoReiniciar, aoFechar, serie, tema }) {
  if (!resultado) return null;

  // Seleciona o GIF de vitória ou derrota com base na porcentagem de acertos
  const imagemResultado = resultado.porcentagem > 50 
    ? gifsSeries[serie.id].win
    : gifsSeries[serie.id].lose;
  
  // Seleciona a frase de vitória ou derrota com base na porcentagem de acertos.
  const mensagemResultado = resultado.porcentagem > 50
    ? frasesSeries[serie.id].win
    : frasesSeries[serie.id].lose;

  return (
    // O coiso(esqueci o nome kkkkk) é renderizado com a classe 'visible' se houver um resultado
    <div className={`modal ${resultado ? 'visible' : ''}`}>
      <div className="modal-content" style={{ borderColor: tema.principalCor, boxShadow: `0 0 20px ${tema.principalCor}` }}>
        {/* Botão para fechar. */}
        <button className="close-btn" onClick={aoFechar}>&times;</button>
        {/* Exibe o GIF de resultado. */}
        <img src={imagemResultado} alt="Resultado" className="result-image" style={{ borderColor: tema.principalCor }}/>
        {/* Exibe a porcentagem de acertos. */}
        <h2 className="result-percentage" style={{ color: tema.principalCor }}>{resultado.porcentagem.toFixed(0)}%</h2>
        {/* Exibe a mensagem temática do resultado. */}
        <p className="result-message" style={{ color: tema.secundariaCor }}>{mensagemResultado}</p>
        {/* Botão para reiniciar o quiz. */}
        <button onClick={aoReiniciar} className="new-game-btn" style={{ backgroundColor: tema.secundariaCor, color: '#000' }}>
          Novo Quiz
        </button>
      </div>
    </div>
  );
}

// Componente principal do aplicativo.
export default function App() {
  // Estado para armazenar a série de TV selecionada para o quiz.
  const [serieAtual, setSerieAtual] = useState(null);
  // Estado para armazenar o resultado do quiz (porcentagem de acertos).
  const [resultado, setResultado] = useState(null);
  // Estado para armazenar o gabarito das respostas erradas, para exibir a resposta correta.
  const [gabarito, setGabarito] = useState({});
  // Instância do useForm para gerenciar o formulário.
  const { register, handleSubmit, reset } = useForm();

  // Hook useEffect para sortear uma série assim que o componente for montado(o array de dependências vazio `[]` garante que isso seja executado apenas uma vez).
  useEffect(() => {
    setSerieAtual(sortearSerie());
  }, []);
  
  // Função para reiniciar o quiz (ela reseta todos os estados (resultado, gabarito e formulário) e sorteia uma nova série).
  const reiniciarQuiz = () => {
    setResultado(null);
    setGabarito({});
    reset();
    setSerieAtual(sortearSerie());
  }

  // Função para fechar o coisa de resultado.
  const fecharModal = () => {
    setResultado(null);
  }

  // Função chamada ao submeter o formulário (handleSubmit) (ela recebe os dados do formulário e verifica as respostas).
  const verificarRespostas = (dados) => {
    let acertos = 0;
    const novoGabarito = {};

    // Itera sobre as perguntas da série atual.
    serieAtual.questoes.forEach(questao => {
      // Pega a resposta do usuário e a resposta correta para a pergunta.
      const respostaUsuario = dados[questao.id];
      const respostaCorreta = questao.resposta;
      
      // Compara as respostas. Se estiver correta, incrementa o contador de acertos.
      if (respostaUsuario === respostaCorreta) {
        acertos++;
      } else {
        // Se estiver incorreta, armazena a resposta correta no gabarito.
        novoGabarito[questao.id] = respostaCorreta;
      }
    });

    // Atualiza o estado do gabarito.
    setGabarito(novoGabarito);
    // Calcula a porcentagem de acertos.
    const porcentagem = (acertos / serieAtual.questoes.length) * 100;
    
    // Define um temporizador para exibir o modal de resultado após 1.5 segundos.
    setTimeout(() => {
        setResultado({ porcentagem });
    }, 1500);
  };

  // Se a série ainda não foi sorteada, exibe uma mensagem de carregamento.
  if (!serieAtual) {
    return <div>Sorteando uma série...</div>;
  }
  
  // Seleciona o tema de cores e imagens com base na série atual.
  const temaAtual = temas[serieAtual.id];

  // Renderiza a estrutura principal do quiz.
  return (
    <>
      {/* Aplica os estilos globais do tema. */}
      <EstilosGlobais tema={temaAtual} />
      {/* Renderiza o coisa de resultado. */}
      <ModalResultado resultado={resultado} aoReiniciar={reiniciarQuiz} aoFechar={fecharModal} serie={serieAtual} tema={temaAtual} />
      <main className="main-container">
        <div className="quiz-container">
          {/* Exibe o título e a imagem da série. */}
          <h1 className="game-title">{serieAtual.nome}</h1>
          <img 
            src={serieAtual.imagem} 
            alt={`Capa da série ${serieAtual.nome}`} 
            className="game-image"
          />
          {/* Formulário do quiz. */}
          <form onSubmit={handleSubmit(verificarRespostas)}>
            {/* Mapeia sobre as perguntas da série e renderiza cada uma. */}
            {serieAtual.questoes.map((q, index) => {
              // Verifica se a resposta está incorreta para aplicar estilos visuais.
              const estaIncorreta = gabarito[q.id] !== undefined;
              return (
                <div key={q.id} className={`question-block ${estaIncorreta ? 'incorrect' : ''}`}>
                  <label>{`${index + 1}. ${q.texto}`}</label>
                  <div className="radio-group">
                    {/* Mapeia sobre as opções de resposta para cada pergunta. */}
                    {q.opcoes.map(opcao => (
                      <label key={opcao}>
                        {/* Campo de rádio para a opção. */}
                        <input type="radio" value={opcao} {...register(q.id, { required: true })} />
                        {opcao}
                      </label>
                    ))}
                  </div>
                  {/* Se a resposta estiver incorreta, exibe a resposta certa. */}
                  {estaIncorreta && (
                    <span className="correct-answer-text">Resposta correta: {gabarito[q.id]}</span>
                  )}
                </div>
              )
            })}
            
            {/* Grupo de botões de ação. */}
            <div className="button-group">
              <button type="submit" className="submit-btn">Verificar Respostas</button>
              <button type="button" onClick={reiniciarQuiz} className="new-game-btn">Novo Quiz</button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
