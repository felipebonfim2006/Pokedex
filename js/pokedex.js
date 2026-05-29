// URL base importada de main.js
import { link } from './main.js';

// Busca e renderiza os dados da Pokédex na página
export function getPokedexData() {
    // elementos do DOM usados
    const pokedexListContainer = document.getElementById('pokedex-main');
    const pokedexTitle = document.getElementById('pokedex-title');

    // lê parâmetros da URL (ex.: ?name=kanto)
    const urlParams = new URLSearchParams(window.location.search);
    const nomeRegiao = urlParams.get('name');

    // atualiza título se houver região
    if (nomeRegiao) pokedexTitle.textContent = `Pokedex - ${nomeRegiao.charAt(0).toUpperCase() + nomeRegiao.slice(1).toLowerCase()}`;

    // requisição à API da Pokédex (região ou national)
    axios.get(`${link}pokedex/${nomeRegiao ? nomeRegiao.toLowerCase() : 'national'}`)
        .then(response => {
            const pokedexResults = response.data;
            const pokemonEntries = pokedexResults.pokemon_entries;
            const pokedexDescription = pokedexResults.descriptions[0].description; // não exibido agora

            // percorre cada entrada e cria elementos mínimos para exibição
            pokemonEntries.forEach(entry => {
                const pokemonContainer = document.createElement('div');
                const pokemonLink = document.createElement('a');
                const pokemonName = document.createElement('h3');
                const pokemonNumber = document.createElement('p');
                const pokemonImage = document.createElement('img');

                pokemonContainer.classList.add('pokemon-entry');
                pokemonLink.href = `./pokemon.html?name=${entry.pokemon_species.name.toLowerCase()}`;
                pokemonName.textContent = entry.pokemon_species.name.charAt(0).toUpperCase() + entry.pokemon_species.name.slice(1).toLowerCase();
                pokemonNumber.textContent = `#${entry.entry_number.toString().padStart(3, '0')}`;

                // extrai id da espécie a partir da URL e monta URL da sprite
                const speciesUrl = entry.pokemon_species.url;
                const speciesId = speciesUrl.split('/').filter(Boolean).pop();
                pokemonImage.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${speciesId}.png`;
                pokemonImage.alt = entry.pokemon_species.name;

                // monta estrutura: imagem + nome + número
                pokemonLink.appendChild(pokemonImage);
                pokemonLink.appendChild(pokemonName);
                pokemonLink.appendChild(pokemonNumber);
                pokemonContainer.appendChild(pokemonLink);
                pokedexListContainer.appendChild(pokemonContainer);
            })
        })
        .catch(error => {
            // log de erro simples
            console.error('Error fetching Pokedex data:', error);
        })
}