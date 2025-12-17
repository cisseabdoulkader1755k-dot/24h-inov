const csvfile=document.getElementById("csvfile");
const page=document.getElementById("main");
const button=document.getElementById("btn")






const ajouterCSV=(e)=>{
 const file = e.target.files[0];
 const reader = new FileReader();

    reader.onload = function (e) {
        const csvText = e.target.result;
        //diviser le text csv a chaque "new line character", mettre le resultat dans un tableau
        const rows = csvText.split("\n");
       //diviser chaque ligne a chaque ,mettre le resultat dans un tableau
        const data = rows.map(row => row.split(","));
        const taille=Math.min(data[0].length,5)
        console.log(taille);
        
    for(let i=0;i<data.length;i++){
        const div=document.createElement(`div`)
        div.setAttribute('id',`row_${i}`)
        div.setAttribute('class','row')
        page.appendChild(div)
    }

   for(let i=0;i<data.length;i++){

      data[i].forEach((element)=>{
          const div=document.createElement(`div`)
          div.innerHTML=`${element}`
          div.setAttribute('class','item')
          div.style.width=`calc(100%/${taille} - 10px)`
          document.getElementById(`row_${i}`).appendChild(div)
        })
   }
        
    };
    reader.readAsText(file);
}



csvfile.addEventListener("change",ajouterCSV);
button.addEventListener('click',()=>csvfile.click())