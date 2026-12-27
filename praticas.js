// Prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  14: {
    atividades: [
      {
        id: "formulas",
        tipo: "completar",
        titulo: "Complete as fórmulas",
        enunciado: "Sobram duas peças.",
        frases: [
          "CTR = [cliques] ÷ [impressões] × 100",
          "CAC = [gasto de aquisição] ÷ [novos jogadores]",
          "ROAS = [receita dos anúncios] ÷ gasto com anúncios"
        ],
        extras: ["seguidores", "preço do jogo"],
        explicacao: "O ROAS olha só para o gasto com anúncios. O ROI considera todo o investimento."
      },
      {
        id: "campanha",
        tipo: "calcular",
        titulo: "Calcule a campanha",
        enunciado: "Os dados são simulados. Considere que o anúncio foi o único gasto e que cada instalação é um jogador novo.",
        dados: [["Impressões", "50.000"], ["Cliques", "1.500"], ["Instalações", "300"], ["Gasto com anúncios", "R$ 900,00"], ["Receita atribuída", "R$ 1.350,00"]],
        campos: [
          { rotulo: "CTR", resposta: 3, depois: "%" },
          { rotulo: "CPC", antes: "R$", resposta: 0.6 },
          { rotulo: "Taxa de conversão", resposta: 20, depois: "%" },
          { rotulo: "CAC", antes: "R$", resposta: 3 },
          { rotulo: "ROAS", resposta: 1.5 },
          { rotulo: "ROI", resposta: 50, depois: "%" }
        ],
        explicacao: "Cada real em anúncio trouxe R$ 1,50 de receita, e o retorno sobre o investimento foi de 50%. Faça as mesmas contas com os dados do seu jogo."
      },
      {
        id: "perguntas",
        tipo: "classificar",
        titulo: "O que cada indicador responde?",
        enunciado: "Leve cada indicador para a pergunta que ele responde.",
        grupos: [
          { nome: "Quanto custa?", itens: ["CPC", "CPM", "CAC"] },
          { nome: "Quantos agiram?", dica: "Em proporção", itens: ["CTR", "Taxa de conversão"] },
          { nome: "Quanto volta?", itens: ["LTV", "ROAS", "ROI"] }
        ],
        explicacao: "Nenhum indicador basta sozinho. Um CPC baixo não ajuda se quase ninguém instala o jogo."
      },
      {
        id: "leitura",
        tipo: "escolher",
        titulo: "Interprete os números",
        enunciado: "Escolha a melhor leitura para cada caso.",
        perguntas: [
          {
            texto: "O LTV é de R$ 2,00 e o CAC é de R$ 3,00. O que isso mostra?",
            opcoes: ["Cada jogador novo dá prejuízo", "Cada jogador novo dá lucro", "A campanha chegou ao ponto de equilíbrio"],
            certa: "Cada jogador novo dá prejuízo",
            porque: "O jogador custa mais do que gera. É preciso baixar o CAC, aumentar o LTV ou parar a campanha."
          },
          {
            texto: "O CTR é alto, mas a taxa de conversão é muito baixa. Onde investigar primeiro?",
            opcoes: ["No anúncio, que ninguém nota", "Na página da loja, que pode não cumprir o que o anúncio promete", "No servidor do jogo"],
            certa: "Na página da loja, que pode não cumprir o que o anúncio promete",
            porque: "As pessoas clicam, mas desistem ao chegar à loja. O público do anúncio também pode estar errado."
          },
          {
            texto: "O projeto custou R$ 6.000,00 e cada cópia deixa R$ 12,00 para o estúdio. Quantas cópias levam ao ponto de equilíbrio?",
            opcoes: ["200", "500", "720"],
            certa: "500",
            porque: "R$ 6.000,00 ÷ R$ 12,00 = 500 cópias. A partir daí, cada venda vira lucro."
          }
        ]
      }
    ]
  }
};
