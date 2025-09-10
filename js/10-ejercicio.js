//realiza un script que pida un  numero de filas y columnas y escriba una tabla
//dentro de cada una de las celdas su numero de fila y columna

const filas = parseInt(prompt("ingrese la cantidad de filas"));
const columnas = parseInt(prompt("ingrese la cantidad de columnas"));
let total = filas * columnas;   

document.writeln(`<table class="table table-striped-columns"><tbody>`);

for (let indiceFila = 1; indiceFila <= filas; indiceFila++){
  
    document.writeln(`<tr>`)
  
    for (let indiceColumnas = 1; indiceColumnas <= columnas; indiceColumnas++){    
        document.writeln(`<td>${total--}</td>`)

    }
  document.writeln(`</tr>`)
}
document.writeln(`</tbody></table>`);

// let total = filas * columnas;        
