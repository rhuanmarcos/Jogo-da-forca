var palavra;
palavra = Math.random()*5;
palavra = parseInt(palavra);

var espacoemBranco;

var rodada;
rodada = 0;

var preencher1;
preencher1 = 0;

var preencher2;
preencher2 = 0;

var continuar;
continuar = 0;

var fim;
fim = 0;


if (palavra == 0) {
    palavra = ["a","l","e","m","a","n","h","a",""];
    espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ","_ ","_ ",""];
} else if (palavra == 1) {
    palavra = ["c","o","r","e","i","a","-","d","o","-","s","u","l",""];
    espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ","- ","_ ","_ ","- ","_ ","_ ","_ ",""];
} else if (palavra == 2) {
    palavra = ["e","s","t","a","d","o","s","-","u","n","i","d","o","s",""];
    espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ","_ ","- ","_ ","_ ","_ ","_ ","_ ","_ ",""];
} else if (palavra == 3) {
    palavra = ["j","a","p","a","o",""];
    espacoemBranco = ["_ ","_ ","_ ","_ ","_ ",""];
} else if (palavra == 4) {
    palavra = ["f","r","a","n","c","a",""];
    espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ",""];
} else {

}

while (espacoemBranco[preencher1] != "") {
    document.getElementById("palavra").innerHTML += espacoemBranco[preencher1];
    preencher1++;
}

function forquinha(params) {
    var jogador;

    jogador = document.getElementById("jogador").value;
    continuar = 0;

    if (fim == 0 && (jogador == "a" || jogador == "b" || jogador == "c" || jogador == "d" || jogador == "e" || jogador == "f" || jogador == "g" || jogador == "h" || jogador == "i" || jogador == "j" || jogador == "k" || jogador == "l" || jogador == "m" || jogador == "n" || jogador == "o" || jogador == "p" || jogador == "q" || jogador == "r" || jogador == "s" || jogador == "t" || jogador == "u" || jogador == "v" || jogador == "w" || jogador == "x" || jogador == "y" || jogador == "z")) {
        preencher2 = 0;
       while (palavra[preencher2] != "") {
        if (palavra[preencher2] == jogador) {
            espacoemBranco[preencher2] = jogador;
            preencher1 = 0;
            document.getElementById("palavra").innerHTML = "";
        while (espacoemBranco[preencher1] != "") {
            document.getElementById("palavra").innerHTML += espacoemBranco[preencher1]+" ";
            preencher1++;
        }
    }
            preencher2++;
        }
        if (jogador != palavra[0] && jogador != palavra[1] && jogador != palavra[2] && jogador != palavra[3] && jogador != palavra[4] && jogador != palavra[5] && jogador != palavra[6] && jogador != palavra[7] && jogador != palavra[8] && jogador != palavra[9] && jogador != palavra[10] && jogador != palavra[11] && jogador != palavra[12] && jogador != palavra[13]) {
            rodada++;
            if (rodada <= 6) {
                document.getElementById("forca").src = "imagens/"+rodada+".png";
                document.getElementById("descarte").innerHTML += " "+jogador;
            }
            if (rodada == 6) {
                fim = 1;
                document.getElementById("reiniciar").innerHTML = "<button onclick='reiniciar()'>Reiniciar</button>";
                document.getElementById("resultado").innerHTML = "F você PERDEU";
                document.getElementById("resposta").innerHTML = "Resposta: ";
                preencher1 = 0;
                while (espacoemBranco[preencher1] != "") {
                    document.getElementById("resposta").innerHTML += palavra[preencher1];
                    preencher1++;
                }
            }
        }
        document.getElementById("jogador").value = "";
    }

    preencher1 = 0;
    while (espacoemBranco[preencher1] != "") {
        if (espacoemBranco[preencher1] == "_ ") {
            continuar = 1;
        }
        preencher1++;
    }
    if (continuar == 0) {
        fim = 1;
        document.getElementById("reiniciar").innerHTML = "<button onclick='reiniciar()'>Reiniciar</button>";
        document.getElementById("resultado").innerHTML = "GG EASY!";
    }
}

function reiniciar(params) {
    palavra = Math.random()*5;
    palavra = parseInt(palavra);
    rodada = 0;
    preencher1 = 0;
    preencher2 = 0;
    continuar = 0;
    fim = 0;


    if (palavra == 0) {
        palavra = ["a","l","e","m","a","n","h","a",""];
        espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ","_ ","_ ",""];
    } else if (palavra == 1) {
        palavra = ["c","o","r","e","i","a","-","d","o","-","s","u","l",""];
        espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ","- ","_ ","_ ","- ","_ ","_ ","_ ",""];
    } else if (palavra == 2) {
        palavra = ["e","s","t","a","d","o","s","-","u","n","i","d","o","s",""];
        espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ","_ ","- ","_ ","_ ","_ ","_ ","_ ","_ ",""];
    } else if (palavra == 3) {
        palavra = ["j","a","p","a","o",""];
        espacoemBranco = ["_ ","_ ","_ ","_ ","_ ",""];
    } else if (palavra == 4) {
        palavra = ["f","r","a","n","c","a",""];
        espacoemBranco = ["_ ","_ ","_ ","_ ","_ ","_ ",""];
    }

    document.getElementById("palavra").innerHTML = "";
    document.getElementById("descarte").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
    document.getElementById("resposta").innerHTML = "";
    document.getElementById("jogador").value = "";
    document.getElementById("forca").src = "imagens/0.png";
    document.getElementById("reiniciar").innerHTML = "";
    

    while (espacoemBranco[preencher1] != "") {
        document.getElementById("palavra").innerHTML += espacoemBranco[preencher1];
        preencher1++;
    }
}