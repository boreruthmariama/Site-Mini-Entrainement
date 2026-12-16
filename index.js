const image=document.querySelector('img')
const para=document.querySelector("p")
const lien=document.querySelector("a")
image.addEventListener( 'click', () =>{
  
    if (image.getAttribute("src")==="image1.png") {
         image.src="image3.png"
    image.alt="Ria se présente."
    para.textContent="Clique encore...⬇️"
    }
    else if (image.getAttribute("src")==="image3.png") { 
        image.src="image2.png"
        image.alt="Ria dit aurevoir";
        lien.style.display="inline";
        para.textContent="✅"
    }
    else{
        image.src="image1.png"
        image.alt="Bienvenue"
    }
})

const recherche= async () =>{
    const bouton=document.querySelector(".btn")
    const info=document.querySelector(".info")
    const taper =document.querySelector("input")
    const response= await fetch("info.json")
    const data = await response.json()
    
    info.innerHTML=""
    
    if (taper.value==="") {
         data.forEach( livre => {
            info.innerHTML+=`
            <div>
                <a href="${livre["fichier"]}">${livre["titre"]}</a>
            </div>`})
        
    }        
            
    else {
        const livreFilter= data.filter ((livre) => livre["titre"]===taper.value);
        livreFilter.forEach ( livre => {
            info.innerHTML+=`
            <div>
                <a href="${livre["fichier"]}">${livre["titre"]}</a>
            </div>`
            });
       
        
        
    }
       
            
}

recherche()
const formulaire =document.querySelector("form")
formulaire.addEventListener("submit", (e) =>{
    e.preventDefault()
    recherche()
}
 )