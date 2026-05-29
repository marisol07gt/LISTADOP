class Persona{ //definimos la clase  personas
    constructor(nombre,apellido){ // es una cnstructor  se ejecutara al crear una nueva instancia como new persona
    // y recibe los parametros  nombre y apellido


     // aqui se asignan  los valores a propiedades  _nombre, _apellido
        // el guion bajo indica que son propiedades "privadas" 
        this._nombre= nombre;
        this._apellido=apellido;
    }


    //son get para el nombre, nos  permite acceder a this._nombre como si fuera una propiedad normal
    get nombre(){
        return this._nombre;
    }

    // Set para el nombre, permite modificar el valor de this._nombre
    set nombre(nombre){
        this._nombre= nombre;
    }
    get apellido(){
        return this._apellido;
    }
    set apellido(apellido){
        this._apellido= apellido;
    }
}