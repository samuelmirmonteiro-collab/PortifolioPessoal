//o valor irá vir do input do user
/* const botao = document.getElementById("btncalcular");

const campoResultado = document.getElementById("resultado");

botao.addEventListener("click", () =>{

const num1 = Number(document.getElementById("nota 1").value);


const num2 = Number(document.getElementById("nota 2").value);
const media = (num1 + num2)/2;
}); */
const botao = document.getElementById("btnVerTabuada");
const campoResultado = document.getElementById("resultado");
botao.addEventListener("click", () =>{
const num = Number(document.getElementById("numero").value);
for(i = 1; i <= 10; i = i + 1 ){
    i = f;
  let resultado = num * i;
  
  campoResultado.textContent += `${i} X ${num} = ${resultado}\r`;
  campoResultado.style.color = "black";

 
}
})
/*if(media >= 7){
    campoResultado.textContent = `Média ${media.toFixed(1)} - Aprovado`;
    campoResultado.style.color = "green";
}else{
    campoResultado.textContent = `Média ${media.toFixed(1)} - Reprovado`;
    campoResultado.style.color = "red";
}

})*/

