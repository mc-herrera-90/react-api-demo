import { useState } from 'react';
import { getCharacters } from '../services/api';

const useCharacters = async () => {

    const [characters, setCharacters] = useCharacters([]);

    const datos = await getCharacters();

    setCharacters(datos);

}


