
const form = document.createElement('form');
const nombre = document.createElement('input');

const tarea = document.getElementById('tarea');

nombre.type = 'text';
nombre.id = 'nombre';

form.addEventListener('submit', (palabra) => {
    palabra.preventDefault();
    
    let error = false;

    if (input.value === "") {
        form.classList.add('error');
        alert('El campo no puede estar vacio');
        error = true;
    } 
    
    if (input.value === " ") {
        form.classList.add('error');
        alert("El campo no puede contener solo espacios en blanco");4
        error = true;
    }
    
}) ;
