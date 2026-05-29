import { link } from './main.js';

export function getPokemonData() {
    const pokemonContainer = document.getElementById('pokemon-main');
    const urlParams = new URLSearchParams(window.location.search);
    const nomePokemon = urlParams.get('name');

    axios.get(`${link}pokemon/${nomePokemon.toLowerCase()}`)
        .then(response => {
            const pokemonData = response.data;
            const pokemonName = pokemonData.name.charAt(0).toUpperCase() + pokemonData.name.slice(1).toLowerCase();
            const pokemonId = pokemonData.id.toString().padStart(3, '0');
            const pokemonImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonData.id}.png`;
            const pokemonTypes = pokemonData.types.map(typeInfo => typeInfo.type.name).join(', ');
            const pokemonAbilities = pokemonData.abilities.map(abilityInfo => abilityInfo.ability.name).join(', ');

            // Criando elementos para exibir os dados do Pokémon
            const nameElement = document.createElement('h2');
            nameElement.textContent = `${pokemonName} (#${pokemonId})`;

            const imageElement = document.createElement('img');
            imageElement.src = pokemonImage;
            imageElement.alt = pokemonName;

            const typesElement = document.createElement('p');
            typesElement.textContent = `Types: ${pokemonTypes}`;

            const abilitiesElement = document.createElement('p');
            abilitiesElement.textContent = `Abilities: ${pokemonAbilities}`;

            // Adicionando os elementos ao container
            pokemonContainer.appendChild(nameElement);
            pokemonContainer.appendChild(imageElement);
            pokemonContainer.appendChild(typesElement);
            pokemonContainer.appendChild(abilitiesElement);
        })
        .catch(error => {
            console.error('Error fetching Pokemon data:', error);
        });
}