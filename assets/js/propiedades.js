// Búsqueda de propiedades (home).
// Los datos y las funciones comunes (esc, precio, foto, tipos) están en
// propiedades-data.js, que se carga antes. Cada tarjeta lleva a la ficha
// propiedad.html?p=<slug>.
(function () {
    var root = document.getElementById('prop-search');
    if (!root || !window.MG) return;

    var MG = window.MG;
    var PROPIEDADES = MG.propiedades;
    var esc = MG.esc;

    var form = root.querySelector('.prop-filters');
    var grid = root.querySelector('.prop-grid');
    var count = root.querySelector('.prop-count');
    var empty = root.querySelector('.prop-empty');

    // Localidades a partir de los datos, así no hay que mantener la lista a mano.
    var locSelect = form.elements.localidad;
    PROPIEDADES.map(function (p) { return p.localidad; })
        .filter(function (v, i, a) { return a.indexOf(v) === i; })
        .sort()
        .forEach(function (loc) {
            var opt = document.createElement('option');
            opt.value = loc;
            opt.textContent = loc;
            locSelect.appendChild(opt);
        });

    function card(p) {
        var url = 'propiedad.html?p=' + encodeURIComponent(p.slug);
        var datos = [];
        if (p.dormitorios) datos.push('<li><i class="fa fa-bed" aria-hidden="true"></i>' + p.dormitorios + (p.dormitorios === 1 ? ' dormitorio' : ' dormitorios') + '</li>');
        if (p.banos) datos.push('<li><i class="fa fa-bath" aria-hidden="true"></i>' + p.banos + (p.banos === 1 ? ' baño' : ' baños') + '</li>');
        if (p.superficie || p.m2) datos.push('<li><i class="fa fa-arrows-alt" aria-hidden="true"></i>' + esc(p.superficie || p.m2.toLocaleString('es-UY') + ' m²') + '</li>');
        // La foto también lleva a la ficha, pero fuera del orden de tabulación:
        // con el teclado alcanza con el botón "Más info".
        return '<article class="prop-card">' +
            '<a class="prop-card-img" href="' + url + '" tabindex="-1" aria-hidden="true">' +
                '<img src="' + esc(MG.foto(p, 'thumb.jpg')) + '" alt="" loading="lazy">' +
                '<span class="prop-badge prop-badge--' + p.operacion + '">' + (p.operacion === 'venta' ? 'Venta' : 'Alquiler') + '</span>' +
            '</a>' +
            '<div class="prop-card-body">' +
                '<p class="prop-card-type">' + esc(MG.tipos[p.tipo]) + ' · ' + esc(p.localidad) + '</p>' +
                '<h4 class="prop-card-title" title="' + esc(p.titulo) + '">' + esc(p.titulo) + '</h4>' +
                '<ul class="prop-card-data">' + datos.join('') + '</ul>' +
                '<div class="prop-card-foot">' +
                    '<span class="prop-card-price">' + esc(MG.precio(p)) + '</span>' +
                    '<a class="prop-card-link" href="' + url + '" aria-label="Más info: ' + esc(p.titulo) + '">Más info</a>' +
                '</div>' +
            '</div>' +
        '</article>';
    }

    function filtrar() {
        var f = form.elements;
        var op = f.operacion.value;
        var tipo = f.tipo.value;
        var loc = f.localidad.value;
        var dorm = parseInt(f.dormitorios.value, 10) || 0;
        var max = parseInt(f.precio_max.value, 10) || 0;

        var lista = PROPIEDADES.filter(function (p) {
            return (!op || p.operacion === op) &&
                (!tipo || p.tipo === tipo) &&
                (!loc || p.localidad === loc) &&
                (!dorm || p.dormitorios >= dorm) &&
                (!max || p.precio <= max);
        });

        grid.innerHTML = lista.map(card).join('');
        count.textContent = lista.length === 1 ? '1 propiedad encontrada' : lista.length + ' propiedades encontradas';
        empty.hidden = lista.length > 0;
    }

    // Filtra al instante con cada cambio; el botón queda para quien lo busque.
    form.addEventListener('change', filtrar);
    form.addEventListener('input', function (e) {
        if (e.target.name === 'precio_max') filtrar();
    });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        filtrar();
    });
    form.addEventListener('reset', function () {
        setTimeout(filtrar, 0);
    });

    filtrar();
})();
