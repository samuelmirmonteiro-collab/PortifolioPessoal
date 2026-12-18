// comentar uma linha "//"
//* funciona pra comentar um bloco de textO "*\\"


    console.log("hello world");
    console.log(10 + 5);

    const numero1 = 10;

    const numero2 = 25;

    console.log("Resultado da soma: ", numero1 + numero2);

    document.getElementById("status").textContent = "JavaScript funfa o baguio aí";

    // Const: valor fixo (não pode ser retribuido durante o código)
    const escola = "Senac Minas";
    const ano = "2026";

    // let: valor variável
    let pontuacao = 0;
    pontuacao = 10;

    // Tipos primitivos principais

    const nome = "Mirandinha"; // Varchar
    const idade = "16"; // Numero
    const aprovado = true; // Boolean

    // Template de Strings "``" Crase
    console.log(`Aluno: ${nome} | Idade: ${idade} | Pontos: ${pontuacao}`);

    // operadores aritméricos
    const soma = 10 + 5;

    const resto = 10 % 3;

    console.log(nome);
    console.log(resto);

    // completar aqui


    // Estruturas Condicionais
    // if | elseif | else
    
    /* if(condição){
    lógica
} else{} */

if(pontuacao >= 7){
    console.log("Reprovado");
}else if(pontuacao > 7){
    console.log("Aprovado");
}else{
    console.log("Recuperação");
}

// Laços de Repetição (FOR e WHILE)
// Contagem de numeros

for (let i = 0; i <= 10; i++){
    console.log(`Contando os numeros:  ${i}` );
}

let tentativas = 3;

while(tentativas > 0){
    console.log(`Restam ${tentativas} tentativas`);
    tentativas--;
}

// estrutura de dados arrays e objetos

// array: lista ordenada por indice;
// sempre começa no 0;

const linguagens = ["HTML","CSS","JavaScript", "Java"];
linguagens.push("Python");
console.log(linguagens[3]);
console.log(linguagens.length);

// alguma coisa aí
const aluno = {
    nome: "Miranda",
    turma: "Tecnico em Informática 0097",
    ativo: true
}
console.log(aluno.nome);
console.log(aluno.turma);
console.log(aluno.ativo);

//Funções (tradicioanais)

function calcularMedia(nota1, nota2){
    const media = (nota1 + nota2)/2;
    return media;
}

const resultado = calcularMedia(8, 6);
console.log(`Média Final: ${resultado}`);

//arrow function

const saudar = (pessoa) => {
    console.log(`Bem Vinde(oa), ${pessoa}!`);
}

saudar("osvaldo");