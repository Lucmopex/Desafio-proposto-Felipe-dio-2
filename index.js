// Projeto Calculadora de partidas rankeadas

// determinando a função

function rankingJogador (nome, vitorias, derrotas) {

    // Determinando o saldo de vitórias
    
    let saldoVitorias = vitorias - derrotas;

    
// Criando as variaveis

// Determinando no ranking de cada jogador pelo números de vitórias
// Criando Estruturas condicionais

let nivel;

if (saldoVitorias <10) {ranking = "Ferro"}

else if (saldoVitorias >=11 && saldoVitorias<=20){ranking = "Bronze"}

else if (saldoVitorias >=21 && saldoVitorias<=50){ranking = "Prata"}

else if (saldoVitorias >=51 && saldoVitorias<=80){ranking = "Ouro"}

else if (saldoVitorias >=81 && saldoVitorias<=90){ranking = "Diamante"}

else if (saldoVitorias >=91 && saldoVitorias<=100){ranking = "BLendario"};

else (nivel = "Imortal")

// Mensagem de retorno

return `O Heroi ${nome} tem saldo de vitórias de ${saldoVitorias} vitórias e seu nível é de ${ranking}!!!`;
}

let nickName = [
        "Valerius O Guerreiro", 
        "Malakor O Feiticeiro", 
        "Gimliur Barba-de-Ferro O Anão",
        "Lysandra A Elfa"
]
console.log(rankingJogador(nickName[0], 45, 10));  
console.log(rankingJogador(nickName[1], 120, 15)); 
console.log(rankingJogador(nickName[2], 15, 10));  
console.log(rankingJogador(nickName[3], 95, 2));   

