const quest=document.querySelector("h5")

const A=document.querySelector('.A')
const B=document.querySelector('.B')
const C=document.querySelector('.C')
const D=document.querySelector('.D')
const E=document.querySelector('.E')
const F=document.querySelector(".F")
const G=document.querySelector('.G')
const H=document.querySelector('.H')
const I=document.querySelector(".I")

const image=document.querySelector("img")
const Q1=document.querySelectorAll(".q1")
const Q2=document.querySelectorAll(".q2")
const Q3=document.querySelectorAll(".q3")


A.addEventListener("click", () => { alert("Ce n'est pas la bonne réponse !")})
B.addEventListener("click", () => { alert("Ce n'est pas la bonne réponse !")})
C.addEventListener("click", () => {
    image.src="niveau1.png";
    image.alt="niveau1";
    Q1.forEach(btn => {
        btn.style.display="none"
        
    });
    quest.textContent= "Où vit-elle ?"
    Q2.forEach( btn=>{
        btn.style.display="flex"
    });
})
D.addEventListener("click", () => { alert("Ce n'est pas la bonne réponse !")})
F.addEventListener("click", () => { alert("Ce n'est pas la bonne réponse !")})
E.addEventListener("click", () => {
    image.src="niveau2.jpeg";
    image.alt="niveau2";
    Q2.forEach(btn =>{
        btn.style.display="none";})
    quest.textContent="Comment se sent-elle dans cette ville ?"
    Q3.forEach( btn =>{
        btn.style.display="flex"})
})
G.addEventListener("click", () => { alert("Ce n'est pas la bonne réponse !")})
H.addEventListener("click", () => { alert("Ce n'est pas la bonne réponse !")})
I.addEventListener("click", () => {
    image.src="niveau_final.jpeg";
    image.alt="niveau_final";
    quest.textContent="Félicitation 🥇"
    Q3.forEach( btn =>{
        btn.style.display="none"})
})
