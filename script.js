document.addEventListener("DOMContentLoaded", () => {

    const caja = document.querySelector('.caja');

    const img = caja.querySelector('.productos');
    const titulo = caja.querySelector('.tituloproductos');
    const frase = caja.querySelector('.fraseproductos');
    const imagenxd = caja.querySelector('.imagenxd')

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {

            if (entry.isIntersecting) {
                img.classList.add('animar-img');
                titulo.classList.add('animar-titulo');
                frase.classList.add('animar-frase');
                imagenxd.classList.add('imagenxd');

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.40
    });

    observer.observe(caja);
});


