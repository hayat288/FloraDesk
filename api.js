export async function getPlantes() {
    const { data } = await axios.get("./data.json/plantes.json");

    return data.plants;
}