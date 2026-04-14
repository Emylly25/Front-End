//Comando que exibe na tela ou comando de saída
console.log("Olá, mundo")

//Váriavel 
//let é possível mudar o conteúdo da variável
let nome = "Ana" // tipo string
let idade = 20 // tipo inteiro
let altura = 1.65 // tipo decimal
let maior_idade = true // tipo booleano
// const não permite mutações após a declaração
const data_nasci = "20/09/2005"

//exibir na tela as informações de ana
console.log("As informaçoes de:" + nome + "são: ")
if (maior_idade == "true "){
    let maior = "É maior de idade"
    console.log(maior)
} else{
    let menor = "É maior de idade "
    console.log(menor)
}

console.log(nome, idade, altura)

nome = "Maria"
console.log(nome)
