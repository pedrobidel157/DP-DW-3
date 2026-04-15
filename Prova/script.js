const container = document.querySelector(`#container`)

const card = document.createElement(`div`)
card.id = "card"
container.appendChild(card)

const imagem = document.createElement(`img`)
imagem.id = "imagem"
card.appendChild(imagem)

const nome = document.createElement(`h2`)
nome.id = "nome"
card.appendChild(nome)

const email = document.createElement(`h5`)
email.id = "email"
card.appendChild(email)

const idade = document.createElement(`h4`)
idade.id = "idade"
card.appendChild(idade)


fetch('https://dummyjson.com/users?select=id,firstname,age,email,image,address')
.then((dados)=> dados.json())
.then((dados)=> console.log(dados))

