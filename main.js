<<<<<<< Updated upstream
=======
import { getPlantes, createPlantes, deletPlantes, modifyPlantes, filtrage, nbrPlants, totalPrice, quantityStock } from "./ui.js"
import { getCities, getCoordinates, recup } from "./api.js"
import { plants } from "./data.json/plantes.js"

const liste = document.getElementById("liste")
const listVide = document.getElementById("vide")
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
const modalTitre = document.getElementById("modal-titre")



let allProducts = []
let idASupprimer = null
let idModif = null
let catt = []

export function afficher(items) {
    liste.innerHTML = ""

      if (items.length === 0) {
        listVide.hidden = false

       return
    }
    listVide.hidden = true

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
            msg.textContent = " Stock faible !";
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
            console.log(idASupprimer);

            modalSup.showModal()
        })

        const btnModify = document.createElement("button")
        btnModify.textContent = "✏️"
        btnModify.setAttribute("data-id", c.id)
        btnModify.classList.add("btnModify")
        btnModify.addEventListener("click", () => {
            modalTitre.textContent = "modifier une plante"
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
    aficherDashboard()
    afficherVilles()
}
// live search and filtrage et le tri
const search = document.getElementById("search-input")    //live search
const selectedValue = document.getElementById("filter")   // filtrage par category
const selectedTri = document.getElementById("tri")        //le tri

search.addEventListener("input", filtrage)
selectedValue.addEventListener("change", filtrage)
selectedTri.addEventListener("change", filtrage)
// btn d'ajouter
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
            quantity: Number(quantite.value),
            price: Number(prix.value),
            image: document.getElementById("image").value.trim()
        }

        let ok
        let message

        if (idModif === null) {
            nouvellePlante.id = Date.now()
            ok = createPlantes(nouvellePlante)
            aficherDashboard()
            message = "Your card has been created"
        } else {
            ok = modifyPlantes(idModif, nouvellePlante)
            aficherDashboard()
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
        aficherDashboard()
        modalSup.close()
        idASupprimer = null
        Swal.fire({
            title: "Supprimée !",
            text: "La plante a été supprimée",
            icon: "success"
        })
    }
})

const references = document.getElementById("references")
const prixTotal = document.getElementById("prix-total")
const quantityTotal = document.getElementById("quantity-total")



function aficherDashboard() {
    references.textContent = nbrPlants()
    prixTotal.textContent = totalPrice()
    quantityTotal.textContent = quantityStock()
}



const selectVille = document.getElementById("ville")
const meteoVille = document.getElementById("meteo-ville")
const meteoTemp = document.getElementById("meteo-temp")
const meteoVent = document.getElementById("meteo-vent")
const meteoPluie = document.getElementById("meteo-pluie")
const risquePluis = document.getElementById("risque-pluie")
const meteoConseil = document.getElementById("meteo-conseil")
const erreurMeteo = document.getElementById("erreur")
const tryAgain = document.getElementById("btn-reessayer")
const loading = document.getElementById("loader") 
function errhandling() {
    erreurMeteo.hidden=false
}

function afficherVilles() {
    selectVille.textContent = ""

    const defaut = document.createElement("option")
    defaut.value = ""
    defaut.textContent = "Choisir une ville"
    selectVille.appendChild(defaut)

    getCities().forEach((v) => {
        const option = document.createElement("option")

        option.textContent = v.name
        option.value = v.name
        selectVille.appendChild(option)


    })
}
async function chargerMeteo() {
    const ville = selectVille.value
    // console.log(ville);
    if (ville === "") {
        meteoVille.textContent = ""
        meteoTemp.textContent = "°C"
        meteoVent.textContent = "km/h"
        meteoPluie.textContent = "mm"
        risquePluis.textContent = "%"
        meteoConseil.textContent = ""
    } else {
        meteoVille.textContent = ville
        const villeChoisie = getCities().find((v) => v.name === ville)

        // console.log(villeChoisie.latitude, villeChoisie.longitude)
        loading.hidden = false
        try {
            const meteo = await getCoordinates(villeChoisie.latitude, villeChoisie.longitude)
            console.log(meteo)
            meteoTemp.textContent = `${meteo.current.temperature_2m} °C`
            meteoVent.textContent = `${meteo.current.wind_speed_10m} km/h`
            meteoPluie.textContent = `${meteo.current.rain} mm`
            risquePluis.textContent = `${meteo.current.relative_humidity_2m} %`
            meteoConseil.textContent = genererConseil(
                meteo.current.temperature_2m,
                meteo.current.wind_speed_10m,
                meteo.current.rain,
                meteo.current.relative_humidity_2m
            );

        } catch (error) {
            console.error(error)
            errhandling()
            
        }finally{
            loading.hidden = true
        }
    }

}
selectVille.addEventListener("change", chargerMeteo)
tryAgain.addEventListener("click",()=>{
erreurMeteo.hidden=true
 chargerMeteo()
}
   )
function genererConseil(temp, vent, pluie, risque) {
    if (temp <= 2) {
        return " Risque de gel : protège les plantes fragiles.";
    }
    if (temp >= 35) {
        return " Forte chaleur : arrose tôt le matin ou le soir et ombre les jeunes plants.";
    }
    if (vent >= 40) {
        return " Vent fort : mets à l'abri les plantes hautes et fixe les tuteurs.";
    }
    if (pluie > 0 || risque >= 70) {
        return " Pluie prévue : pas besoin d'arroser aujourd'hui.";
    }
    if (risque >= 40) {
        return " Pluie possible : attends avant d'arroser.";
    }
    return " Temps sec : pense à arroser les plantes.";
}
charger()
>>>>>>> Stashed changes
