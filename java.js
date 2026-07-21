let timeout = null  

function cachorro() {
    fetch("https://dog.ceo/api/breeds/image/random")
        .then(res => res.json())
        .then(data => {
            let img = document.getElementById("cachorro")
            img.src = data.message
            img.style.display = "block"
        })
        .catch(() => {
            console.log("deu erro na imagem")
        })
}


function botao(){
    let nome = document.getElementById("nome").value
    let tele = document.getElementById("tele").value
    let email = document.getElementById("email").value
    let mensagem = document.getElementById("mensagem")
   

    clearTimeout(timeout);
      

    mensagem.innerText = ''

    let sorte = Math.floor(Math.random() * 2) + 1
    if( nome == '' || tele == '' || email == ''){
        mensagem.innerText = "tu não botou todos os dados"
        return
    }
    
    else{}

    let texto = [`obrigado por fazer esse formulario, ${nome}`,"nos, da Empresa de Faixada™, agradeçemos a vocé","Por ser tão ingenuo","absolutamente TODAS as suas contas foram hackeadas",`e tambem tem um espiao russo na tua casa`,"...",'é brincadeira, calma','aperta o botão denovo ai pra ver a outra versão']
    let texto2 = [`parabens, ${nome}, vocé realmente ganhou o dinheiro`,'...','vocé é bem sortudo mesmo','aperta o botão pra ver o outro final']



    if(sorte < 2){
        let i = 0
        function loop1 (){
            if(i < texto.length){
                mensagem.innerText = texto[i]
                i++
                timeout = setTimeout(loop1, 2200)
            }else { cachorro()}
        }
        loop1()
}
    else{
        let i = 0
        function loop2 (){
            if(i < texto2.length){
                mensagem.innerText = texto2[i]
                i++
                timeout = setTimeout(loop2, 2200)
            }else { cachorro()}
        }
        loop2()
    }
    
}
