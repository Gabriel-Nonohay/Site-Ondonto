// Função para abrir imagens do portfólio em tamanho grande no Modal do Bootstrap
function openLightbox(imageSrc) {
    document.getElementById('lightboxImage').src = imageSrc;
}

// Lógica de Scroll Suave para os links da Navbar
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll('a.nav-link[href^="#"], a.btn[href^="#"]');
    
    for (const link of links) {
        link.addEventListener("click", clickHandler);
    }

    function clickHandler(e) {
        e.preventDefault();
        const href = this.getAttribute("href");
        const offsetTop = document.querySelector(href).offsetTop;
        
        // Ajuste de -70px para compensar o menu fixo no topo
        scroll({
            top: offsetTop - 70,
            behavior: "smooth"
        });
    }
});