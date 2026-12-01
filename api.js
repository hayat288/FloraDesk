import {plants} from "./data.json/plantes.js"


export function getPlantes() {
    return plants
}

export function createPlantes(plante) {
    plants.unshift(plante)
    return true
}

export function deletPlantes(id){
    const index = plants.findIndex(p=> p.id === id)
    if (index === -1) return false
    plants.splice(index,1)
    return true
}

export function modifyPlantes(id, nouvellesDonnees) {
    const plante = plants.find(p => p.id === id)
    if (!plante) return false

    plante.name = nouvellesDonnees.name
    plante.scientificName = nouvellesDonnees.scientificName
    plante.category = nouvellesDonnees.category
    plante.exposition = nouvellesDonnees.exposition
    plante.quantity = nouvellesDonnees.quantity
    plante.price = nouvellesDonnees.price
    plante.image = nouvellesDonnees.image
    return true
}
