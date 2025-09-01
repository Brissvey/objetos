const estudiante = {
    nombre: "Juan",
    apellido: "Cruz",
    edad: "27 años",
    direccion:{
        pais:"El salvador",
        calle:"Los almendros",
        numcasa: 27

    }

}

//Acceso al objeto
//console.log(estudiante['direccion'])

//Agregamos nueva propieda al objeto
estudiante.cloorOjos="Azules",
//console.log(estudiante)

//Agregamos nuva propieda el objeto anidado
estudiante.direccion.postal=503
//console.log(estudiante['direccion']);

//modeficar propieda de un objeto anidado
estudiante.direccion.numcasa=20
//console.log(estudiante.direccion)

//Eliminando propiedad del objeto anidado
delete estudiante.direccion.numcasa
//console.log(estudiante.direccion)



///////////////////////////// Ejercicios tienda online
// const producto = {
//     nombre: "Tele",
//     precio: "$100",
//     categoria: "Comida",
//     inventario:{
//         stock:50,
//         proveedor:"Sony",
//         ubicacion:"El salvador",
//         Historial:{
//             fechaIngreso:"1-9-2025",
//             Ultimaventa:"10-9-2025",
//             ventasTotal:20
//         }

//     }
// }

// //mostrar detalles del producto
// console.log(producto.nombre)
// console.log(producto.precio)
// console.log(producto.categoria)


// // aumentar srtock
// producto.inventario.stock += 50

// //cambiar categoria
// producto.categoria = "Electronica"


// //imprimir por separado
// console.log(producto.nombre)
// console.log(producto.precio)
// console.log(producto.categoria)
// console.log(producto.inventario.stock)
// console.log(producto.inventario.proveedor)
// console.log(producto.inventario.ubicacion)
// console.log(producto.inventario.Historial.fechaIngreso)
// console.log(producto.inventario.Historial.Ultimaventa)
// console.log(producto.inventario.Historial.ventasTotal)


// //Mostra el objeto autualizado
// console.log(producto)


//////////////// ejercicp 2

// const perfillUsuario = {
//         detalles:{
//         nombre:"Brissvey",
//         edad:19,
//         email:"Brissvey@gmail.com"},
//         PreferenciasDEApp:{
//             idioma:"español",
//             notidicaciones:"Encendidas",
//             tema:"Software"},
//             Estadisticas:{
//                 fechaRegistro:"19/9/25",
//                 UltimoAcceso:"20/9/25",
//                 numeroSeciones:3
//             }
        
//     }

// // //imprimir po rseparado
// // console.log(perfillUsuario.detalles)
// // console.log(perfillUsuario.PreferenciasDEApp)
// // console.log(perfillUsuario.Estadisticas)

// // //combiar idioma
// perfillUsuario.PreferenciasDEApp.idioma ="Ingles"
// // console.log(perfillUsuario)

// //autualiza la fecah de ultimo acceso
// perfillUsuario.Estadisticas.UltimoAcceso = "21-9-25"
// //console.log(perfillUsuario)

// //eliminal un perferencia inececaria
// delete perfillUsuario.PreferenciasDEApp.notidicaciones
// console.log(perfillUsuario)

// //extaer el email y idio por variables separadas
// console.log(perfillUsuario.detalles.email)
// console.log(perfillUsuario.PreferenciasDEApp.idioma)

// ///objeto modificado
// console.log(perfillUsuario)


//////////////////////////////////////// ejercicio 3

const libro ={
    informacion:{
        titulo:"Harry Potter y el castillo",
        autor:"JK Rowling",
        genero:"ficion"},
    disponibilidade:{
        copias: 5,
        prestados: 3,
        ubicacion:"Univo"},
    registro:{
        fechaPublicacion:"9-20-25",
        fechingreso:"9-1-25",
        ultimaRevision:"9-21-25"
    }
}

console.log(libro)

//mostar informacion del autor
console.log(libro.informacion.autor)

//Calcula cuantos quedan
lisponibles = libro.disponibilidade.copias - libro.disponibilidade.prestados
console.log(lisponibles)


//acttualizacion
libro.registro.ultimaRevision = new Date()

//cambio de genero
libro.informacion.genero = "real"
///extrar el titulo y ubicacion
console.log(libro.informacion.titulo)
console.log(libro.disponibilidade.ubicacion)

///objecto autualizado
console.log(libro)