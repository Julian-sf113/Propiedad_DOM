// const p = document.querySelector('p');
// const postByClass = document.querySelector('.parrafo');
// const nodoElemento = document.querySelectorAll('p');
// const documento = document.querySelector('.documento');
// const curso = document.createElement('p');
// const body = document.querySelector('body');
// const form = document.querySelector('form');
// const nombre = document.querySelector('#nombre');
// const input = document.querySelector('input');
// const tarea = document.getElementById('tarea');

// p.textContent = "Julian";
// postByClass.textContent = "Sanchez";
// documento.textContent = "199428536";
// curso.textContent = "ADSO - 2994281";

// console.log(document);
// console.log(p);
// console.log(postByClass);
// console.log(nodoElemento);
// console.log(documento);

// body.appendChild(curso);

// for (let i = 0; i < nodoElemento.length; i++) {
//     console.log(nodoElemento[i]);
// }

// documento.addEventListener('click', () => {
//     alert("Soy un click");
// });

// documento.addEventListener('click', () => {
//     body.classList.toggle('bg');
// });
    
// form.addEventListener('submit', (palabra) => {
//     palabra.preventDefault();
    
//     if (input.value === "") {
//         form.classList.add('error');
//     } else {
//         form.classList.remove('error');
//     }
// });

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
