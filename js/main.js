// Importando as funções de obtenção de dados
import { getRegion, getGen, getPokedex } from './getFunctions.js';
import { getPokedexData } from './pokedex.js';
import { getPokemonData } from './pokemonPage.js';

// Exportando constante para a URL base da API
export const link = 'https://pokeapi.co/api/v2/';

// Função para alternar entre modo claro e escuro
const btn = document.getElementById("mudar-tema");

function atualizarTextoBotao() {
    if (document.body.classList.contains("dark-mode")) {
        btn.innerText = "☀️ Modo Claro";
    } else {
        btn.innerText = "🌙 Modo Escuro";
    }
}
if (btn) {
    const currentTheme = localStorage.getItem("tema");

    if (currentTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    atualizarTextoBotao();

    btn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        
        const temaAtivo = document.body.classList.contains("dark-mode") ? "dark" : "light";
        
        localStorage.setItem("tema", temaAtivo);

        atualizarTextoBotao();
    });
}

// Chamando as funções para obter os dados
getRegion();
getGen();

// Verificando se o elemento existe antes de chamar uma função específica para a página

document.getElementById("pokedex-list") && getPokedex();
document.getElementById("pokedex-main") && getPokedexData();
document.getElementById("pokemon-main") && getPokemonData();