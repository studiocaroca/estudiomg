// Home (Estudio MG): pasa a bold una palabra por vez, de arriba hacia
// abajo, y al llegar a la última vuelve a empezar. No es movimiento en
// pantalla, así que corre siempre, con transición suave.
(function () {
    var words = document.querySelectorAll('.home-hero__words li');
    if (!words.length) return;

    var current = 0;
    words[current].classList.add('is-active');

    setInterval(function () {
        words[current].classList.remove('is-active');
        current = (current + 1) % words.length;
        words[current].classList.add('is-active');
    }, 2400);
})();
