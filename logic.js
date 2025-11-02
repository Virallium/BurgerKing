import {data} from "./data.js"
import {generateHTML} from "./function.js"
const input=document.querySelector(".Recherche")
const productContainer=document.querySelector(".boxs")
//Afficher Produit 
const AfficherProduits=(produits) =>{
    productContainer.innerHTML="";
    const footer=document.querySelector("footer")
    if(produits.length === 0){
        footer.classList.add("footer-fixed");
        productContainer.innerHTML="<p>Aucun Produit trouvé 😰</p>"
        return;
    }
    else{
        footer.classList.remove("footer-fixed");
    }

    produits.forEach(produit => {
        const eachproduct=document.createElement("div")
        eachproduct.classList.add("boxstyle")
        eachproduct.innerHTML=generateHTML(produit)

        productContainer.appendChild(eachproduct)
            const dialog=document.createElement("dialog")
            dialog.classList.add("product-dialog")
            dialog.innerHTML=`
                <div class="dialog-content">
                    <button class="close"><i class="fa-solid fa-xmark"></i></button>
                    <img src="${produit.img}" alt="${produit.nom}" class="dialog-img">
                    <h2>${produit.nom}</h2>
                    <p class="dialog-desc">${produit.description}</p>
                    <p class="dialog-price">${produit.prix} $</p>
                    <button class="buy">🛒 Ajouter au panier</button>
                </div>
            `;
            eachproduct.appendChild(dialog)
            eachproduct.addEventListener("click", ()=>{
                dialog.showModal();
                dialog.classList.add("show")
            })
            dialog.querySelector(".close").addEventListener("click", (e)=>{
                e.stopPropagation()
                dialog.classList.remove("show")
                setTimeout(()=>{
                    return dialog.close();
                },200)
            })      
        });
}
AfficherProduits(data)

input.addEventListener("keyup", (e)=>{
    const value=e.target.value.toLowerCase()
    const filter=data.filter(p=>{
        return p.nom.toLowerCase().includes(value)
    })
    AfficherProduits(filter)
})




    














// import { data } from "./data.js";
// import { generateHTML } from "./function.js";

// const input = document.querySelector(".Recherche");
// const productContainer = document.querySelector(".boxs");

// // Fonction pour afficher les produits
// const AfficherProduit = (produits) => {
//   productContainer.innerHTML = "";

//   if (produits.length === 0) {
//     productContainer.innerHTML = "<p>Aucun produit trouvé 😢</p>";
//     return;
//   }

//   produits.forEach((produit) => {
//     const eachproduct = document.createElement("div");
//     eachproduct.classList.add("box");
//     eachproduct.innerHTML = generateHTML(produit);

//     // Crée le <dialog>
//     const dialog = document.createElement("dialog");
//     dialog.classList.add("product-dialog");
//     dialog.innerHTML = `
//       <div class="dialog-content">
//         <button class="close">&times;</button>
//         <img src="${produit.img}" alt="${produit.nom}" class="dialog-img">
//         <h2>${produit.nom}</h2>
//         <p class="dialog-desc">${produit.description}</p>
//         <p class="dialog-price">${produit.prix} $</p>
//         <button class="buy">🛒 Ajouter au panier</button>
//       </div>
//     `;

//     eachproduct.appendChild(dialog);
//     productContainer.appendChild(eachproduct);

//     // Ouvrir la fiche au clic
//     eachproduct.addEventListener("click", () => {
//       dialog.showModal();
//       dialog.classList.add("show");
//     });

//     // Fermer la fiche
//     dialog.querySelector(".close").addEventListener("click", (e) => {
//       e.stopPropagation();
//       dialog.classList.remove("show");
//       setTimeout(() => dialog.close(), 200); // délai pour laisser l’animation
//     });
//   });
// };

// // Affiche tous les produits au départ
// AfficherProduit(data);

// // Recherche en temps réel
// input.addEventListener("input", (e) => {
//   const value = e.target.value.toLowerCase();
//   const filtre = data.filter((p) =>
//     p.nom.toLowerCase().includes(value)
//   );
//   AfficherProduit(filtre);
// });
function animate(){
    window.addEventListener("load", ()=>{
        const animation=document.querySelector(".preloader")
        setTimeout(()=>{
            animation.classList.add("endsAnimate")
        },3000)
    })
}
animate()
// function adv(){
//     const star=document.querySelector("#heart").addEventListener("click", ()=>{
//         const like= star.classList.add("heart")
//     })
// }
// adv()
