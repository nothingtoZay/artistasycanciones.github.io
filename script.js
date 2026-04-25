const note = document.getElementById("note");
const barraLateral = document.querySelector(".barra-lateral");
const spans = document.querySelectorAll("span");
const menu = document.querySelector(".menu")
const main = document.querySelector("main")
const linksMenu = document.querySelectorAll(".navegacion a");

note.addEventListener("click",()=>{
    barraLateral.classList.toggle("mini-barra-lateral");
    main.classList.toggle("min-main");
    spans.forEach((span)=>{
        span.classList.toggle("oculto");
    });
});

menu.addEventListener("click",()=>{
    barraLateral.classList.toggle("max-barra-lateral");
    if(barraLateral.classList.contains("max-barra-lateral")){
        menu.children[0].style.display="none";
        menu.children[1].style.display="block";
    }
    else{
        menu.children[0].style.display="block";
        menu.children[1].style.display="none";
    }
    if(windows.innerWidth<=320){
        barraLateral.classList.add("mini-barra-lateral"),
        main.classList.add("mini-main");
        spans.forEach((span)=>{
            span.classList.add("oculto");
        })
    }
});

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {

        // Forzar estado MINI
        barraLateral.classList.add("mini-barra-lateral");
        main.classList.add("min-main");

        spans.forEach((span) => {
            span.classList.add("oculto");
        });

    });
});

function irPagina(url) {
    Swal.fire({
        title: "¿Salir de la experiencia?",
        text: "Vas a entrar a otra página",
        showCancelButton: true,
        confirmButtonText: "Continuar",
        cancelButtonText: "Cancelar",
        background: "#121212",
        color: "#fff",
        customClass: {
            confirmButton: "btn-spotify",
            cancelButton: "btn-cancel"
        }
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = url;
        }
    });
}