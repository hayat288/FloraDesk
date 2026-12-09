import { plants } from "./data.json/plantes.js"
import { afficher } from "./main.js"
import { cities } from "./data.json/cities.js"


export function getPlantes() {
    return plants
}

export function createPlantes(plante) {
    plants.unshift(plante)
    return true
}

export function deletPlantes(id) {
    const index = plants.findIndex(p => p.id === id)
    if (index === -1) return false
    plants.splice(index, 1)
    return true
}

export function modifyPlantes(id, nouvellesDonnees) {
    const plante = plants.find(p => p.id === id)
    if (!plante) return false

    plante.name = nouvellesDonnees.name
    plante.scientificName = nouvellesDonnees.scientificName
    plante.category = nouvellesDonnees.category
    plante.exposition = nouvellesDonnees.exposition
    plante.quantity = Number(nouvellesDonnees.quantity)
    plante.price = Number(nouvellesDonnees.price)
    plante.image = nouvellesDonnees.image
    return true

}

const search = document.getElementById("search-input")
const selectedValue = document.getElementById("filter")
const selectedTri = document.getElementById("tri")


export function filtrage() {
    const valeur = search.value.toLowerCase().trim()
    const category = selectedValue.value
    const tri = selectedTri.value;

    // console.log(category);
    const resultat = plants.filter((t) => {
        const nameSearch = t.name.toLowerCase().trim().includes(valeur) //live serach
        const categoryFiltre = category === "all" || t.category === category  // le filtrage par category
        
        return nameSearch && categoryFiltre
    })
    if (tri === "nom-asc") {                                  // le tri
        resultat.sort((a, b) => a.name.localeCompare(b.name));
    } else if (tri === "nom-desc") {
        resultat.sort((a, b) => b.name.localeCompare(a.name));
    } else if (tri === "prix-asc") {
        resultat.sort((a, b) => a.price - b.price);
    } else if (tri === "prix-desc") {
        resultat.sort((a, b) => b.price - a.price);
    } else if (tri === "quantite-asc") {
        resultat.sort((a, b) => a.quantity - b.quantity);
    } else if (tri === "quantite-desc") {
        resultat.sort((a, b) => b.quantity - a.quantity);
    }
    afficher(resultat)
}
export function nbrPlants() {
    const numPlants = plants.length
    return numPlants

}

export function totalPrice() {
    const total = plants.reduce((somme, p) => {
        return somme + p.quantity * p.price
    }, 0)
    console.log(total);
    return total

}
export function quantityStock() {
    const stock = plants.reduce((somme, p) => {
        return somme + p.quantity
    }, 0)
    console.log(stock);
    return stock

}

export function getCities() {
    return cities;
}
// console.log(cities);


