//document -> esto es un objeto existente en JS

const mainTitle = document.getElementById("titulo-principal")

console.log(mainTitle.innerHTML)

mainTitle.innerHTML = "TITULO CAMBIADO!!!"

mainTitle.innerHTML = "Buen dia!"

mainTitle.innerHTML = "Buenas noches!"


function guardar(){
    const nombreUsuario = document.getElementById("nombre-usuario")

    const nombre = nombreUsuario.value

   console.log("nombre=", nombre)
}

const btnGuardar = document.getElementById("btn-guardar")

btnGuardar.addEventListener("click", guardar)

function mostrar() {

    console.log("Entre a la funcion Mostrar")

    const contrasenia = document.getElementById("contrasenia")

    const passwd = contrasenia.value

    console.log("contrasenia=", passwd)

}

const btnMostrar = document.getElementById("btn-mostrar-contrasenia")

btnMostrar.addEventListener("click", mostrar)

// POO
// --> Clase (Atributos (Propiedades -> nombre, apellido, altura, edad, dni, ...) y metodos ( Acciones -> caminar, respirar, jugar, saltar, ...))


// Objeto ? ( Instancia de una clase )