$(document).ready(function () {

    // Inicialización del carrusel
    $('#carouselExampleAutoplaying').carousel({
        interval: 5000
    });

    // Función unificada para mostrar el Toast
    function showToast(mensaje, clase) {
        const toastElement = document.getElementById('toastMensaje');
        const toastBootstrap = bootstrap.Toast.getOrCreateInstance(toastElement);
        
        // 1. Resetear y aplicar la nueva clase al Toast
        
        $(toastElement).removeClass('bg-success bg-warning text-dark bg-info').addClass(clase);
        
        // 2. Insertar el mensaje
        $('#toastBody').html(mensaje);
        
        // 3. Mostrar
        toastBootstrap.show();
    }

    // === Manejar el clic en el botón de favorito ===
    $(document).on('click', '.btn-favorito', function () {

        const $button = $(this);
        const $card = $button.closest('.producto-card');
        const nombreProducto = $card.find('.card-title').text();

        let esFavorito = $button.data('favorito');
        let mensaje = '';
        let claseToast = '';

        if (!esFavorito) {
            $button.data('favorito', true)
                .removeClass('btn-outline-danger')
                .addClass('btn-danger')
                .html('<i class="fas fa-heart"></i> Eliminar de Favoritos');

            $card.addClass('favorito-resaltado');

            mensaje = `❤️ **${nombreProducto}** añadido a favoritos.`;
            claseToast = 'bg-success';

        } else {
            $button.data('favorito', false)
                .removeClass('btn-danger')
                .addClass('btn-outline-danger')
                .html('<i class="far fa-heart"></i> Añadir a Favoritos');

            $card.removeClass('favorito-resaltado');

            mensaje = `💔 **${nombreProducto}** eliminado de favoritos.`;
            claseToast = 'bg-warning text-dark';
        }

        showToast(mensaje, claseToast);
    });

    // === Manejar el clic en el botón de Comprar ===
    $(document).on('click', '.btn-comprar', function () {
        const $button = $(this);
        const $card = $button.closest('.producto-card');
        const nombreProducto = $card.find('.card-title').text();

        // Lógica de "Comprar" para mostrar el Toast
        const mensaje = `<i class="fas fa-check-circle"></i> ¡**${nombreProducto}** agregado al carrito!`;
        const claseToast = 'bg-success'; // Cambiado a bg-success

        showToast(mensaje, claseToast);
    });

});
