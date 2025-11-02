export function generateHTML(produits) {
    return `
        <div class="img image ScrollAnimate">
            <img src="${produits.img}" alt="img1" class="boxA"/>
            <div class="icons">
                <div class="first">
                    <i class="fa-regular fa-heart" id="heart"></i>
                    <i class="fa-solid fa-cart-flatbed-suitcase" id="suitecase"></i>
                </div>
                <div class="last">
                    <i class="fa-solid fa-star" id="star"></i>
                    <p>${produits.note}</p>
                </div>
            <div/>
            <div class="text">
                <p class="nom">${produits.catg}</p>
                <h3> ${produits.nom}</h3>
            </div>
            <div class="footer">
                <div class="prix">
                <p class="actualPrice">
                    ${produits.prix}$
                </p>
                
                <p> ${produits.description}</p>
                <div class="color">
                    <div class="item-color  change" data-color="${produits.color1}"></div>
                    <div class="item-color  change" data-color="${produits.color2}"></div>
                    <div class="item-color  change" data-color="${produits.color3}"></div>
                    <div class="item-color  change" data-color="${produits.color4}"></div>
                </div>
            </div>
        </div>

    `
}