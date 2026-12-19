// Ficha de una propiedad: propiedad.html?p=<slug>.
// Arma la página con los datos de propiedades-data.js: galería (con visor
// en pantalla completa), descripción, detalles, comodidades, planos, mapa
// y contacto. El mapa solo aparece si la propiedad tiene coordenadas o
// dirección; si no, la sección no se muestra.
(function () {
    var root = document.getElementById('ficha');
    if (!root || !window.MG) return;

    var MG = window.MG;
    var esc = MG.esc;
    var TEL = '59893370351';
    var MAIL = 'info@estudiomg.uy';

    var slug = new URLSearchParams(location.search).get('p');
    var p = MG.propiedades.filter(function (x) { return x.slug === slug; })[0];

    if (!p) {
        document.title = 'Propiedad no encontrada — Estudio MG';
        root.innerHTML =
            '<div class="container ficha-vacia">' +
                '<h1 class="ficha-titulo">No encontramos esa propiedad</h1>' +
                '<p>Puede que ya no esté publicada. Mirá las demás propiedades disponibles.</p>' +
                '<a class="ficha-btn ficha-btn--primario" href="index.html#obras-teatrales">Ver propiedades</a>' +
            '</div>';
        return;
    }

    document.title = p.titulo + ' — Estudio MG';
    // Dirección oficial de esta ficha (sin otros parámetros que pueda traer el link).
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = 'https://estudiomg.uy/propiedad.html?p=' + encodeURIComponent(p.slug);
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', MG.tipos[p.tipo] + ' en ' + (p.operacion === 'venta' ? 'venta' : 'alquiler') + ' en ' + p.localidad + ': ' + p.titulo + '. ' + MG.precio(p) + '.');

    // ---- Listas de imágenes (fotos y planos) ----
    function serie(prefijo, n) {
        var out = [];
        for (var i = 1; i <= n; i++) out.push(MG.foto(p, prefijo + (i < 10 ? '0' : '') + i + '.jpg'));
        return out;
    }
    var FOTOS = serie('', p.fotos);
    var PLANOS = serie('plano-', p.planos);

    // ---- Datos de la ficha ----
    function m2(n) { return n.toLocaleString('es-UY') + ' m²'; }
    var datos = [
        ['Precio', MG.precio(p)],
        ['Tipo', MG.tipos[p.tipo]],
        ['Operación', p.operacion === 'venta' ? 'Venta' : 'Alquiler'],
        ['Superficie', p.superficie || (p.m2 ? m2(p.m2) : '')],
        ['Terreno', p.m2Terreno ? m2(p.m2Terreno) : ''],
        ['Dormitorios', p.dormitorios || ''],
        ['Baños', p.banos || ''],
        ['Ambientes', p.ambientes || ''],
        ['Garajes', p.garajes || ''],
        ['Año de construcción', p.anio || ''],
        ['Dirección', p.direccion],
        ['Localidad', p.localidad],
        ['Código', p.id]
    ].filter(function (d) { return d[1] !== '' && d[1] != null; });

    var resumen = [];
    if (p.dormitorios) resumen.push('<li><i class="fa fa-bed" aria-hidden="true"></i>' + p.dormitorios + (p.dormitorios === 1 ? ' dormitorio' : ' dormitorios') + '</li>');
    if (p.banos) resumen.push('<li><i class="fa fa-bath" aria-hidden="true"></i>' + p.banos + (p.banos === 1 ? ' baño' : ' baños') + '</li>');
    if (p.superficie || p.m2) resumen.push('<li><i class="fa fa-arrows-alt" aria-hidden="true"></i>' + esc(p.superficie || m2(p.m2)) + '</li>');
    if (p.garajes) resumen.push('<li><i class="fa fa-car" aria-hidden="true"></i>' + p.garajes + (p.garajes === 1 ? ' garaje' : ' garajes') + '</li>');

    // Los saltos de línea dentro de un párrafo se respetan.
    function parrafo(t, clase) {
        return '<p' + (clase ? ' class="' + clase + '"' : '') + '>' + esc(t).replace(/\n/g, '<br>') + '</p>';
    }

    // ---- Galería: foto grande + 4 chicas; la última avisa cuántas quedan ----
    function galeria() {
        if (!FOTOS.length) return '';
        var lado = FOTOS.slice(1, 5).map(function (src, k) {
            var i = k + 1;
            var resto = FOTOS.length - 5;
            var mas = (k === 3 && resto > 0) ? '<span class="ficha-galeria-mas">+' + resto + '</span>' : '';
            return '<button type="button" class="ficha-galeria-item" data-serie="fotos" data-i="' + i + '" aria-label="Ver foto ' + (i + 1) + ' de ' + FOTOS.length + '">' +
                '<img src="' + esc(src) + '" alt="" loading="lazy">' + mas + '</button>';
        }).join('');
        return '<div class="ficha-galeria' + (FOTOS.length < 5 ? ' ficha-galeria--simple' : '') + '">' +
            '<button type="button" class="ficha-galeria-item ficha-galeria-principal" data-serie="fotos" data-i="0" aria-label="Ver las ' + FOTOS.length + ' fotos en grande">' +
                '<img src="' + esc(FOTOS[0]) + '" alt="' + esc(p.titulo) + '">' +
                '<span class="ficha-galeria-total"><i class="fa fa-camera" aria-hidden="true"></i> ' + FOTOS.length + ' fotos</span>' +
            '</button>' +
            (FOTOS.length >= 5 ? '<div class="ficha-galeria-lado">' + lado + '</div>' : '') +
        '</div>';
    }

    function comodidades() {
        if (!p.comodidades || !p.comodidades.length) return '';
        return '<section class="ficha-bloque">' +
            '<h2 class="ficha-subtitulo">Comodidades y destacados</h2>' +
            '<div class="ficha-comodidades">' +
            p.comodidades.map(function (g) {
                return '<div class="ficha-comodidades-grupo">' +
                    '<h3>' + esc(g.grupo) + '</h3>' +
                    '<ul>' + g.items.map(function (it) {
                        return '<li><i class="fa fa-check-circle" aria-hidden="true"></i>' + esc(it) + '</li>';
                    }).join('') + '</ul>' +
                '</div>';
            }).join('') +
            '</div>' +
        '</section>';
    }

    function planos() {
        if (!PLANOS.length) return '';
        return '<section class="ficha-bloque">' +
            '<h2 class="ficha-subtitulo">Planos</h2>' +
            '<div class="ficha-planos">' +
            PLANOS.map(function (src, i) {
                return '<button type="button" class="ficha-plano" data-serie="planos" data-i="' + i + '" aria-label="Ver plano ' + (i + 1) + ' en grande">' +
                    '<img src="' + esc(src) + '" alt="Plano ' + (i + 1) + '" loading="lazy"></button>';
            }).join('') +
            '</div>' +
        '</section>';
    }

    // Con coordenadas se marca el punto exacto; si no hay, se busca la
    // dirección. Sin ninguna de las dos no se muestra el mapa.
    function mapa() {
        var q;
        if (p.lat && p.lng) {
            q = p.lat + ',' + p.lng;
        } else if (p.direccion) {
            q = [p.direccion, p.localidad.replace(/\s*\(.*\)$/, ''), p.pais].join(', ');
        } else {
            return '';
        }
        var src = 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=15&output=embed';
        return '<section class="ficha-bloque">' +
            '<h2 class="ficha-subtitulo">Ubicación</h2>' +
            (p.direccion ? '<p class="ficha-mapa-dir"><i class="fa fa-map-marker" aria-hidden="true"></i>' + esc(p.direccion) + ' — ' + esc(p.localidad) + '</p>' : '') +
            '<div class="ficha-mapa"><iframe src="' + esc(src) + '" title="Mapa: ' + esc(p.titulo) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>' +
        '</section>';
    }

    var mensaje = 'Hola! Quiero más info sobre la propiedad "' + p.titulo + '" (código ' + p.id + '): ' + location.href;
    var wa = 'https://api.whatsapp.com/send?phone=' + TEL + '&text=' + encodeURIComponent(mensaje);
    var mail = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Consulta: ' + p.titulo + ' (código ' + p.id + ')') +
        '&body=' + encodeURIComponent(mensaje + '\n\n');

    var flotante = document.querySelector('.whatsapp-button');
    if (flotante) flotante.href = wa;

    root.innerHTML =
        '<div class="container">' +
            '<a class="ficha-volver" href="index.html#obras-teatrales"><i class="fa fa-angle-left" aria-hidden="true"></i> Volver a propiedades</a>' +

            '<header class="ficha-cabecera">' +
                '<div>' +
                    '<p class="ficha-tipo"><span class="prop-badge prop-badge--' + p.operacion + '">' + (p.operacion === 'venta' ? 'Venta' : 'Alquiler') + '</span>' +
                        esc(MG.tipos[p.tipo]) + ' · ' + esc(p.localidad) + '</p>' +
                    '<h1 class="ficha-titulo">' + esc(p.titulo) + '</h1>' +
                    (resumen.length ? '<ul class="ficha-resumen">' + resumen.join('') + '</ul>' : '') +
                '</div>' +
                '<p class="ficha-precio">' + esc(MG.precio(p)) + '</p>' +
            '</header>' +

            galeria() +

            '<div class="ficha-cuerpo">' +
                '<div class="ficha-principal">' +
                    '<section class="ficha-bloque">' +
                        '<h2 class="ficha-subtitulo">Descripción</h2>' +
                        '<div class="ficha-descripcion">' + p.descripcion.map(function (t) { return parrafo(t); }).join('') + '</div>' +
                        (p.notas.length ? '<div class="ficha-notas">' + p.notas.map(function (t) { return parrafo(t); }).join('') + '</div>' : '') +
                    '</section>' +

                    '<section class="ficha-bloque">' +
                        '<h2 class="ficha-subtitulo">Detalles</h2>' +
                        '<dl class="ficha-datos">' + datos.map(function (d) {
                            return '<div><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>';
                        }).join('') + '</dl>' +
                    '</section>' +

                    comodidades() +
                    planos() +
                    mapa() +
                '</div>' +

                '<aside class="ficha-contacto" aria-label="Consultar por esta propiedad">' +
                    '<div class="ficha-contacto-card">' +
                        '<p class="ficha-contacto-precio">' + esc(MG.precio(p)) + '</p>' +
                        '<div class="ficha-agente">' +
                            '<img src="assets/imgs/quienes-somos/mikaela.jpg" alt="" width="64" height="64">' +
                            '<div><p class="ficha-agente-nombre">Mikaela Gutierrez</p><p class="ficha-agente-cargo">Estudio MG</p></div>' +
                        '</div>' +
                        '<p class="ficha-contacto-texto">¿Te interesa esta propiedad? Escribinos y te contamos todo.</p>' +
                        '<a class="ficha-btn ficha-btn--primario" href="' + esc(wa) + '" target="_blank" rel="noopener noreferrer"><i class="fa fa-whatsapp" aria-hidden="true"></i> Consultar por WhatsApp</a>' +
                        '<a class="ficha-btn" href="' + esc(mail) + '"><i class="fa fa-envelope" aria-hidden="true"></i> Enviar un mail</a>' +
                        '<a class="ficha-btn" href="tel:+' + TEL + '"><i class="fa fa-phone" aria-hidden="true"></i> 093 370 351</a>' +
                    '</div>' +
                '</aside>' +
            '</div>' +
        '</div>';

    // ---- Visor de fotos ----
    var visor = document.getElementById('ficha-visor');
    var vImg = visor.querySelector('img');
    var vCont = visor.querySelector('.ficha-visor-contador');
    var btnCerrar = visor.querySelector('.ficha-visor-cerrar');
    var btnPrev = visor.querySelector('.ficha-visor-prev');
    var btnNext = visor.querySelector('.ficha-visor-next');
    var lista = FOTOS, actual = 0, volverA = null;

    function mostrar(i) {
        actual = (i + lista.length) % lista.length;
        var plano = lista === PLANOS;
        vImg.src = lista[actual];
        vImg.alt = (plano ? 'Plano ' : 'Foto ') + (actual + 1) + ' de ' + lista.length + ': ' + p.titulo;
        vCont.textContent = (actual + 1) + ' / ' + lista.length;
        var una = lista.length < 2;
        btnPrev.hidden = una;
        btnNext.hidden = una;
        // Precarga la siguiente para que el paso sea inmediato.
        if (!una) (new Image()).src = lista[(actual + 1) % lista.length];
    }

    function abrir(serie, i, desde) {
        lista = serie === 'planos' ? PLANOS : FOTOS;
        volverA = desde;
        visor.hidden = false;
        visor.classList.toggle('ficha-visor--plano', serie === 'planos');
        document.body.classList.add('ficha-visor-abierto');
        mostrar(i);
        btnCerrar.focus();
    }

    function cerrar() {
        visor.hidden = true;
        document.body.classList.remove('ficha-visor-abierto');
        vImg.src = '';
        if (volverA) volverA.focus();
    }

    root.addEventListener('click', function (e) {
        var b = e.target.closest('[data-serie]');
        if (b) abrir(b.getAttribute('data-serie'), parseInt(b.getAttribute('data-i'), 10) || 0, b);
    });
    btnCerrar.addEventListener('click', cerrar);
    btnPrev.addEventListener('click', function () { mostrar(actual - 1); });
    btnNext.addEventListener('click', function () { mostrar(actual + 1); });
    // Clic en el fondo oscuro (no en la foto ni en los botones) cierra.
    visor.addEventListener('click', function (e) {
        if (e.target === visor || e.target.classList.contains('ficha-visor-figura')) cerrar();
    });

    document.addEventListener('keydown', function (e) {
        if (visor.hidden) return;
        if (e.key === 'Escape') cerrar();
        else if (e.key === 'ArrowLeft') mostrar(actual - 1);
        else if (e.key === 'ArrowRight') mostrar(actual + 1);
        else if (e.key === 'Tab') {
            // El foco queda dentro del visor mientras está abierto.
            var f = [btnCerrar, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
            var idx = f.indexOf(document.activeElement);
            e.preventDefault();
            f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    });

    // Deslizar con el dedo en celular.
    var x0 = null;
    visor.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', function (e) {
        if (x0 === null) return;
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) mostrar(actual + (dx < 0 ? 1 : -1));
        x0 = null;
    });
})();
