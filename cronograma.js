// Datas, turmas e link dos slides de 2027/1.
// Para mudar uma data, altere só este arquivo: todas as páginas usam estes valores.
// (R) indica reposição aos sábados, ainda sujeita a confirmação.
const CRONOGRAMA = {
  ano: 2027,
  slides: "https://www.canva.com/design/DAHe3A-hgjk/GjBsbESktNyLa4jCFXbeOQ/view", // link público de visualização dos slides
  // Número do slide de abertura de cada aula no Canva, da aula 1 em diante.
  // Se você inserir ou apagar slides no Canva, atualize os números daqui para a frente.
  aberturas: [
    10, 16, 39, 52, 65, 76, 95, 107, 119, 122,
    144, 168, 188, 212, 236, 258, 280, 304, 306, 308
  ],
  turmas: ["Manhã"],
  aulas: {
    1: ["18/02"],
    2: ["25/02"],
    3: ["04/03"],
    4: ["06/03 (R)"],
    5: ["11/03"],
    6: ["18/03"],
    7: ["25/03"],
    8: ["01/04"],
    9: ["03/04 (R)"],
    10: ["08/04"],
    11: ["15/04"],
    12: ["22/04"],
    13: ["29/04"],
    14: ["06/05"],
    15: ["13/05"],
    16: ["20/05"],
    17: ["22/05 (R)"],
    18: ["03/06"],
    19: ["10/06"],
    20: ["17/06"]
  }
};

(function () {
  const { ano, slides, aberturas, turmas, aulas } = CRONOGRAMA;

  document.querySelectorAll("[data-aula]").forEach(function (el) {
    const datas = aulas[el.dataset.aula];
    if (datas) el.textContent = datas[Number(el.dataset.turma) || 0];
  });

  document.querySelectorAll("[data-slides]").forEach(function (el) {
    if (!slides) return;
    // data-slides="3" abre os slides já na aula 3. Vazio, abre no começo.
    const slide = aberturas[Number(el.dataset.slides) - 1];
    el.href = slides + (slide ? "#" + slide : "");
    el.hidden = false;
  });

  const aviso = document.getElementById("proxima-aula");
  if (!aviso) return;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const textos = [];
  turmas.forEach(function (turma, i) {
    const proxima = Object.keys(aulas).map(Number).sort(function (a, b) { return a - b; }).find(function (n) {
      const partes = aulas[n][i].slice(0, 5).split("/").map(Number);
      return new Date(ano, partes[1] - 1, partes[0]) >= hoje;
    });
    if (!proxima) return;
    textos.push((turmas.length > 1 ? turma + ": a" : "A") + "ula " + proxima + ", em " + aulas[proxima][i]);
    const linha = document.getElementById("aula-" + proxima);
    if (linha) linha.classList.add("proxima");
  });
  if (textos.length) {
    aviso.textContent = "Próxima aula. " + textos.join(". ") + ".";
    aviso.hidden = false;
  }
})();
