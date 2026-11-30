import { getPlantes, createPlantes, deletPlantes} from "./api.js"
const liste = document.getElementById("liste")
const nom = document.getElementById("nom")
const category = document.getElementById("category")
const exposition = document.getElementById("exposition")
const quantite = document.getElementById("quantite")
const prix = document.getElementById("prix")

const errNom = document.getElementById("errNom")
const errCategory = document.getElementById("errCategory")
const errExposition = document.getElementById("errExposition")
const errQty = document.getElementById("errQty")
const errPrix = document.getElementById("errPrix")

const modalSup = document.getElementById("modal-suppression")

let allProducts = []
let idASupprimer = null 

function afficher(items) {
liste.innerHTML = ""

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

        const btnSup = document.createElement("button")
        btnSup.textContent = "supprimer"
        btnSup.setAttribute("data-id",c.id)
        btnSup.addEventListener("click",()=>{
            idASupprimer = c.id
            modalSup.showModal()
        })


        card.append(image, name, scientificName, category, exposition, quantity, price, btnSup)
        liste.appendChild(card)
    })
}
async function charger() {
     allProducts = await getPlantes()
    afficher(allProducts)
}

const btnAjoute = document.getElementById("ajout")
const modal = document.getElementById("modal")
btnAjoute.addEventListener("click",()=>{
    modal.showModal()
})

const btnEnrejustrer = document.getElementById("btn-enregistrer")
btnEnrejustrer.addEventListener("click", () => {
    errNom.textContent = ""
    errCategory.textContent = ""
    errExposition.textContent = ""
    errQty.textContent = ""
    errPrix.textContent = ""
    let valide = true

    if (nom.value.trim() === "") {
        errNom.textContent = "Champ obligatoire"
        valide = false
    }
    if (category.value === "") {
        errCategory.textContent = "Champ obligatoire"
        valide = false
    }
    if (exposition.value === "") {
        errExposition.textContent = "Champ obligatoire"
        valide = false
    }
    if (quantite.value.trim() === "") {
        errQty.textContent = "Champ obligatoire"
        valide = false
    }
    if (prix.value.trim() === "") {
        errPrix.textContent = "Champ obligatoire"
        valide = false
    }

    if (valide) {
        const nouvellePlante = {
            id: Date.now(),
            name: nom.value.trim(),
            scientificName: document.getElementById("nomScientifique").value.trim(),
            category: category.value,
            exposition: exposition.value,
            quantity: parseInt(quantite.value),
            price: parseFloat(prix.value.replace(",", ".")),
            image: document.getElementById("image").value.trim()
        }

       const ok = createPlantes(nouvellePlante)

    if (ok) {
        afficher(allProducts)
        modal.close()
        Swal.fire({
            title: "Success!",
            text: "Your card has been created",
            icon: "success"
        })
    }
    }
})

const btnAnnuler = document.getElementById("btn-annuler")
btnAnnuler.addEventListener("click",()=>{
    modal.close()
})

// suppression
const supAnnuler = document.getElementById("supp-annuler")
const confirmSup = document.getElementById("supp-confirmer")

supAnnuler.addEventListener("click", ()=>{
    modalSup.close()
})

confirmSup.addEventListener("click", () => {
    const ok = deletPlantes(idASupprimer)

    if (ok) {
        afficher(allProducts)
        modalSup.close()
        idASupprimer = null
        Swal.fire({
            title: "Supprimée !",
            text: "La plante a été supprimée",
            icon: "success"
        })
    }
})

charger() 
