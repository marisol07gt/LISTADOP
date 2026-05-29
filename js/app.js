const personas = [
    new Persona('Juan', 'Perez'),
    new Persona('Checo', 'Perez')
];

function mostrarPersonas() {
    console.log('Mostrar Personas');
    let text = '';
    for (let persona of personas) {
        text += `<li>${persona.nombre} ${persona.apellido}</li>`;
    }
    document.getElementById('personas').innerHTML = text;
}

// CORREGIDO: Lógica añadida para guardar nuevas personas
function agregarPersona() {
    const forms = document.getElementById('formulario');
    const nombre = document.getElementById('nombre');
    const apellido = document.getElementById('apellido');
    if (nombre.value != '' && apellido.value != ''){
    const persona =  new Persona(nombre.value, apellido.value);
    console.log(persona);
    personas.push(persona);
    mostrarPersonas();
    }else{
        alert('No puedes ingresar datos vacios');

    }

 
}