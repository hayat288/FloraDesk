import { getPlantes } from "./api.js"
const liste = document.getElementById("liste")

let allProducts = []
function afficher(items) {

    items.forEach(c => {
        const card = document.createElement("div")
        card.classList.add("card")

        const name = document.createElement("h4")
        name.textContent = c.name

        const scientificName = document.createElement("h6")
        scientificName.textContent = c.scientificName

        const category = document.createElement("span")
        category.textContent = c.category

        const exposition = document.createElement("h6")
        exposition.textContent = c.exposition

        const quantity = document.createElement("h5")
        quantity.textContent = c.quantity

        const price = document.createElement("h5")
        price.textContent = c.price + " DH"

        const image = document.createElement("img")
        image.src = c.image
        image.alt = c.name

        card.append(image, name, scientificName, category, exposition, quantity, price)
        liste.appendChild(card)
    })
}
async function charger() {
     allProducts = await getPlantes()
    afficher(allProducts)
}
charger() 
