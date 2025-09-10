//11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. 
const nombre1 = prompt("ingrese el primer nombre");
const edad1 = parseInt(prompt("ingrese la edad del primer nombre"));

const nombre2 = prompt("ingrese el segundo nombre");
const edad2 = parseInt(prompt("ingrese la edad del segundo nombre"));
const nombre3 = prompt("ingrese el tercer nombre");
const edad3 = parseInt(prompt("ingrese la edad del tercer nombre"));

console.log(edad1,edad2,edad3);
console.log(Math.max(edad1, edad2, edad3));
const edadMaxima = Math.max(edad1, edad2, edad3);
if (edadMaxima === edad1) {
    document.writeln(`La persona mas grande es ${nombre1} y tiene ${edadMaxima} años`);
}else if (edadMaxima === edad2) {
    document.writeln(`La persona mas grande es ${nombre2} y tiene ${edadMaxima} años`);
}else {
    document.writeln(`La persona mas grande es ${nombre3} y tiene ${edadMaxima} años`);
}   