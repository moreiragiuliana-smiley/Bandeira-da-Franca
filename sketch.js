function setup() {
  createCanvas(600, 400);
  noStroke();
}

function draw() {
  // A largura de cada faixa é 1/3 da largura total
  let larguraFaixa = width / 3;

  // 1. Faixa Azul (Lado esquerdo)
  fill(0, 38, 84); 
  rect(0, 0, larguraFaixa, height);

  // 2. Faixa Branca (Centro)
  fill(255);
  rect(larguraFaixa, 0, larguraFaixa, height);

  // 3. Faixa Vermelha (Lado direito)
  fill(237, 41, 57);
  rect(larguraFaixa * 2, 0, larguraFaixa, height);
}