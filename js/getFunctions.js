// Importando a constante de URL base da API
import { link } from './main.js';

// Função para obter o caminho correto para as páginas, considerando a estrutura de pastas
function getPagePath(pageName) {
    const isInsidePagesFolder = window.location.pathname.includes('/pages/');
    const basePath = isInsidePagesFolder ? './' : './pages/';

    return `${basePath}${pageName}.html`;
}

// Função para obter os dados das regiões
export function getRegion() {
    axios.get(`${link}region`)
        .then(response => {
            const regionList = response.data.results;
            const regionListContainer = document.getElementById('regions-list');

            regionList.forEach(region => {
                const regionListItem = document.createElement('li');
                const regionLink = document.createElement('a');

                regionListItem.classList.add('region');
                regionLink.textContent = region.name.charAt(0).toUpperCase() + region.name.slice(1).toLowerCase();
                regionLink.href = `${getPagePath('regions')}?name=${region.name.toLowerCase()}`;

                regionListItem.appendChild(regionLink);
                regionListContainer.appendChild(regionListItem);
            })

        })
        .catch(error => {
            console.error('Error fetching Region data:', error);
        })
}
// Função para obter os dados das gerações
export function getGen() {
    axios.get(`${link}generation`)
        .then(response => {
            const genList = response.data.results;
            const genListConteiner = document.getElementById('gen-list');

            genList.forEach(gen => {
                const genListItem = document.createElement('li');
                const genLink = document.createElement('a');

                genListItem.classList.add('gen');
                genLink.textContent = gen.name.charAt(0).toUpperCase() + gen.name.slice(1).toLowerCase();
                genLink.href = `${getPagePath('generations')}?name=${gen.name.toLowerCase()}`;

                genListItem.appendChild(genLink);
                genListConteiner.appendChild(genListItem);
            })

        })
        .catch(error => {
            console.error('Error fetching Gen data:', error);
        })

}

// Função para obter os dados da pokedex
export function getPokedex() {
    axios.get(`${link}pokedex`)
        .then(response => {
            const pokeList = response.data.results;
            const pokeListConteiner = document.getElementById('pokedex-list');

            pokeList.forEach(poke => {
                const pokeListItem = document.createElement('li');
                const pokeLink = document.createElement('a');

                pokeListItem.classList.add('pokedex-list-item');
                pokeLink.textContent = poke.name.charAt(0).toUpperCase() + poke.name.slice(1).toLowerCase();
                pokeLink.href = `${getPagePath('pokedex')}?name=${poke.name.toLowerCase()}`;

                pokeListItem.appendChild(pokeLink);
                pokeListConteiner.appendChild(pokeListItem);
            })

        })
        .catch(error => {
            console.error('Error fetching Pokedex data:', error);
        })

}

