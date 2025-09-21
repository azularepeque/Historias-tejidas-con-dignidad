// Banner rotatorio de productos
let bannerIndex = 0;
const banners = document.querySelectorAll('.banner-img');

function mostrarBanner() {
    banners.forEach(img => img.classList.remove('active'));
    banners[bannerIndex].classList.add('active');
    bannerIndex = (bannerIndex + 1) % banners.length;
}

setInterval(mostrarBanner, 3000); // Cambia cada 3 segundos

// Carrito de compras (simulado)
const botones = document.querySelectorAll('.producto button');
let contador = 0;
const contadorElemento = document.getElementById('contador');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        contador++;
        contadorElemento.textContent = contador;
        alert('Producto agregado al carrito');
    });
});

// Newsletter (simulado)
const formNewsletter = document.getElementById('form-newsletter');
formNewsletter.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por suscribirte!');
    formNewsletter.reset();
});

// Formulario de contacto (simulado)
const formContacto = document.querySelector('#contacto form');
formContacto.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Mensaje enviado!');
    formContacto.reset();
});