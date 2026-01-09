function leitura() {
    valor1 = document.getElementById("valor1").value
    valor2 = document.getElementById("valor2").value
  
   if (valor1 > valor2) {
    document.getElementById("resultado").innerHTML = "O valor 1 é menor que o valor 2."
}   else if (valor1> valor2) {
    
}
    document.getElementById("resultado").innerHTML = "O valor 2 é maior que o valor 1."
}
document.getElementById("resultado").innerHTML = "Os valores são iguais."