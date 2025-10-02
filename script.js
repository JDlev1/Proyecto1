/*function Producto (nombre,precio,forma){
    this.nombre = nombre ;
    this.precio = precio
    this.forma = forma
}

const producto1 = new Producto('Monitor Curvo 49´´',700,'cuadrada' );
const producto2 = new Producto('laptop',800,'curva')
const producto3 = new Producto('celular',100,'cuadrada');
const producto4 = new Producto('cpu',5000,'rectangulo');

function formatearProducto(producto) {
    return `El Producto1 ${producto.nombre} tiene un precio ${producto.precio}`;
}



console.log(producto1);
console.log(producto2);
console.log(producto3);
console.log(producto4);

Producto.prototype.formatearProducto=function() {
    return `El Producto1 ${this.nombre} tiene un precio ${this .precio}`;
}*/

/*const usuAutentication = new Promise((resolve,reject)=>{
    const auth=true;
    if(auth){
        resolve('Usuario autenticado');
    }else{
        reject('No se pudo iniciar sesion');
    }
});

usuAutentication
    .then(function(resultado) {
        console.log(resultado);
    })
    .catch(function(error) {
        console.log(error);
    })*/

/*const boton = document.querySelector('#boton');
boton.addEventListener('click',()=>{
    Notification.requestPermission()
        .then(estado => console.log(estado));
});
if(Notification.permission =='granted'){
    new Notification('HAS PERMITIDO QUE YO ENTRE XD',{
        icon: 'src/img/imagen_dj.jpg',
        body: 'ahora estas GOD'
    })
}*/

const boton =document.querySelector('#boton');
boton.addEventListener('click', ()=>{
    Notification.requestPermission()
        .then(estado=> console.log(estado));

    if(Notification.permission =='granted'){
        new Notification('Hola ya ingrese a tu equipo', {
            icon:'src/img/imagen_dj.jpg',
            body: 'MIRA MI NIVEL PERMITE QUE TE DINAMITE Y EXPLOTE MAS FUERTE QUE UN CRIPERT'
        })
    }


});