/*

9- Crea un script que escriba los números del 1 al 500, que indique cuáles son múltiplos de 4 y de 9 y que cada 5 líneas muestre una línea horizontal. Por ejemplo :

1
2
3
4 (Múltiplo de 4)
5-
————————————————————-

6
7
8 (Múltiplo de 4)
9 (Múltiplo de 9)
10

*/

// IMPRIMOS UNA LÍNEA HORIZONTAL   
document.writeln("<hr>");
// DECLARAMOS LAS VARIABLES
let p;
let limite = 500;
let rep = 0;
// BUCLE DESDE 1 HASTA j
for (p = 1; p <= limite; p++) {
    // IMPRIMIMOS EL NÚMERO i
    document.writeln(p);
    // SI EL RESTO DE DIVIDIR i/4 ES IGUAL A 0
    if (p % 4 == 0) {
        document.writeln(" (Multiplo de 4)");
    }
    // SI EL RESTO DE DIVIDIR i/9 ES IGUAL A 0
    if (p % 9 == 0) {
        document.writeln(" (Multiplo de 9)");
    }
    // IMPRIMIMOS UN SALTO DE LÍNEA
    document.writeln("<br>");
    // SI ES MÚLTIPLO DE 5 IMPRIMIMOS UNA LÍNEA HORIZONTAL
    if (p % 5 == 0) {
        document.writeln("<hr>");
    }
}