const image=document.querySelector('img')
const para=document.querySelector("p")
const lien=document.querySelector("a")
image.addEventListener( 'click', () =>{
    console.log(image.getAttribute.src)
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
