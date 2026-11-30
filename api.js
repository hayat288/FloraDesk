import {plants} from "./data.json/plantes.js"
export function getPlantes() {
    return plants
}

export function createPlantes(plante) {
    plants.unshift(plante)
    return true
}