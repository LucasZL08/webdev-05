const btn = document.querySelector("#btnAdicionar");
const input = document.querySelector("#inputTexto");
const lista = document.querySelector("#listaFilmes");
 
let filmes = ["Carros 3", "Interstelar", "Pulp Fiction"]
//filmes.unshift("Star Wars")
//filmes[0] = "Harry Potter"
//console.log(filmes)
 
btn.addEventListener("click", function clicar(){
    let texto = input.value;
    input.value = ""
 
    filmes.push(texto)
 
    renderizarLista()
})
 
//READ
function renderizarLista(){
    lista.innerHTML = ""
 
    filmes.forEach(function pegarFilmes(elementoAtual, indice){
        let itemLista = document.createElement("li")
        itemLista.textContent = elementoAtual
        lista.append(itemLista)
 
        let btnAtualizar = document.createElement("button")
        btnAtualizar.textContent = "Add"
        btn.addEventListener("Click", atualizar(indice))
        itemLista.append(btnAtualizar)
    })
}
//UPDATE
function atualizar(){
   
}
 
//DELETE
function remover(){
 
}
 
 
 
renderizarLista()