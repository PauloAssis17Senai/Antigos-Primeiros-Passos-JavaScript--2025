let nomeUsuario = prompt("Digite seu nome")
alert(nomeUsuario)

// Cálculo de média
let nota1 = parseFloat(prompt("Digite a Primeira nota"))
let nota2 = parseFloat(prompt("Digite a segunda nota"))

let media = (nota1 + nota2)/2

if (media >= 7){
    console.log("Sua media é: " + media+"\naprovado")
}
else {
    console.log("sua media é: "+ media+"\nreprovado")
}
// alert ("Sua media é: " + media)
// console.log("Sua média é: " + media)