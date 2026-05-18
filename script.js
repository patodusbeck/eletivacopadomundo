function calcular(){
  
let time = document.getElementById("time").value;

let jogos = Number(document.getElementById("jogos").value);

let vitorias = Number(document.getElementById("vitorias").value);

let empates = Number(document.getElementById("empates").value);

let. gols = Number(document.getElementById("gols").value);

// cálculo do aproveitamento
let aproveitamento = ((vitorias * 3 + empates) / (jogos * 3)) * 100;

// cálculo da média
let media = gols / jogos;

document.getElementById("resultado").innerHTML =
'Seleção: $(time} <br>Aproveitamento: ${aproveitamento.toFixed(1)}% <br>Média de gols: $(media.toFixed(1)}';
}