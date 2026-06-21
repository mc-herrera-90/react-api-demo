const API_URL = "https://rickandmortyapi.com/api/character";
export async function getCharacters(page=1) {
  try {
    const response = await fetch(`${API_URL}?page=${page}`);
    const datos = await response.json();
    return datos.results;
  } catch (error) {
    console.error(error);
  }
}
getCharacters()

