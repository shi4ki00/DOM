let elementoBotao = document.getElementById("Botao")
let i

function numero(){
    const elemento = document.getElementById("msg")

    for(i = 1;i <= 100;i++){
        i
        elemento.innerHTML += ` ${i} `
    }
}

elementoBotao.addEventListener("click",function(){
    numero()

})