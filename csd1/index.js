//Criando variaveis:
//nome do heroi
let nome = "Sanoj";
//Nível do heroi Ferro a Radiante
let nivelDEheroi = "";
// xp que o heroi possui
let xpHeroi = Number(("Digite seu XP:"));
//
//verificando o xp para descobrir o nivel do heroi
if (xpHeroi <= 1000) {
    nivelDEheroi = "Ferro";
} else if (xpHeroi >= 1001 && xpHeroi <= 2000){
    nivelDEheroi = "Bronze"
} else if (xpHeroi >= 2001 && xpHeroi <= 5000){
    nivelDEheroi = "Prata"
} else if (xpHeroi >= 5001 && xpHeroi <=7000){
    nivelDEheroi = "Ouro"
} else if (xpHeroi >= 7001 && xpHeroi <= 8000){
    nivelDEheroi = "Platina"
} else if (xpHeroi >= 8001 && xpHeroi <= 9000){
    nivelDEheroi = "Ascendente"
} else if (xpHeroi >= 9001 && xpHeroi <= 10000){
    nivelDEheroi = "Imortal"
} else if (xpHeroi > 10001){
    nivelDEheroi = "Radiante"
}
// resultado do nivel do heroi
console.log(`O Herói de nome ${nome} está no nivel de ${nivelDEheroi}`);