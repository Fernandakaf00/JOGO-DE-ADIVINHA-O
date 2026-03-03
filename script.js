function geraNumero(min,max){
min= Math.ceil(min);
max= Math.floor(max);
return Math.floor(Math.random() * (max - min) + min);
}

let numero = geraNumero(1, 10);
let tentativas = 3;

document.getElementById("btn-Adivinhar").addEventListener("click", function () {
    let palpite = Number(document.getElementById("palpite").value);

    let mensagem = document.getElementById("mensagem");


    if (tentativas > 0 ) {
        if (palpite === numero) {
            mensagem.textContent = "Parabéns você acertou, uhul!";
            return;
    
        } 

        tentativas --;

        if (tentativas === 0) {
            mensagem.textContent = "Ixxi, você perdeu, o número correto era " + numero;

        } else if (palpite > numero ) {
            mensagem.textContent = "Hummmm, eu diria que o número e menor ein, Suas tentativas restantes: " + tentativas;

        } else {
            mensagem.textContent = " Vamos dizer que o número e maior hehe, Suas tentativas restantes: " + tentativas;
        }
            } else {
                mensagem.textContent = "Eitaa, acabou suas chances.";
            }
    })


