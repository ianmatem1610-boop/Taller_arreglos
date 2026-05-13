let edadesIzquierda = [];
let edadesDerecha = [];

function agregarEdad() {
    let txtEdad = document.getElementById("edad");
    let valorEdad = parseInt(txtEdad.value); 

    if (isNaN(valorEdad)) {
        alert("Por favor ingrese una edad válida");
    } else {
        edadesIzquierda.push(valorEdad); 
        txtEdad.value = ""; 
        pintarArregloIzquierda(); 
    }
}


function pintarArregloIzquierda() {
    let contenido = "";
    let tabla = document.getElementById("tablaIzquierda");

    for (let i = 0; i < edadesIzquierda.length; i++) {
        let edad = edadesIzquierda[i];
        contenido += "<tr>" +
            "<td>" + edad + "</td>" +
            "<td><button class='btn-eliminar' onclick='eliminarIzquierdo(" + i + ")'>Eliminar</button></td>" +
            "<td><button class='btn-mover' onclick='moverHaciaDerecha(" + i + ")'>➜</button></td>" +
            "</tr>";
    }
    tabla.innerHTML = contenido;
}

function eliminarIzquierdo(indice) {
    edadesIzquierda.splice(indice, 1); 
    pintarArregloIzquierda(); 
}

function pintarArregloDerecha() {
    let contenido = "";
    let tabla = document.getElementById("tablaDerecha");

    for (let i = 0; i < edadesDerecha.length; i++) {
        let edad = edadesDerecha[i];
        contenido += "<tr>" +
            "<td><button class='btn-mover' onclick='moverHaciaIzquierda(" + i + ")'>⬅</button></td>" +
            "<td>" + edad + "</td>" +
            "<td><button class='btn-eliminar' onclick='eliminarDerecho(" + i + ")'>Eliminar</button></td>" +
            "</tr>";
    }
    tabla.innerHTML = contenido;
}


function eliminarDerecho(indice) {
    edadesDerecha.splice(indice, 1);
    pintarArregloDerecha();
}


function moverHaciaDerecha(indice) {
    let edad = edadesIzquierda[indice]; 
    edadesDerecha.push(edad); 
    edadesIzquierda.splice(indice, 1); 
    
    pintarArregloIzquierda();
    pintarArregloDerecha();
}

function moverHaciaIzquierda(indice) {
    let edad = edadesDerecha[indice];
    edadesIzquierda.push(edad);
    edadesDerecha.splice(indice, 1);
    
    pintarArregloIzquierda();
    pintarArregloDerecha();
}