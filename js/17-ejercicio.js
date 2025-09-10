//Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.
const texto = prompt("Introduce un texto:");
let posicion = -1; //-1 indica que no se ha encontrado ninguna vocal
for (let p = 0; p < texto.length; p++) {
    const letra = texto[p].toLowerCase();  //toLowerCase para que no importe si es mayúscula o minúscula 
    if ("aeiouáéíóú".includes(letra)) {
        posicion = p;
        break;
    }          //break para salir del bucle al encontrar la primera vocal     
}
document.writeln(`La primera vocal está en la posición: ${posicion}`);
