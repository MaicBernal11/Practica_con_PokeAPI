// URL base de la PokeAPI
const API_URL = 'https://pokeapi.co/api/v2/pokemon/';

// Variable para seguimiento del Pokémon actual
let currentPokemonId = 1;

// Elementos del DOM
const pokemonImage = document.getElementById('pokemonImage');
const pokemonName = document.getElementById('pokemonName');
const pokemonId = document.getElementById('pokemonId');
const pokemonType = document.getElementById('pokemonType');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pokemonInput = document.getElementById('pokemonInput');

// Event listeners
prevBtn.addEventListener('click', previousPokemon);
nextBtn.addEventListener('click', nextPokemon);
document.getElementById('randomBtn').addEventListener('click', randomPokemon);
pokemonInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const id = parseInt(pokemonInput.value);
        if (id >= 1 && id <= 1025) {
            currentPokemonId = id;
            fetchPokemon(currentPokemonId);
        } else {
            alert('Por favor ingresa un número entre 1 y 1025');
        }
        pokemonInput.value = '';
    }
});

// Función para obtener datos del Pokémon
async function fetchPokemon(id) {
    try {
        const response = await fetch(`${API_URL}${id}`);
        
        if (!response.ok) {
            throw new Error('Pokémon no encontrado');
        }
        
        const data = await response.json();
        console.log('Datos obtenidos:', data);
        displayPokemon(data);
    } catch (error) {
        console.error('Error en la solicitud:', error);
        pokemonName.textContent = 'Error';
        pokemonImage.src = 'https://via.placeholder.com/300?text=No+Found';
        pokemonId.textContent = '#0000';
        pokemonType.textContent = 'No encontrado';
        resetStats();
    }
}

// Función para resetear estadísticas
function resetStats() {
    document.getElementById('hp').textContent = '0';
    document.getElementById('attack').textContent = '0';
    document.getElementById('defense').textContent = '0';
    document.getElementById('spAtk').textContent = '0';
    document.getElementById('spDef').textContent = '0';
    document.getElementById('speed').textContent = '0';
    
    document.getElementById('hpBar').style.width = '0%';
    document.getElementById('attackBar').style.width = '0%';
    document.getElementById('defenseBar').style.width = '0%';
    document.getElementById('spAtkBar').style.width = '0%';
    document.getElementById('spDefBar').style.width = '0%';
    document.getElementById('speedBar').style.width = '0%';
}

// Función para mostrar los datos del Pokémon
function displayPokemon(pokemon) {
    // Imagen
    pokemonImage.src = pokemon.sprites.other['official-artwork'].front_default || 
                       pokemon.sprites.front_default;
    pokemonImage.alt = pokemon.name;
    
    // Nombre
    pokemonName.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    
    // ID
    pokemonId.textContent = `#${pokemon.id.toString().padStart(4, '0')}`;
    
    // Tipo
    const types = pokemon.types.map(type => type.type.name).join(', ');
    pokemonType.textContent = types.charAt(0).toUpperCase() + types.slice(1);
    
    // Estadísticas
    displayStats(pokemon.stats);
}

// Función para mostrar las estadísticas
function displayStats(stats) {
    const statMap = {
        'hp': 'hp',
        'attack': 'attack',
        'defense': 'defense',
        'special-attack': 'spAtk',
        'special-defense': 'spDef',
        'speed': 'speed'
    };

    stats.forEach(stat => {
        const statKey = statMap[stat.stat.name];
        if (statKey) {
            const value = stat.base_stat;
            const maxValue = 150;
            const percentage = (value / maxValue) * 100;
            
            document.getElementById(statKey).textContent = value;
            document.getElementById(statKey + 'Bar').style.width = percentage + '%';
        }
    });
}

// Función para ir al Pokémon anterior
function previousPokemon() {
    if (currentPokemonId > 1) {
        currentPokemonId--;
        fetchPokemon(currentPokemonId);
    } else {
        alert('Este es el primer Pokémon');
    }
}

// Función para ir al siguiente Pokémon
function nextPokemon() {
    if (currentPokemonId < 1025) {
        currentPokemonId++;
        fetchPokemon(currentPokemonId);
    } else {
        alert('Este es el último Pokémon');
    }
}

// Función para obtener un Pokémon aleatorio
function randomPokemon() {
    currentPokemonId = Math.floor(Math.random() * 1025) + 1;
    fetchPokemon(currentPokemonId);
}

// Cargar el primer Pokémon al iniciar
fetchPokemon(currentPokemonId);