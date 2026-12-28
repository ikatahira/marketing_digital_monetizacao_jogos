// Prática de cada aula. O número é o da aula.
// Tipos de atividade: ordenar, classificar, completar, calcular e escolher.
// Em "completar", a resposta de cada lacuna fica entre colchetes.
const PRATICAS = {
  1: {
    atividades: [
      {
        id: "ps",
        tipo: "classificar",
        titulo: "Encontre os 4 Ps",
        enunciado: "Leve cada decisão do estúdio para o P certo.",
        grupos: [
          { nome: "Produto", itens: ["Jogo de ritmo com músicas brasileiras"] },
          { nome: "Preço", itens: ["R$ 29,90 com desconto no lançamento"] },
          { nome: "Praça", dica: "Onde o público encontra", itens: ["Venda na Steam e no itch.io"] },
          {
            nome: "Promoção",
            dica: "Como o público fica sabendo",
            itens: ["Trailer enviado a criadores", "Post com a data de lançamento"]
          }
        ],
        explicacao: "Os quatro precisam combinar. Um jogo barato na loja errada continua invisível."
      },
      {
        id: "funil",
        tipo: "ordenar",
        titulo: "Monte a jornada do jogador",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Descobre o jogo em um vídeo",
          "Visita a página e se interessa",
          "Compra ou baixa",
          "Volta a jogar na semana seguinte",
          "Recomenda a um amigo"
        ],
        explicacao: "Descoberta, interesse, compra ou download, retenção e recomendação. Cada etapa pede uma ação diferente do estúdio."
      },
      {
        id: "midias",
        tipo: "classificar",
        titulo: "Própria, paga ou conquistada?",
        enunciado: "Classifique cada exemplo de mídia.",
        grupos: [
          { nome: "Própria", dica: "O estúdio controla", itens: ["Site do jogo", "Servidor do Discord do estúdio"] },
          { nome: "Paga", dica: "O estúdio compra", itens: ["Anúncio no Instagram"] },
          {
            nome: "Conquistada",
            dica: "Outros falam por vontade própria",
            itens: ["Análise espontânea de um canal", "Meme criado pela comunidade"]
          }
        ],
        explicacao: "A mídia conquistada costuma ter mais credibilidade, mas o estúdio não a controla."
      }
    ]
  },
  2: {
    atividades: [
      {
        id: "decisao",
        tipo: "classificar",
        titulo: "Do dado à decisão",
        enunciado: "Os dados são fictícios. Ligue cada um à decisão que ele ajuda a tomar.",
        grupos: [
          { nome: "Escolher a plataforma", itens: ["A maioria do público joga no celular"] },
          { nome: "Definir o tempo de fase", itens: ["O público joga em sessões de 10 minutos"] },
          { nome: "Definir o preço", itens: ["O público raramente gasta mais de R$ 20"] },
          { nome: "Planejar a divulgação", itens: ["O público descobre jogos em vídeos curtos"] }
        ],
        explicacao: "Um dado só vale para o projeto quando muda uma decisão. Para o seu jogo, use os números da Pesquisa Game Brasil 2026."
      },
      {
        id: "marco",
        tipo: "completar",
        titulo: "Complete o Marco Legal dos Games",
        enunciado: "Sobram duas peças.",
        frases: [
          "A Lei nº [14.852/2024] é o Marco Legal dos Games.",
          "Ela não trata como jogo eletrônico as [apostas] e os jogos de azar.",
          "A lei também prevê a proteção de [crianças] e adolescentes."
        ],
        extras: ["15.211/2025", "demos"],
        explicacao: "A Lei nº 15.211/2025 é outra: o ECA Digital, que aparece na aula sobre microtransações."
      },
      {
        id: "edital",
        tipo: "ordenar",
        titulo: "Responda a um edital",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Ler quem pode participar",
          "Conferir prazo e valor",
          "Separar os documentos",
          "Escrever a proposta",
          "Enviar antes do último dia",
          "Guardar o comprovante"
        ],
        explicacao: "Comece por quem pode participar. Muitos projetos descobrem tarde que faltava CNPJ ou tempo de atuação."
      }
    ]
  },
  3: {
    atividades: [
      {
        id: "dado",
        tipo: "classificar",
        titulo: "Dado, opinião ou previsão?",
        enunciado: "Classifique cada frase. Os números são fictícios.",
        grupos: [
          { nome: "Dado", itens: ["Na pesquisa, 30% dos estúdios usam a ferramenta"] },
          { nome: "Opinião", itens: ["A ferramenta deixa os jogos sem alma", "Os jogos de antes eram melhores"] },
          { nome: "Previsão", itens: ["Em 2030, metade dos estúdios vai usá-la"] }
        ],
        explicacao: "Todo dado tem uma amostra. Pergunte quem respondeu e quem ficou de fora."
      },
      {
        id: "local",
        tipo: "classificar",
        titulo: "Traduzir ou adaptar?",
        enunciado: "Classifique cada mudança feita para outro país.",
        grupos: [
          { nome: "Localização", dica: "Texto, voz e formatos", itens: ["Traduzir os menus", "Trocar o formato da data"] },
          {
            nome: "Culturalização",
            dica: "Sentidos e costumes",
            itens: ["Mudar um símbolo ofensivo no país", "Trocar uma piada que só faz sentido aqui"]
          }
        ],
        explicacao: "Uma tradução correta ainda pode falhar se a cena não fizer sentido para o público."
      },
      {
        id: "mercado",
        tipo: "escolher",
        titulo: "Avalie o mercado",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O que caracteriza um mercado emergente?",
            opcoes: [
              "Poucos jogadores e gasto médio por pessoa muito alto",
              "Crescimento rápido e menor gasto médio por jogador",
              "Preços iguais aos dos países ricos"
            ],
            certa: "Crescimento rápido e menor gasto médio por jogador",
            porque: "Nele, o preço regional e a versão para celular costumam pesar mais."
          },
          {
            texto: "Uma pesquisa ouviu só estúdios dos Estados Unidos. Como usar no seu projeto?",
            opcoes: [
              "Como prova do que ocorre aqui, porque o mercado é global",
              "Com cautela, dizendo que a amostra não inclui o Brasil",
              "Não dá para usar de nenhuma forma"
            ],
            certa: "Com cautela, dizendo que a amostra não inclui o Brasil",
            porque: "O dado continua útil, mas o limite precisa aparecer."
          },
          {
            texto: "Seu jogo depende de atualizações toda semana. Qual é o maior risco para um estúdio de três pessoas?",
            opcoes: ["Ter jogadores demais no Brasil", "Ter de pagar uma nova taxa de publicação por semana", "Não conseguir manter o ritmo de conteúdo"],
            certa: "Não conseguir manter o ritmo de conteúdo",
            porque: "Jogo como serviço exige equipe e caixa por muito tempo."
          }
        ]
      }
    ]
  },
  4: {
    atividades: [
      {
        id: "plataformas",
        tipo: "classificar",
        titulo: "Combine jogo e plataforma",
        enunciado: "Leve cada projeto para a plataforma mais adequada.",
        grupos: [
          { nome: "Steam", itens: ["Estratégia longa, com teclado e mouse"] },
          { nome: "Celular", itens: ["Partidas de dois minutos, com um dedo"] },
          { nome: "Roblox", itens: ["Experiência social feita na ferramenta da plataforma"] },
          { nome: "itch.io", itens: ["Protótipo experimental para receber opiniões"] }
        ],
        explicacao: "O gênero, o controle e o tempo de sessão precisam combinar com o lugar em que o público já está."
      },
      {
        id: "segmento",
        tipo: "classificar",
        titulo: "Que tipo de dado é este?",
        enunciado: "Classifique cada informação sobre o público.",
        grupos: [
          { nome: "Demográfico", itens: ["Tem de 18 a 24 anos"] },
          { nome: "Geográfico", itens: ["Mora no interior de São Paulo"] },
          { nome: "Psicográfico", dica: "Valores e gostos", itens: ["Gosta de histórias de mistério"] },
          { nome: "Comportamental", dica: "O que faz", itens: ["Compra só em promoção", "Joga todas as noites"] }
        ],
        explicacao: "Idade e cidade dizem pouco sozinhas. O comportamento costuma prever melhor a compra."
      },
      {
        id: "receita",
        tipo: "calcular",
        titulo: "Calcule o que chega ao estúdio",
        enunciado: "Valores de exemplo. Consulte a taxa atual na página de cada loja.",
        dados: [["Preço", "R$ 40,00"], ["Taxa da loja", "30%"], ["Cópias vendidas", "500"]],
        campos: [
          { rotulo: "Taxa por cópia", antes: "R$", resposta: 12 },
          { rotulo: "Valor por cópia após a taxa", antes: "R$", resposta: 28 },
          { rotulo: "Total após a taxa", antes: "R$", resposta: 14000 }
        ],
        explicacao: "Ainda faltam impostos e reembolsos, que entram na conta da aula 7."
      }
    ]
  },
  5: {
    video: {
      youtube: "ygsxeKe63qg",
      titulo: "Público-alvo e persona",
      duracao: "2 min 12 s",
      credito: "Design Empreendedor",
      observe: "que informação a persona tem e o público-alvo não tem?"
    },
    atividades: [
      {
        id: "cinco",
        tipo: "ordenar",
        titulo: "Ordene os 5 As",
        enunciado: "Coloque as etapas da jornada na ordem.",
        itens: [
          "Assimilação: vi o jogo pela primeira vez",
          "Atração: achei interessante",
          "Arguição: procurei opiniões",
          "Ação: comprei e joguei",
          "Apologia: recomendei aos amigos"
        ],
        explicacao: "A arguição é a etapa em que comunidade, avaliações e criadores mais influenciam."
      },
      {
        id: "versoes",
        tipo: "classificar",
        titulo: "4.0, 5.0 ou 6.0?",
        enunciado: "Leve cada ideia para a fase do marketing que ela representa.",
        grupos: [
          { nome: "4.0", dica: "Físico e digital integrados", itens: ["Conhecer o jogo na feira e seguir no Discord"] },
          { nome: "5.0", dica: "Tecnologia a serviço das pessoas", itens: ["Usar dados para adaptar a dificuldade ao jogador"] },
          { nome: "6.0", dica: "Experiências imersivas", itens: ["Show dentro de um mundo virtual"] }
        ],
        explicacao: "Uma fase não apaga a anterior. Um estúdio pequeno pode usar só o que faz sentido para o seu público."
      },
      {
        id: "comunidade",
        tipo: "escolher",
        titulo: "Cuide da comunidade",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Um jogador critica o jogo com educação no Discord. O que fazer?",
            opcoes: ["Apagar a mensagem para não influenciar outros jogadores", "Agradecer, responder e registrar o ponto", "Expulsar o jogador"],
            certa: "Agradecer, responder e registrar o ponto",
            porque: "Apagar críticas educadas destrói a confiança."
          },
          {
            texto: "Qual é uma boa regra de convivência?",
            opcoes: ["Ataques a pessoas levam a aviso e, na repetição, a banimento", "Seja legal", "Críticas ao jogo só podem ser enviadas por mensagem privada"],
            certa: "Ataques a pessoas levam a aviso e, na repetição, a banimento",
            porque: "A regra diz o que não pode e o que acontece."
          },
          {
            texto: "Qual persona é mais útil?",
            opcoes: [
              "A que foi criada com base em entrevistas e dados",
              "A que descreve o jogador ideal imaginado pelo designer",
              "A que repete um estereótipo de gamer"
            ],
            certa: "A que foi criada com base em entrevistas e dados",
            porque: "Sem dados, a persona só confirma o que a equipe já pensava."
          }
        ]
      }
    ]
  },
  6: {
    video: {
      youtube: "DCiPTP_ANBc",
      titulo: "Loot boxes e o ECA Digital",
      duracao: "1 min 11 s",
      credito: "Inteligov",
      observe: "para quais jogos vale a proibição das loot boxes?"
    },
    atividades: [
      {
        id: "economia",
        tipo: "classificar",
        titulo: "Fonte ou ralo?",
        enunciado: "Classifique cada elemento da economia do jogo.",
        grupos: [
          {
            nome: "Fonte",
            dica: "A moeda entra",
            itens: ["Recompensa diária", "Moedas por vencer a fase", "Venda de item a outro personagem"]
          },
          { nome: "Ralo", dica: "A moeda sai", itens: ["Conserto da espada", "Taxa para viajar no mapa"] }
        ],
        explicacao: "Com fontes demais, a moeda perde valor. Com ralos demais, o jogador se sente explorado."
      },
      {
        id: "indicadores",
        tipo: "calcular",
        titulo: "Calcule os indicadores",
        enunciado: "Dados simulados de um mês.",
        dados: [["Usuários ativos", "10.000"], ["Pagantes", "300"], ["Receita", "R$ 4.500,00"]],
        campos: [
          { rotulo: "Conversão", resposta: 3, depois: "%" },
          { rotulo: "ARPU (receita por usuário)", antes: "R$", resposta: 0.45 },
          { rotulo: "ARPPU (receita por pagante)", antes: "R$", resposta: 15 }
        ],
        explicacao: "Poucos pagantes sustentam o jogo. Por isso é preciso cuidado para não explorar quem gasta mais."
      },
      {
        id: "itens",
        tipo: "classificar",
        titulo: "Que tipo de item é este?",
        enunciado: "Classifique cada item à venda.",
        grupos: [
          { nome: "Cosmético", itens: ["Roupa que não muda atributos"] },
          { nome: "Conveniência", itens: ["Espaço extra na mochila"] },
          { nome: "Vantagem competitiva", itens: ["Espada mais forte só para quem paga"] }
        ],
        explicacao: "A vantagem paga em jogo competitivo, conhecida como pay-to-win, costuma afastar quem não compra."
      },
      {
        id: "etica",
        tipo: "escolher",
        titulo: "Proteja o jogador",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Seu jogo é voltado a crianças. O que o ECA Digital diz sobre caixas de recompensa pagas?",
            opcoes: ["Elas são proibidas nesse tipo de jogo", "São livres se custarem pouco", "São permitidas se a chance de cada prêmio for informada"],
            certa: "Elas são proibidas nesse tipo de jogo",
            porque: "A Lei nº 15.211/2025 trata da proteção de crianças e adolescentes em ambientes digitais."
          },
          {
            texto: "Qual loja é mais transparente?",
            opcoes: [
              "A que mostra o preço em cristais, com desconto nos pacotes maiores",
              "A que mostra o preço em reais antes da compra",
              "A que esconde o valor até o fim"
            ],
            certa: "A que mostra o preço em reais antes da compra",
            porque: "Moedas intermediárias dificultam perceber quanto se gasta."
          }
        ]
      }
    ]
  },
  7: {
    atividades: [
      {
        id: "modelos",
        tipo: "classificar",
        titulo: "Qual é o modelo?",
        enunciado: "Ligue cada exemplo ao modelo.",
        grupos: [
          { nome: "Premium", itens: ["Paga uma vez e recebe o jogo completo"] },
          { nome: "Paymium", itens: ["Paga para entrar e ainda encontra compras dentro do jogo"] },
          { nome: "Acesso antecipado", itens: ["Compra o jogo ainda em desenvolvimento"] },
          { nome: "Assinatura", itens: ["Paga por mês e acessa um catálogo"] }
        ],
        explicacao: "No acesso antecipado, o estúdio assume um compromisso público de continuar o desenvolvimento."
      },
      {
        id: "liquida",
        tipo: "calcular",
        titulo: "Chegue à receita líquida",
        enunciado: "Valores simulados. Use a conta da aula.",
        dados: [
          ["Unidades vendidas", "1.000"],
          ["Preço médio", "R$ 30,00"],
          ["Reembolsos", "R$ 2.000,00"],
          ["Impostos", "R$ 3.000,00"],
          ["Taxa da loja", "R$ 8.400,00"]
        ],
        campos: [
          { rotulo: "Receita bruta", antes: "R$", resposta: 30000 },
          { rotulo: "Receita líquida", antes: "R$", resposta: 16600 },
          { rotulo: "Receita líquida por unidade vendida", antes: "R$", resposta: 16.6 }
        ],
        explicacao: "De cada R$ 30,00, restaram R$ 16,60. É esse valor que paga a equipe."
      },
      {
        id: "preco",
        tipo: "escolher",
        titulo: "Decida o preço",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Jogos parecidos custam de R$ 25 a R$ 35. Você quer cobrar R$ 60. O que precisa mostrar?",
            opcoes: ["Que a equipe trabalhou muito", "Que o custo de produção foi maior que o previsto", "Um diferencial que o jogador perceba"],
            certa: "Um diferencial que o jogador perceba",
            porque: "O jogador compara valor, e não o esforço do estúdio."
          },
          {
            texto: "Por que lançar uma demonstração antes?",
            opcoes: ["Para gerar listas de desejos e receber opiniões", "Para dar o jogo completo", "Para vender o jogo completo antes de ele ficar pronto"],
            certa: "Para gerar listas de desejos e receber opiniões",
            porque: "As listas de desejos avisam o jogador no lançamento e nos descontos."
          },
          {
            texto: "Qual é a principal vantagem do preço regional?",
            opcoes: ["Cobrar mais dos brasileiros", "Adequar o valor ao poder de compra de cada país", "Manter o mesmo lucro por cópia em todos os países"],
            certa: "Adequar o valor ao poder de compra de cada país",
            porque: "Um preço só convertido do dólar pode ficar fora da realidade local."
          }
        ]
      }
    ]
  },
  8: {
    atividades: [
      {
        id: "formatos",
        tipo: "classificar",
        titulo: "Reconheça o formato",
        enunciado: "Ligue cada situação ao formato de anúncio.",
        grupos: [
          { nome: "Banner", itens: ["Faixa pequena no rodapé"] },
          { nome: "Intersticial", itens: ["Tela cheia entre duas fases"] },
          { nome: "Vídeo premiado", itens: ["Assistir para ganhar uma vida"] },
          { nome: "Jogável", itens: ["Testar outro jogo dentro do anúncio"] }
        ],
        explicacao: "O vídeo premiado costuma ser bem aceito, porque o jogador escolhe assistir e recebe algo em troca."
      },
      {
        id: "anuncios",
        tipo: "calcular",
        titulo: "Calcule a receita com anúncios",
        enunciado: "Dados simulados de um dia, só com anúncios.",
        dados: [["Impressões", "40.000"], ["eCPM", "R$ 12,00"], ["Usuários ativos no dia", "4.000"]],
        campos: [
          { rotulo: "Receita do dia", antes: "R$", resposta: 480 },
          { rotulo: "ARPDAU", antes: "R$", resposta: 0.12 },
          { rotulo: "Impressões por usuário", resposta: 10 }
        ],
        explicacao: "Aumentar o número de anúncios eleva a receita do dia, mas pode fazer o jogador desistir."
      },
      {
        id: "momento",
        tipo: "escolher",
        titulo: "Escolha o momento",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Onde o anúncio atrapalha menos?",
            opcoes: ["No meio de um salto difícil", "Em cima do botão de pular", "Entre uma fase e outra"],
            certa: "Entre uma fase e outra",
            porque: "Uma pausa natural não quebra o ritmo."
          },
          {
            texto: "O jogador pagou para remover anúncios. O que ele ainda pode ver?",
            opcoes: ["Todos os intersticiais", "O vídeo premiado, se escolher assistir", "Os intersticiais, mas só entre as fases"],
            certa: "O vídeo premiado, se escolher assistir",
            porque: "Deixe claro, antes da compra, o que será removido."
          },
          {
            texto: "O jogo é para crianças. O que muda?",
            opcoes: [
              "Nada, se o jogo for gratuito",
              "Há restrições a anúncios e à coleta de dados",
              "Os anúncios podem usar os dados se os pais jogarem junto"
            ],
            certa: "Há restrições a anúncios e à coleta de dados",
            porque: "Confira a lei e as regras da loja e da rede de anúncios."
          }
        ]
      }
    ]
  },
  9: {
    atividades: [
      {
        id: "passe",
        tipo: "classificar",
        titulo: "Respeita ou pressiona?",
        enunciado: "Classifique cada decisão de um passe de temporada.",
        grupos: [
          {
            nome: "Respeita o jogador",
            itens: ["O prazo aparece antes da compra", "O passe comprado não expira", "Metas aceitam vários modos de jogar"]
          },
          {
            nome: "Pressiona o jogador",
            itens: [
              "Contador vermelho piscando na tela",
              "Perder um dia zera o progresso",
              "Recompensa só para quem joga de madrugada"
            ]
          }
        ],
        explicacao: "O medo de ficar de fora (FOMO) aumenta o acesso por um tempo, mas também leva à fadiga e ao abandono."
      },
      {
        id: "horas",
        tipo: "calcular",
        titulo: "O passe cabe na rotina?",
        enunciado: "Passe simulado, em que o jogador só avança jogando.",
        dados: [["Níveis", "60"], ["Tempo por nível", "40 minutos"], ["Duração", "40 dias"]],
        campos: [
          { rotulo: "Total de horas", resposta: 40, depois: "h" },
          { rotulo: "Horas por dia", resposta: 1, depois: "h" }
        ],
        explicacao: "60 × 40 = 2.400 minutos, ou 40 horas. Uma hora todos os dias, sem falhar, é muito para quem trabalha e estuda."
      },
      {
        id: "design",
        tipo: "escolher",
        titulo: "A monetização muda o jogo",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O estúdio deixou o avanço mais lento para vender aceleradores. O que aconteceu?",
            opcoes: ["O jogo ficou mais profundo, porque passou a exigir planejamento", "A monetização piorou o design de propósito", "Nada mudou para quem não paga"],
            certa: "A monetização piorou o design de propósito",
            porque: "Criar um problema para vender a solução é um padrão manipulativo."
          },
          {
            texto: "Qual é o custo escondido de um passe por temporada?",
            opcoes: ["O preço da cápsula na loja", "As recompensas que os jogadores deixam de pegar", "Produzir conteúdo novo o tempo todo"],
            certa: "Produzir conteúdo novo o tempo todo",
            porque: "Se a equipe não dá conta, a temporada atrasa e o público percebe."
          }
        ]
      }
    ]
  },
  10: {
    atividades: [
      {
        id: "tipos",
        tipo: "classificar",
        titulo: "Diferencie os três",
        enunciado: "Leve cada exemplo para o conceito certo.",
        grupos: [
          { nome: "Advergame", dica: "O jogo existe para a marca", itens: ["Jogo de entregas criado por uma pizzaria"] },
          {
            nome: "Publicidade no jogo",
            dica: "A marca aparece em um jogo que já existe",
            itens: ["Placa de um banco no estádio do jogo de futebol"]
          },
          { nome: "Gamificação", dica: "Elementos de jogo fora de um jogo", itens: ["Cartão de pontos do supermercado"] }
        ],
        explicacao: "O advergame funciona melhor quando a ação do jogador combina com a mensagem da marca."
      },
      {
        id: "publisher",
        tipo: "ordenar",
        titulo: "Convença a publisher",
        enunciado: "Coloque o argumento na ordem.",
        itens: [
          "Quem é o público e que dado mostra isso",
          "Que jogo atende a esse público",
          "Em que plataforma ele está",
          "Como o jogo gera receita",
          "Por que esse modelo respeita o jogador"
        ],
        explicacao: "Cada decisão se apoia na anterior. É isso que a rubrica chama de coerência."
      },
      {
        id: "cuidados",
        tipo: "escolher",
        titulo: "Revise a campanha",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O advergame parece um jogo comum e não informa que é propaganda. Qual é o problema?",
            opcoes: ["Falta um ranking", "Falta a identificação publicitária", "Falta um botão para comprar o produto"],
            certa: "Falta a identificação publicitária",
            porque: "O jogador tem direito de saber que está diante de publicidade."
          },
          {
            texto: "O jogo da marca é divertido, mas ninguém lembra o produto. O que falhou?",
            opcoes: ["A quantidade de fases em que a marca aparece no cenário", "A ligação entre a jogabilidade e a mensagem", "O preço"],
            certa: "A ligação entre a jogabilidade e a mensagem",
            porque: "Teste perguntando ao jogador o que ele entendeu."
          }
        ]
      }
    ]
  },
  11: {
    video: {
      youtube: "qs6R3zKzegI",
      titulo: "O que é SEO",
      duracao: "2 min 59 s",
      credito: "Escola de SEO",
      observe: "o que dessas ideias também serve para a página do seu jogo na loja?"
    },
    atividades: [
      {
        id: "siglas",
        tipo: "classificar",
        titulo: "SEO, SEM ou ASO?",
        enunciado: "Leve cada ação para a sigla certa.",
        grupos: [
          {
            nome: "SEO",
            dica: "Busca sem pagar anúncio",
            itens: ["Escrever um texto que responde à dúvida do jogador", "Deixar o site mais rápido"]
          },
          { nome: "SEM", dica: "Anúncio na busca", itens: ["Pagar para aparecer em “jogo de fazenda”"] },
          { nome: "ASO", dica: "Loja de aplicativos", itens: ["Testar um novo ícone", "Melhorar o título no Google Play"] }
        ],
        explicacao: "As três dependem das mesmas palavras que o jogador usa."
      },
      {
        id: "termos",
        tipo: "classificar",
        titulo: "Amplo ou específico?",
        enunciado: "Classifique cada termo de busca.",
        grupos: [
          { nome: "Amplo", dica: "Muita busca e muita concorrência", itens: ["jogo de terror", "jogo grátis"] },
          {
            nome: "Específico",
            dica: "Menos busca e mais intenção",
            itens: ["jogo de terror em escola brasileira", "jogo de fazenda offline para celular"]
          }
        ],
        explicacao: "Um estúdio pequeno costuma ter mais chance nos termos específicos."
      },
      {
        id: "pagina",
        tipo: "ordenar",
        titulo: "Organize a página na Steam",
        enunciado: "Coloque os elementos na ordem em que o jogador decide.",
        itens: [
          "Cápsula chama a atenção na lista",
          "Trailer mostra a jogabilidade no início",
          "Descrição curta diz gênero e diferencial",
          "Botão convida para a lista de desejos"
        ],
        explicacao: "Teste com alguém de fora: em dez segundos, a pessoa consegue dizer o gênero e o diferencial?"
      },
      {
        id: "ia",
        tipo: "escolher",
        titulo: "Apareça nas respostas de IA",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "O que ajuda um assistente de IA a descrever bem o seu jogo?",
            opcoes: [
              "Textos diferentes em cada site, para aparecer em mais buscas",
              "Informações claras e iguais no site, na loja e no press kit",
              "Repetir a palavra jogo cem vezes"
            ],
            certa: "Informações claras e iguais no site, na loja e no press kit",
            porque: "Informações diferentes em cada lugar geram respostas erradas."
          },
          {
            texto: "Qual é a melhor primeira frase da página?",
            opcoes: [
              "Jogo de quebra-cabeça em que você conserta relógios que voltam no tempo",
              "Uma experiência única e inesquecível",
              "Uma aventura épica, emocionante e inovadora, feita por apaixonados por jogos"
            ],
            certa: "Jogo de quebra-cabeça em que você conserta relógios que voltam no tempo",
            porque: "Ela diz o gênero e o que há de diferente."
          }
        ]
      }
    ]
  },
  12: {
    video: {
      youtube: "rLY29BGmtBs",
      titulo: "A gamescom latam 2026 em números",
      duracao: "1 min 9 s",
      credito: "gamescom latam",
      observe: "que números ajudariam um estúdio pequeno a decidir se vale participar?"
    },
    atividades: [
      {
        id: "eventos",
        tipo: "classificar",
        titulo: "Escolha o evento",
        enunciado: "Ligue cada objetivo ao tipo de evento.",
        grupos: [
          { nome: "Feira", itens: ["Ver o público jogando no estande"] },
          { nome: "Rodada de negócios", itens: ["Conversar com publishers em horários marcados"] },
          { nome: "Festival digital de demos", itens: ["Receber listas de desejos sem viajar"] },
          { nome: "Premiação", itens: ["Ganhar um selo para usar na página"] }
        ],
        explicacao: "Defina o objetivo antes de pagar a inscrição."
      },
      {
        id: "press",
        tipo: "classificar",
        titulo: "O que vai no press kit?",
        enunciado: "Classifique cada item.",
        grupos: [
          {
            nome: "Vai no press kit",
            itens: ["Ficha técnica", "Imagens em alta resolução", "Logotipo com fundo transparente", "Contato para a imprensa"]
          },
          { nome: "Fica de fora", itens: ["Planilha de custos do estúdio", "Lista de bugs conhecidos"] }
        ],
        explicacao: "O jornalista precisa publicar sem ter de pedir nada. Deixe o link aberto e com os créditos."
      },
      {
        id: "pitch",
        tipo: "ordenar",
        titulo: "Monte o pitch de 30 segundos",
        enunciado: "Coloque as falas na ordem. O jogo é fictício.",
        itens: [
          "Oi, eu sou a Lia, do estúdio Maré.",
          "Fazemos um jogo de pesca em um rio que muda com a maré.",
          "É para quem gosta de jogos calmos, de sessões curtas.",
          "A demo está pronta, e o lançamento é em outubro.",
          "Posso te enviar o link agora?"
        ],
        explicacao: "Quem é, o que é, para quem, em que ponto está e qual é o pedido."
      },
      {
        id: "depois",
        tipo: "escolher",
        titulo: "Depois do evento",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Quando mandar mensagem aos contatos?",
            opcoes: ["Em poucos dias, lembrando a conversa", "Só no lançamento, para não incomodar antes da hora", "Todo dia, até responderem"],
            certa: "Em poucos dias, lembrando a conversa",
            porque: "Uma frase sobre o que conversaram ajuda a pessoa a lembrar."
          },
          {
            texto: "Muita gente travou na mesma parte da demo. O que isso indica?",
            opcoes: ["Um problema a corrigir antes de divulgar mais", "Que o público é ruim", "Que o jogo tem o desafio que os fãs procuram"],
            certa: "Um problema a corrigir antes de divulgar mais",
            porque: "Um evento também é um grande teste com usuários."
          }
        ]
      }
    ]
  },
  13: {
    atividades: [
      {
        id: "vaidade",
        tipo: "classificar",
        titulo: "Vaidade ou utilidade?",
        enunciado: "Classifique cada métrica para um estúdio que quer melhorar o jogo.",
        grupos: [
          {
            nome: "Útil",
            dica: "Ajuda a decidir",
            itens: ["Jogadores que voltam no 7º dia", "Fase em que mais pessoas desistem", "Compras por origem do tráfego"]
          },
          { nome: "De vaidade", dica: "Só impressiona", itens: ["Total de curtidas", "Visualizações sem saber de onde vieram"] }
        ],
        explicacao: "Pergunte: se este número mudar, o que faremos de diferente?"
      },
      {
        id: "retencao",
        tipo: "calcular",
        titulo: "Calcule a retenção",
        enunciado: "Dados simulados de quem instalou no mesmo dia.",
        dados: [
          ["Instalações", "500"],
          ["Voltaram no 1º dia", "200"],
          ["Voltaram no 7º dia", "75"],
          ["Voltaram no 30º dia", "25"]
        ],
        campos: [
          { rotulo: "Retenção D1", resposta: 40, depois: "%" },
          { rotulo: "Retenção D7", resposta: 15, depois: "%" },
          { rotulo: "Retenção D30", resposta: 5, depois: "%" }
        ],
        explicacao: "A maior queda ocorre logo no começo. Por isso os primeiros minutos do jogo merecem atenção."
      },
      {
        id: "utm",
        tipo: "completar",
        titulo: "Identifique a origem",
        enunciado: "Sobra uma peça.",
        frases: [
          "Em um link com UTM, [utm_source] diz de onde veio a visita, como instagram.",
          "[utm_medium] diz o tipo de canal, como email ou cpc.",
          "[utm_campaign] diz o nome da campanha."
        ],
        extras: ["utm_senha"],
        explicacao: "Use sempre a mesma escrita. Instagram e instagram aparecem como origens diferentes no relatório."
      },
      {
        id: "lgpd",
        tipo: "escolher",
        titulo: "Meça com responsabilidade",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Você quer saber em que fase as pessoas param. O que coletar?",
            opcoes: ["Nome completo e endereço", "O evento de início e fim de fase", "O tempo total de jogo de cada pessoa no mês"],
            certa: "O evento de início e fim de fase",
            porque: "Colete só o que será usado em uma decisão."
          },
          {
            texto: "O que é um parâmetro em um evento?",
            opcoes: ["O nome do relatório em que o evento aparece", "Um detalhe do evento, como o número da fase", "O nome do analista"],
            certa: "Um detalhe do evento, como o número da fase",
            porque: "Evento: fase_concluida. Parâmetro: fase = 3."
          }
        ]
      }
    ]
  },
  14: {
    video: {
      youtube: "mjizD6DkvH4",
      titulo: "O que é LTV e como calcular",
      duracao: "2 min 25 s",
      credito: "ACE Ventures",
      observe: "o que acontece com o LTV quando mais jogadores abandonam o jogo?"
    },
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
            opcoes: ["No anúncio, que precisa chamar mais atenção para receber cliques", "Na página da loja, que pode não cumprir o que o anúncio promete", "No servidor do jogo"],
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
  },
  15: {
    video: {
      youtube: "71LD3XyOVLY",
      titulo: "O que é tráfego pago",
      duracao: "2 min 26 s",
      credito: "O Novo Mercado",
      observe: "que dados do público você usaria para segmentar o anúncio do seu jogo?"
    },
    atividades: [
      {
        id: "objetivos",
        tipo: "classificar",
        titulo: "Combine objetivo e indicador",
        enunciado: "Leve cada indicador para o objetivo que ele mede.",
        grupos: [
          { nome: "Reconhecimento", itens: ["Pessoas alcançadas"] },
          { nome: "Tráfego", itens: ["Custo por clique"] },
          { nome: "Instalação", itens: ["Custo por instalação"] },
          { nome: "Conversão", itens: ["Custo por compra"] }
        ],
        explicacao: "Uma campanha com quatro objetivos não atinge nenhum. Escolha um."
      },
      {
        id: "teste",
        tipo: "calcular",
        titulo: "Compare dois anúncios",
        enunciado: "Dados simulados. Só a imagem mudou entre as versões.",
        dados: [["Anúncio A", "2.000 impressões e 40 cliques"], ["Anúncio B", "2.000 impressões e 60 cliques"]],
        campos: [
          { rotulo: "CTR do anúncio A", resposta: 2, depois: "%" },
          { rotulo: "CTR do anúncio B", resposta: 3, depois: "%" }
        ],
        explicacao: "B foi melhor em cliques. Antes de decidir, veja se os cliques viraram instalações e se a amostra é suficiente."
      },
      {
        id: "campanha",
        tipo: "ordenar",
        titulo: "Monte a campanha",
        enunciado: "Coloque as etapas na ordem.",
        itens: [
          "Definir um objetivo",
          "Escolher o público",
          "Escolher a rede",
          "Dividir a verba",
          "Criar duas versões do anúncio",
          "Definir a duração e a regra de decisão",
          "Publicar e acompanhar"
        ],
        explicacao: "A regra de decisão vem antes para você não escolher o vencedor pelo gosto."
      },
      {
        id: "decidir",
        tipo: "escolher",
        titulo: "Ajuste a rota",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "No teste A/B, você mudou a imagem, o texto e o público. O que dá para concluir?",
            opcoes: ["Que a imagem é melhor", "Que as três mudanças juntas sempre vão funcionar melhor", "Não dá para saber qual mudança fez efeito"],
            certa: "Não dá para saber qual mudança fez efeito",
            porque: "Mude uma variável por vez."
          },
          {
            texto: "O anúncio promete um jogo grátis, mas a página mostra um preço. O que vai acontecer?",
            opcoes: ["As pessoas saem da página, e a verba se perde", "A conversão aumenta, porque mais pessoas entram na página", "Nada, porque o clique já contou"],
            certa: "As pessoas saem da página, e a verba se perde",
            porque: "O anúncio e a página de destino precisam dizer a mesma coisa."
          }
        ]
      }
    ]
  },
  16: {
    atividades: [
      {
        id: "video",
        tipo: "ordenar",
        titulo: "Monte um vídeo de 20 segundos",
        enunciado: "Coloque as cenas na ordem.",
        itens: [
          "Gancho: o personagem cai em um buraco sem fundo",
          "Mostra a jogada que salva o personagem",
          "Texto na tela: “cada queda muda o mapa”",
          "Convite: “adicione à lista de desejos”"
        ],
        explicacao: "O gancho vem nos primeiros segundos. Inclua legendas, porque muita gente assiste sem som."
      },
      {
        id: "anuncio",
        tipo: "classificar",
        titulo: "Encontre as partes do anúncio",
        enunciado: "Leve cada trecho para o elemento certo.",
        grupos: [
          { nome: "Título", itens: ["“Você tem 60 segundos para fugir”"] },
          { nome: "Argumento", itens: ["“Mais de 100 salas que nunca se repetem”"] },
          { nome: "Chamada para ação", itens: ["“Baixe a demo grátis”"] },
          { nome: "Identificação de publicidade", itens: ["“Publicidade paga”"] }
        ],
        explicacao: "A chamada deve pedir uma única ação."
      },
      {
        id: "criadores",
        tipo: "escolher",
        titulo: "Escolha o criador",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Qual criador combina mais com um jogo de quebra-cabeça de um estúdio pequeno?",
            opcoes: [
              "Canal de 2 milhões sobre futebol",
              "Perfil com muitos seguidores e nenhum comentário",
              "Canal de 8 mil inscritos que só fala de quebra-cabeça"
            ],
            certa: "Canal de 8 mil inscritos que só fala de quebra-cabeça",
            porque: "Afinidade e engajamento costumam valer mais do que alcance."
          },
          {
            texto: "O estúdio pagou pelo vídeo. O que não pode faltar?",
            opcoes: ["Um elogio combinado antes com o estúdio", "O aviso claro de que é publicidade", "A opinião do estúdio"],
            certa: "O aviso claro de que é publicidade",
            porque: "O aviso vale também quando o pagamento é em produto."
          },
          {
            texto: "Você usou IA para criar a imagem do anúncio. O que conferir?",
            opcoes: ["Só as cores e o tamanho, porque a imagem criada por IA não tem dono", "Direitos, erros visuais e se ela mostra o jogo de verdade", "Nada, porque a IA já conferiu"],
            certa: "Direitos, erros visuais e se ela mostra o jogo de verdade",
            porque: "Uma imagem que não corresponde ao jogo gera reembolso e avaliação ruim."
          }
        ]
      }
    ]
  },
  17: {
    video: {
      youtube: "SjNMKb46n80",
      titulo: "Como montar uma análise SWOT",
      duracao: "2 min 19 s",
      credito: "Sebrae Talks",
      observe: "o que está dentro do estúdio e o que vem de fora dele?"
    },
    atividades: [
      {
        id: "concorrentes",
        tipo: "classificar",
        titulo: "Direto ou indireto?",
        enunciado: "Seu jogo é de fazenda, calmo, para computador. Classifique cada concorrente.",
        grupos: [
          { nome: "Direto", dica: "Mesma proposta", itens: ["Outro jogo de fazenda para computador"] },
          {
            nome: "Indireto",
            dica: "Disputa o mesmo tempo ou desejo",
            itens: ["Jogo calmo de decorar casas", "Série relaxante no streaming"]
          },
          { nome: "Não concorre", itens: ["Simulador profissional de voo"] }
        ],
        explicacao: "Os indiretos mostram com o que o público relaxa quando não está no seu jogo."
      },
      {
        id: "swot",
        tipo: "classificar",
        titulo: "Preencha a matriz SWOT",
        enunciado: "Leve cada frase para o quadrante certo.",
        grupos: [
          { nome: "Força", dica: "Interna e positiva", itens: ["A equipe tem um artista premiado"] },
          { nome: "Fraqueza", dica: "Interna e negativa", itens: ["Não há dinheiro para anúncios"] },
          { nome: "Oportunidade", dica: "Externa e positiva", itens: ["Um festival abriu inscrições para jogos calmos"] },
          { nome: "Ameaça", dica: "Externa e negativa", itens: ["Um jogo parecido sai no mesmo mês"] }
        ],
        explicacao: "Interno é o que o estúdio controla. Externo acontece com ou sem ele."
      },
      {
        id: "leitura",
        tipo: "escolher",
        titulo: "Interprete a concorrência",
        enunciado: "Escolha a melhor resposta para cada caso.",
        perguntas: [
          {
            texto: "Várias avaliações negativas do concorrente reclamam da falta de legendas. O que isso representa?",
            opcoes: ["Um motivo para não pôr legendas", "Uma oportunidade para o seu jogo", "Uma prova de que o gênero acabou"],
            certa: "Uma oportunidade para o seu jogo",
            porque: "O que se repete nas avaliações mostra necessidades não atendidas."
          },
          {
            texto: "Um site estima que o concorrente vendeu 50 mil cópias. Como usar o número?",
            opcoes: ["Como dado oficial, porque o número está publicado", "Como meta mínima do seu jogo", "Como estimativa, informando a fonte e o método"],
            certa: "Como estimativa, informando a fonte e o método",
            porque: "Só o estúdio e a loja conhecem o valor exato."
          },
          {
            texto: "Qual frase posiciona melhor o jogo?",
            opcoes: [
              "O jogo de fazenda mais completo, bonito e divertido do mundo, para todas as idades",
              "Para quem tem 15 minutos por dia, uma fazenda que cresce sem cobrança",
              "Um jogo para todas as pessoas"
            ],
            certa: "Para quem tem 15 minutos por dia, uma fazenda que cresce sem cobrança",
            porque: "Ela diz para quem é e o que tem de diferente."
          }
        ]
      }
    ]
  }
};
