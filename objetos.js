//const nombre = "Eli";
//const edad = 30;
//const altura = 1.50;


///////Creacion de un object literal
const persona = {
    nombre: "Eli",
    edad: 30,
    altura: 1.5
}

///imprimir el objeto
//console.log(persona)

//////Acceder a las propiedad de un objecto metodo 1
//Acceso de form punto
//console.log(persona.nombre)

//acceder a las propiedad por corchete metodo 2
//console.log(persona['edad']);

/////Agregar nuevas propiedades a el objeto
persona.genero = "masculino"

//console.log(persona);

/// eliminando promiedad del objecto
delete persona.altura;
//console.log(persona)

// Modifical el valor de una propiedad o llave
persona.nombre="Elizabeth"
//console.log(persona);


//Asignando el valor del la propiedad del objeto a una variable
//const nom = persona.nombre
//console.log(nom);

//destructuring
//metodo 1
//const {nombre} = persona;
//console.log(nombre)

//const{edad} = persona;
//console.log(edad)

///// metodo 2
const{nombre,edad} = persona;
console.log(nombre)
console.log(edad)



// sdajnfkjads
// sdljhfkjasdf
// j

