import { getPlantes, createPlantes, deletPlantes, modifyPlantes } from "./api.js"
import { plants } from "./data.json/plantes.js"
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

const modal = document.getElementById("modal")
const modalSup = document.getElementById("modal-suppression")

let allProducts = []
let idASupprimer = null
let idModif = null

function afficher(items) {
    liste.innerHTML = ""

    items.forEach(c => {
        const card = document.createElement("div")
        card.classList.add("plts")

        const name = document.createElement("h4")
        name.textContent = c.name
        name.classList.add("name")

        const scientificName = document.createElement("h6")
        scientificName.textContent = c.scientificName

        const category = document.createElement("h6")
        category.textContent = c.category

        const exposition = document.createElement("h6")
        exposition.textContent = c.exposition

        const quantity = document.createElement("h6")
        quantity.textContent = " quantity: " + c.quantity
        if (c.quantity <= 5) {
            const msg = document.createElement("p");
            msg.textContent = "⚠️ Stock faible !";
            msg.classList.add
            msg.style.color = "white";
            msg.style.backgroundColor = "red"
            msg.style.borderRadius = "30px"
            card.appendChild(msg)
        }

        const price = document.createElement("h6")
        price.textContent = "price " + c.price + " DH"

        const image = document.createElement("img")
        image.classList.add("img")
        image.src = c.image
        image.alt = c.name

        const btnSup = document.createElement("button")
        btnSup.textContent = "🗑️"
        btnSup.classList.add("btnSup")
        btnSup.setAttribute("data-id", c.id)
        btnSup.addEventListener("click", () => {
            idASupprimer = c.id
            modalSup.showModal()
        })

        const btnModify = document.createElement("button")
        btnModify.textContent = "✏️"
        btnModify.setAttribute("data-id", c.id)
        btnModify.classList.add("btnModify")
        btnModify.addEventListener("click", () => {
            idModif = c.id
            nom.value = c.name
            document.getElementById("nomScientifique").value = c.scientificName
            document.getElementById("category").value = c.category
            document.getElementById("exposition").value = c.exposition
            quantite.value = c.quantity
            prix.value = c.price
            document.getElementById("image").value = c.image
            modal.showModal()
        })


        card.append(image, name, scientificName, category, exposition, quantity, price, btnSup, btnModify)
        liste.appendChild(card)
    })
}
function charger() {
    allProducts = getPlantes()
    afficher(allProducts)
}

const btnAjoute = document.getElementById("ajout")
btnAjoute.addEventListener("click", () => {
    idModif = null
    form.reset()
    modal.showModal()
})

const form = document.getElementById("form-plante")
form.addEventListener("submit", (e) => {
    e.preventDefault()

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
            name: nom.value.trim(),
            scientificName: document.getElementById("nomScientifique").value.trim(),
            category: category.value,
            exposition: exposition.value,
            quantity: parseInt(quantite.value),
            price: parseFloat(prix.value.replace(",", ".")),
            image: document.getElementById("image").value.trim()
        }

        let ok
        let message

        if (idModif === null) {
            nouvellePlante.id = Date.now()
            ok = createPlantes(nouvellePlante)
            message = "Your card has been created"
        } else {
            ok = modifyPlantes(idModif, nouvellePlante)
            message = "Your card has been updated"
        }

        if (ok) {
            afficher(allProducts)
            modal.close()
            idModif = null
            form.reset()
            Swal.fire({
                title: "Success!",
                text: message,
                icon: "success"
            })
        }
    }
})

const btnAnnuler = document.getElementById("btn-annuler")
btnAnnuler.addEventListener("click", () => {
    idModif = null
    form.reset()
    modal.close()
})

// suppression
const supAnnuler = document.getElementById("supp-annuler")
const confirmSup = document.getElementById("supp-confirmer")

supAnnuler.addEventListener("click", () => {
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
// live search and filtrage
const search = document.getElementById("search-input")
const selectedValue = document.getElementById("filter")

function filtrage(){
        const valeur = search.value.toLowerCase().trim()
        const category = selectedValue.value
        console.log(category);
        const resultat = plants.filter((t) => {
           const nameSearch = t.name.toLowerCase().trim().includes(valeur)
            const categoryFiltre = category === "all" || t.category === category
            return nameSearch && categoryFiltre
        })
        afficher(resultat)
    }
    search.addEventListener("input",filtrage)
    selectedValue.addEventListener("change", filtrage)
        




charger() 
