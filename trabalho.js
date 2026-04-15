const container = document.querySelector(`#container`)


const card = document.createElement(`div`)
card.id = "card"
container.appendChild(card)


const titulo = document.createElement(`h3`)
titulo.id = `titulo`
card.appendChild(titulo)


const texto = document.createElement(`div`)
descricao.id = `descricao`
card.appendChild(texto)


const imagem = document.createElement(`img`)
imagem.id = `imagem`
card.appendChild(imagem)


const preco = document.createElement(`h4`)
preco.id = `preco`
card.appendChild(preco)


titulo.textContent = `Iphone 17 Pro Max`


descricao.textContent = `O iPhone 17 Pro Max é um smartphone premium da Apple com tela OLED de 6,9 polegadas e tecnologia ProMotion de até 120 Hz, oferecendo imagens muito fluidas e brilhantes.`


imagem.src = "https://m.media-amazon.com/images/I/51k0qRQFcuL._AC_SX342_SY445_QL70_ML2_.jpg"


preco.textContent = `R$12.000`




let contador = 0


let products = []
fetch('https://dummyjson.com/products?select=id,title,description,price,images')
.then(res => res.json())
.then(res => {products= res.products
    //console.log(res.product)
    pegarDados()
});
function pegarDados(){
if(!products.length ==0)return
   console.log(products[0])
}




const botaoFrente = document.createElement(`button`)
const botaoTras = document.createElement(`button`)
container.append(botaoFrente,botaoTras)


botaoFrente.textContent = `Avançar`
botaoTras.textContent = `Voltar`


botaoFrente.addEventListener(`click`, clicado)


function clicado(){
    contador ++
      botaoTras.textContent = contador
}