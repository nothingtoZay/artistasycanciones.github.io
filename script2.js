function toggle(elemento) {
  document.querySelectorAll(".lista-canciones li")
    .forEach(li => {
      if (li !== elemento) {
        li.classList.remove("activo");
      }
    });

  elemento.classList.add("activo");
}

function cargarCancion(titulo, ruta) {
  document.getElementById("titulo").innerText = titulo;

  let video = document.getElementById("player");
  video.src = ruta;
  video.load();
  video.play();
}

function playVideo() {
  document.getElementById("player").play();
}

function pauseVideo() {
  document.getElementById("player").pause();
}