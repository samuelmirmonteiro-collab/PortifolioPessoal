const formContato = document.getElementById("formContato");

const feedback = document.getElementById("feedbackContato");

formContato.addEventListener("submit", (event) => {
    //Impedir da pagina recarregar sem as informações
    event.preventDefault();

    const nome = document.getElementById("nomeVisitante").value.trim();
    const mensagem = document.getElementById("msgVisitante").value.trim();
    //const nomeErro = document.getElementById("nomeErro");
    //const mensagemErro = document.getElementById("mensagemErro");
    //validador para verificar se o campo esta vazio ou não

    if(nome === "" || mensagem === ""){
        feedback.textContent = "Mensagem Inválida! Por favor insira as informações corretas!";
        feedback.style.color = "red";
    return;
    }

   /*}else if(mensagem === ""){
        mensagemErro.textContent = "Mensagem invalida, por favor coloque alguma mensagem!";
        mensagemErro.style.color = "red";
        mensagemErro.reset()

     }else{
           //formatar campo telefone*/
    const telefone = "5534996559269";
    const textoFormatado = "Texto vai aqui";

    //Formato url do whatsapp
    const urlWhatsapp = `http://api.whatsapp.com/send/?phone=${telefone}&$text=${encodeURIComponent(textoFormatado)}`;

    feedback.textContent = "Redirecionado para o ZapZap..."
    feedback.style.color = "#4ade80";

    window.open(urlWhatsapp, "_blank");
    formContato.reset();


});
