// Simuladores das aulas desta disciplina. Os dados são inventados para estudo, e nada é enviado.
(function () {
  const { el, desafios, opcoes, dados, fixo, regua, reais, inteiro, montar } = Simulador;

  montar({
    preco: function (raiz) {
      const CUSTO = 38000;
      const cenarios = [["Pessimista", 0.6], ["Provável", 1], ["Otimista", 1.5]];
      const e = { preco: 60, desconto: 0, regional: false };
      const metas = desafios([
        "Cubra o custo do projeto no cenário provável.",
        "Cubra o custo até no cenário pessimista.",
        "Ache um desconto que vende mais cópias e deixa menos dinheiro."
      ], "Muito bem. O preço regional aproxima o jogo de quem ganha em real, e o desconto só ajuda quando as cópias a mais compensam o que cada uma deixa de render.");
      const nums = dados(["Preço no Brasil", "Preço no exterior", "Cópias", "Receita bruta", "Receita líquida", "Líquido por cópia"]);
      const barras = el("div", "sim-barras sim-cenarios");
      const linhas = cenarios.map(function (c) {
        const d = el("div");
        const b = el("div", "sim-barra");
        const v = el("strong");
        d.append(el("span", "", c[0]), b, v);
        barras.append(d);
        return { d: d, b: b, v: v };
      });
      const leitura = el("p", "sim-resumo");
      leitura.setAttribute("role", "status");

      // Modelo simplificado: no Brasil, a procura cai mais depressa quando o preço sobe.
      // A etiqueta de desconto também atrai alguma atenção extra.
      function vender(desconto) {
        const fora = e.preco * (1 - desconto);
        const brasil = fora * (e.regional ? 0.5 : 1);
        const atencao = 1 + desconto * (1 - desconto) * 0.2;
        const copiasFora = 1500 * Math.exp((25 - fora) / 45) * atencao;
        const copiasBrasil = 2500 * Math.exp((25 - brasil) / 16) * atencao;
        const bruta = copiasFora * fora + copiasBrasil * brasil;
        // Reembolsos de 8%, impostos de 10% e taxa da loja de 30%, nessa ordem.
        return { fora: fora, brasil: brasil, copias: copiasFora + copiasBrasil, bruta: bruta, liquida: bruta * 0.92 * 0.9 * 0.7 };
      }
      function atualizar() {
        const v = vender(e.desconto / 100);
        const cheio = vender(0);
        nums.mostrar([reais(v.brasil), reais(v.fora), inteiro(v.copias), "R$ " + inteiro(v.bruta), "R$ " + inteiro(v.liquida), reais(v.liquida / v.copias)]);
        cenarios.forEach(function (c, i) {
          const r = v.liquida * c[1];
          linhas[i].b.style.width = Math.min(100, r / 110000 * 100) + "%";
          linhas[i].v.textContent = (r >= CUSTO ? "✓ " : "") + "R$ " + inteiro(r);
          linhas[i].d.classList.toggle("cobre", r >= CUSTO);
        });
        const n = cenarios.filter(function (c) { return v.liquida * c[1] >= CUSTO; }).length;
        leitura.textContent = n === 3 ? "O custo de R$ 38.000 está coberto nos três cenários." : n ? "O custo de R$ 38.000 está coberto em " + n + " de 3 cenários." : "O custo de R$ 38.000 não está coberto em nenhum cenário.";
        if (v.liquida >= CUSTO) metas.cumprir(0);
        if (v.liquida * cenarios[0][1] >= CUSTO) metas.cumprir(1);
        if (e.desconto && v.copias > cheio.copias && v.liquida < cheio.liquida) metas.cumprir(2);
      }
      const painel = el("div", "sim-painel");
      painel.append(
        regua("Preço cheio", [10, 100, 1], e.preco, reais, function (v) { e.preco = v; atualizar(); }),
        regua("Desconto", [0, 75, 5], e.desconto, function (v) { return v + "%"; }, function (v) { e.desconto = v; atualizar(); }),
        opcoes("Preço no Brasil", [{ valor: false, texto: "Igual ao do exterior" }, { valor: true, texto: "Regional, pela metade" }], e.regional, function (v) { e.regional = v; atualizar(); })
      );
      raiz.append(
        el("p", "", "O projeto custou R$ 38.000. Escolha o preço, o desconto e a política para o Brasil e veja o que sobra para o estúdio."),
        metas.caixa, fixo(barras, leitura), painel, nums.dl,
        el("p", "sim-nota", "Os números são inventados, e a procura segue um modelo simplificado. A receita líquida já desconta reembolsos (8%), impostos (10%) e taxa da loja (30%). As barras mostram a receita líquida.")
      );
      atualizar();
    },

    anuncios: function (raiz) {
      const JOGADORES = 10000;
      // fator: quanto o intervalo entre anúncios preserva a retenção.
      const ritmos = { 1: 0.2, 2: 0.5, 3: 0.8, 5: 0.95, 0: 1 };
      const e = { ritmo: 1, premiado: false, banner: true, remover: false };
      const metas = desafios([
        "Passe de R$ 2.500 no primeiro dia e veja quantos jogadores voltam.",
        "Passe de R$ 13.000 em 30 dias.",
        "Mantenha a retenção em 19% ou mais, com pelo menos R$ 12.000 em 30 dias."
      ], "Muito bem. Muito anúncio rende no primeiro dia e espanta quem pagaria a conta no resto do mês. O vídeo premiado funciona porque o jogador escolhe assistir.");
      const nums = dados(["Retenção no 7º dia", "Receita no 1º dia", "Receita em 30 dias"]);
      const detalhes = dados(["Impressões por jogador, por dia", "ARPDAU", "Dias ativos por jogador"]);

      function atualizar() {
        const retencao = 0.2 * ritmos[e.ritmo] * (e.premiado ? 1.05 : 1) * (e.banner ? 0.96 : 1);
        const dias = 1 + 60 * retencao;
        const inter = e.ritmo ? 9 / e.ritmo : 0;
        const premiado = e.premiado ? 1.5 : 0;
        const banner = e.banner ? 10 : 0;
        // eCPM: intersticial R$ 20, vídeo premiado R$ 40 e banner R$ 2.
        const arpdau = (inter * 20 + premiado * 40 + banner * 2) / 1000;
        // Quem fica e se incomoda pode comprar a remoção, que deixa R$ 7 para o estúdio.
        const compras = e.remover && (inter || banner) ? JOGADORES * retencao * 0.05 * 7 : 0;
        const mes = JOGADORES * dias * arpdau + compras;
        nums.mostrar([(retencao * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%", "R$ " + inteiro(JOGADORES * arpdau), "R$ " + inteiro(mes)]);
        detalhes.mostrar([(inter + premiado + banner).toLocaleString("pt-BR", { maximumFractionDigits: 1 }), reais(arpdau), dias.toLocaleString("pt-BR", { maximumFractionDigits: 1 })]);
        if (JOGADORES * arpdau > 2500) metas.cumprir(0);
        if (mes > 13000) metas.cumprir(1);
        if (retencao >= 0.19 && mes >= 12000) metas.cumprir(2);
      }
      const painel = el("div", "sim-painel");
      painel.append(
        opcoes("Anúncio de tela cheia", [[1, "Depois de toda fase"], [2, "A cada 2 fases"], [3, "A cada 3 fases"], [5, "A cada 5 fases"], [0, "Nunca"]].map(function (o) { return { valor: o[0], texto: o[1] }; }), e.ritmo, function (v) { e.ritmo = v; atualizar(); }),
        opcoes("Também oferecer", [{ valor: "banner", texto: "Banner no rodapé" }, { valor: "premiado", texto: "Vídeo premiado" }, { valor: "remover", texto: "Compra para remover anúncios" }], ["banner"], function (v, sim) { e[v] = sim; atualizar(); }, true)
      );
      raiz.append(
        el("p", "", "Um jogo gratuito recebeu 10.000 jogadores novos. Decida como mostrar os anúncios e compare o primeiro dia com o mês."),
        metas.caixa, fixo(nums.dl), painel, detalhes.dl,
        el("p", "sim-nota", "Os números são inventados, e o modelo é simplificado: cada pessoa joga nove fases por dia. Em jogos para crianças, há restrições a anúncios e à coleta de dados.")
      );
      atualizar();
    },

    campanha: function (raiz) {
      // Modelo simplificado. "teto" é a verba a partir da qual o público começa a se repetir e o CPM sobe.
      const publicos = {
        amplo: { texto: "Todo mundo", cpm: 8, ctr: 1, conversao: 5, ltv: 3, teto: 5000 },
        genero: { texto: "Quem joga o gênero", cpm: 15, ctr: 2, conversao: 15, ltv: 6, teto: 2000 },
        parecidos: { texto: "Fãs de um jogo parecido", cpm: 30, ctr: 2.6, conversao: 20, ltv: 8, teto: 800 }
      };
      const anuncios = {
        exagera: { texto: "Promete mais do que o jogo tem", ctr: 1.5, conversao: 0.5, ltv: 0.7 },
        mostra: { texto: "Mostra o jogo de verdade", ctr: 1, conversao: 1, ltv: 1 }
      };
      const paginas = {
        fraca: { texto: "Texto genérico e poucas imagens", conversao: 0.6 },
        clara: { texto: "Clara, com vídeo e gênero no topo", conversao: 1 }
      };
      const escolha = { publico: "amplo", anuncio: "exagera", pagina: "fraca", verba: 1000 };
      const lucrou = new Set();
      const metas = desafios([
        "Faça a campanha dar lucro (ROI acima de zero).",
        "Traga pelo menos 300 jogadores novos, ainda com lucro.",
        "Pegue uma campanha com lucro e aumente só a verba até ela dar prejuízo."
      ], "Muito bem. O anúncio traz o clique, mas é a página que confirma a promessa. E mais verba nem sempre traz mais lucro: quando o público se repete, cada jogador novo custa mais.");
      const nums = dados(["Impressões", "Cliques", "Jogadores novos", "CTR", "CPC", "Conversão", "CAC", "LTV", "ROI"]);
      const barras = el("div", "sim-barras");
      const linhas = ["Investimento", "Retorno"].map(function (n) {
        const d = el("div");
        const b = el("div", "sim-barra");
        const v = el("strong");
        d.append(el("span", "", n), b, v);
        barras.append(d);
        return { b: b, v: v };
      });
      const leitura = el("p", "sim-resumo");
      leitura.setAttribute("role", "status");
      const verba = el("input");
      verba.type = "range";
      verba.min = 200;
      verba.max = 5000;
      verba.step = 100;
      verba.value = escolha.verba;
      const rotulo = el("label", "sim-verba");
      const valor = el("strong");
      rotulo.append(el("span", "", "Verba da campanha: "), valor, verba);

      function atualizar() {
        const p = publicos[escolha.publico];
        const a = anuncios[escolha.anuncio];
        const g = paginas[escolha.pagina];
        const cpm = p.cpm * (1 + Math.max(0, escolha.verba - p.teto) / 2500);
        const impressoes = escolha.verba / cpm * 1000;
        const ctr = p.ctr * a.ctr;
        const cliques = impressoes * ctr / 100;
        const conversao = p.conversao * a.conversao * g.conversao;
        const novos = cliques * conversao / 100;
        const cac = escolha.verba / novos;
        const ltv = p.ltv * a.ltv;
        const retorno = novos * ltv;
        const roi = (retorno - escolha.verba) / escolha.verba * 100;
        const porcento = function (v) { return v.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + "%"; };
        valor.textContent = reais(escolha.verba);
        nums.mostrar([inteiro(impressoes), inteiro(cliques), inteiro(novos), porcento(ctr), reais(escolha.verba / cliques), porcento(conversao), reais(cac), reais(ltv), porcento(Math.round(roi))]);
        const maior = Math.max(escolha.verba, retorno);
        [escolha.verba, retorno].forEach(function (v, i) {
          linhas[i].b.style.width = v / maior * 100 + "%";
          linhas[i].v.textContent = reais(v);
        });
        const lucro = Math.round(roi) > 0;
        barras.classList.toggle("lucro", lucro);
        leitura.textContent = lucro
          ? "Lucro: cada jogador custa " + reais(cac) + " e gera " + reais(ltv) + "."
          : Math.round(roi) === 0
            ? "Empate: cada jogador custa praticamente o que gera."
            : "Prejuízo: cada jogador custa " + reais(cac) + " e gera só " + reais(ltv) + ".";
        const combinacao = escolha.publico + escolha.anuncio + escolha.pagina;
        if (lucro) {
          lucrou.add(combinacao);
          metas.cumprir(0);
          if (Math.round(novos) >= 300) metas.cumprir(1);
        } else if (Math.round(roi) < 0 && lucrou.has(combinacao)) metas.cumprir(2);
      }
      function grupo(titulo, tabela, campo) {
        return opcoes(titulo, Object.keys(tabela).map(function (k) { return { valor: k, texto: tabela[k].texto }; }), escolha[campo], function (v) {
          escolha[campo] = v;
          atualizar();
        });
      }
      verba.addEventListener("input", function () {
        escolha.verba = Number(verba.value);
        atualizar();
      });
      const painel = el("div", "sim-painel");
      painel.append(grupo("Público", publicos, "publico"), grupo("Anúncio", anuncios, "anuncio"), grupo("Página da loja", paginas, "pagina"));
      raiz.append(
        el("p", "", "A campanha do seu jogo está dando prejuízo. Mude as decisões e a verba e acompanhe os indicadores."),
        metas.caixa, fixo(barras, leitura), painel, rotulo, nums.dl,
        el("p", "sim-nota", "Os números são inventados, e o modelo é simplificado. O LTV aqui é o que cada jogador deixa em média, e a campanha é o único gasto.")
      );
      atualizar();
    }
  });
})();
