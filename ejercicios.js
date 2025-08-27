const animal = {
    raza: "Pastor Aleman",
    tamaño: "Grande",
    color: "Negro"
}
//console.log(animal)

///imprimir por separado
//console.log(animal.raza)
//console.log(animal.color)
//console.log(animal.tamaño)

//agregar variable
//animal.edad = "2 años"
//console.log(animal.edad)

// eliminar raza
//delete animal.raza
//console.log(animal)

////////////////////////////////////////

const usuario = {
    usario1: "Brissvey",
    email: "Brissvey@gmail.com",
    rol: "Programador"

}
const {usario1} = usuario;
console.log(usario1)

const {email} = usuario;
console.log(email)

const{rol} = usuario;
console.log(rol)
