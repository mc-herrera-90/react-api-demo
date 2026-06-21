const API_URL = "https://rickandmortyapi.com/api/character";

async function getCharacters(page=1) {
  try {
    const response = await fetch(`${API_URL}/${page}`);
    const datos = await response.json();
    console.log(datos);
  } catch (error) {
    console.error(error);
  }
}

getCharacters()

