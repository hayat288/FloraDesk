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