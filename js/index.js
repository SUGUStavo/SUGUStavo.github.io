const menuBtn = document.getElementById("menuBtn");
const menuLista = document.getElementById("menuLista");

menuBtn.addEventListener("click", () => {
    if (menuLista.style.display === "block") {
        menuLista.style.display = "none";
    } else {
        menuLista.style.display = "block";
    }
});
