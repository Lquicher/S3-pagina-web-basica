function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

asignarTextoElemento('#button-repositorio', 'Repositorio');

function mostrarRepositorio(){
    window.location = 'https://github.com/Lquicher';
}