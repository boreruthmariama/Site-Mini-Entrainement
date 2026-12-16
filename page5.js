const charger_livre= async() => {
  const response= await fetch("livre.json");
  const data= await response.json()
  const books=document.querySelector(".books")
  data.forEach(book => {
  books.innerHTML+= `
   <div>
            <h1>${book.titre}</h1>
            <h4>Tome ${book.tome}</h4>
            <img src="${book.lien}" alt="${book.info}">
            <p>statut: ${book.statut}</p>

        </div>`
  
});
}
charger_livre()
