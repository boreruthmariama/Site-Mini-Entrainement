//Selectionner un bouton ou un lien
//Mettre masquer quand l'element est afficher ou masquer quand il est affiché
const btn = document.querySelector(".tag")
console.log(btn)
btn.addEventListener("click", () => {
    btn.textContent="Hello 😁✌️"
    btn.classList.add("essai")
});

