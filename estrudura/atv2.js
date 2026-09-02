let nome = prompt("Fale seu nome:");
let nota1 = parseFloat(prompt("Qual sua primeira nota?"));
let nota2 = parseFloat(prompt("Qual sua segunda nota?"));
let media = (nota1 + nota2) / 2;


const MEDIA_MINIMA = 7;

let notaRecuperacao = null; 
let situacao = ""; 
if (media >= MEDIA_MINIMA) {
    situacao = "APROVADO";
    
} else if (media >= 5 && media < MEDIA_MINIMA) {

    notaRecuperacao = parseFloat(prompt("Você ficou de recuperação. Qual a sua nota de recuperação?"));
    

    if (notaRecuperacao >= 5) {
        situacao = "APROVADO (na recuperação)";
    } else {
        situacao = "REPROVADO (na recuperação)";
    }
    
} else {
    situacao = "REPROVADO";
}


console.log(`Nome do aluno: ${nome}`);
console.log(`Nota 1: ${nota1}`);
console.log(`Nota 2: ${nota2}`);
console.log(`Média: ${media}`);


if (notaRecuperacao !== null) {
    console.log(`Nota de Recuperação: ${notaRecuperacao}`);
}

console.log(`Situação do Aluno: ${situacao}`);