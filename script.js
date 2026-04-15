const container = document.querySelector(`#container`)


const card = document.createElement(`div`)
card.id = "card"
container.appendChild(card)


const titulo = document.createElement(`h3`)
titulo.id = `titulo`
card.appendChild(titulo)


const descricao = document.createElement(`p`)
descricao.id = `descricao`
card.appendChild(descricao)


const imagem = document.createElement(`img`)
imagem.id = `imagem`
card.appendChild(imagem)


const preco = document.createElement(`h4`)
preco.id = `preco`
card.appendChild(preco)

  


//const card= document.createElement(`div`)
card.setAttribute(`class`, `card`)
//const formulario = document.createElement(`from`)
//const inputText = document.createElement(`inpot`)
//formulario.append(inputText)
//inputText.setAttribute(`type`,`email`)
//container.append(card)
//const titulo = document.createElement(`h1`)
//const titulo = document.createElement(`p`)
//const imagem = document.createElement(`img`)
//const preco= document.createElement(`p`)
//card.append(titulo,descricao,imagem,preco)



//container.append(titulo)
  function atualizarDados(){
    titulo.textContent = products[contador].titulo
    descricao.textContent = products[contador].descricao
    imagem.setAttribute(`src`, products[contador].images[0])
    preco.textContent = products[contador].preco
}

let contador = 0


let products = []   
fetch('https://dummyjson.com/products?select=id,titulo,descricao,imagem,preco')
.then((dados) => dados.json())
.then((dados) => {
    products= dados.products
      atualizarDados()
})
const avancar = document.createElement(`butto`)
const voltar = document.createElement(`button`)

avancar.addEventListener(`click`,()=>{
    contador ++
    atualizarDados()
})

voltar.addEventListener(`click`,()=>{
    contador --
    atualizarDados()
})