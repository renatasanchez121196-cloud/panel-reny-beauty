$(document).ready(function () {
    // EFECTO jQuery: Animación suave de entrada al cargar el panel (fadeIn)
    $("main").hide().fadeIn(800);

    // ---------------------------------------------------------
    // 1. EVENTOS DE MOUSE: hover y click
    // ---------------------------------------------------------
    // Evento hover en tarjetas KPI para mostrar detalles dinámicos
    $(".tarjeta-kpi").hover(
        function () {
            const detalle = $(this).data("detalle");
            $("#tooltip-kpi").stop(true, true).fadeOut(150, function () {
                $(this).text(detalle).fadeIn(200);
            });
        },
        function () {
            $("#tooltip-kpi").stop(true, true).fadeOut(150, function () {
                $(this).text("Pasa el cursor sobre una tarjeta superior para ver detalles rápidos.").fadeIn(200);
            });
        }
    );

    // Evento click en el menú de navegación para resaltar la sección activa
    $(".nav-link").on("click", function () {
        $(".nav-link").removeClass("activo");
        $(this).addClass("activo");

        const seccionId = "#" + $(this).data("seccion");
        $(seccionId).hide().fadeIn(450);
    });

    // Evento click + efecto jQuery slideToggle para ocultar/mostrar bloques
    $(".btn-toggle").on("click", function () {
        const target = $(this).data("target");
        $(target).slideToggle(400);
    });

    // ---------------------------------------------------------
    // 2. EVENTOS DE TECLADO: keyup y keydown
    // ---------------------------------------------------------
    // Evento keyup: Filtrado en tiempo real en las tablas de inventario y equipo
    $("#buscador-tabla").on("keyup", function () {
        const texto = $(this).val().toLowerCase();

        $("#tabla-inventario tbody tr, #tabla-equipo tbody tr").each(function () {
            const coincide = $(this).text().toLowerCase().indexOf(texto) > -1;
            $(this).toggle(coincide);
        });

        $("#estado-tecla").html(
            texto
                ? `Filtrando resultados para: <strong>"${texto}"</strong> (Esc para limpiar)`
                : `Atajos: <strong>Ctrl + B</strong> (buscar) | <strong>Esc</strong> (limpiar búsqueda)`
        );
    });

    // Evento keydown: Atajos de teclado (Ctrl+B para enfocar buscador, Esc para limpiar)
    $(document).on("keydown", function (e) {
        if (e.ctrlKey && (e.key === "b" || e.key === "B")) {
            e.preventDefault();
            $("#buscador-tabla").focus();
            $("#estado-tecla").html("<strong>Atajo Ctrl + B activado:</strong> escribe para filtrar.");
        }

        if (e.key === "Escape") {
            $("#buscador-tabla").val("").trigger("keyup");
            $("#estado-tecla").html("Búsqueda limpiada con tecla <strong>Esc</strong>.");
        }
    });

    // ---------------------------------------------------------
    // 3. VISUALIZACIÓN DE DATOS (Chart.js con interacción de mouse)
    // ---------------------------------------------------------
    const ctxVentas = document.getElementById("graficoVentas").getContext("2d");
    new Chart(ctxVentas, {
        type: "doughnut",
        data: {
            labels: ["Perfumería (60%)", "Maquillaje (20%)", "Skincare (10%)", "Accesorios (10%)"],
            datasets: [{
                data: [60, 20, 10, 10],
                backgroundColor: ["#4a2545", "#c59b47", "#d8a0a7", "#7d4f77"],
                borderColor: "#ffffff",
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: "bottom" },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return ` ${context.label}: ${context.raw}% de ingresos`;
                        }
                    }
                }
            }
        }
    });

    const ctxMensual = document.getElementById("graficoMensual").getContext("2d");
    new Chart(ctxMensual, {
        type: "bar",
        data: {
            labels: ["Jul", "Ago", "Sep", "Oct", "Nov", "Dic"],
            datasets: [{
                label: "Ventas en MXN",
                data: [32000, 35500, 38200, 41000, 43100, 48500],
                backgroundColor: "#4a2545",
                hoverBackgroundColor: "#c59b47",
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return "$" + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
});