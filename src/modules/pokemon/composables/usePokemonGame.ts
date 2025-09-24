import {onMounted, ref, computed} from 'vue';
import { GameStatus, type PokemonListResponse, type Pokemon } from '../interfaces';
import pokemonApi from '../api/pokemonApi';
import confetti from 'canvas-confetti';


export const usePokemonGame = () => {
  const gameStatus = ref<GameStatus>(GameStatus.playing);
  const pokemons = ref(<Pokemon[]>[]);
  const pokemonOptions = ref(<Pokemon[]>[]);

  const randomPokemon = computed( () => {
      const index = Math.floor( Math.random() * pokemonOptions.value.length );
      console.log(pokemonOptions.value[index])
      return pokemonOptions.value[index];
  });

  const isLoading = computed( ()=> pokemons.value.length === 0 );

  const getPokemons = async (): Promise<Pokemon[]> => {
    const response = await pokemonApi.get<PokemonListResponse>('?limit=151');

    const pokemonsArray = response.data.results.map( pokemon => {
    const urlParts = pokemon.url.split('/');
    const id = urlParts[urlParts.length - 2] ?? 0 ;
    return {
        name: pokemon.name,
        id: +id
      }
    });

    return pokemonsArray.sort( () => Math.random() - 0.5 );

  }

  const getNextRound = ( howMany: number = 4) => {
    gameStatus.value = GameStatus.playing;
    pokemonOptions.value = pokemons.value.splice(0, howMany);
    pokemons.value = pokemons.value.slice(howMany);
  };

  const checkAnswer = (id: number) => {
    const hasWon = randomPokemon.value.id === id;


    if(hasWon) {
      gameStatus.value = GameStatus.won
      confetti({
        particleCount: 300,
        spread: 150,
        origin: {y: 0.6}
      })
      return;
    }

    gameStatus.value = GameStatus.lost;

  };


  onMounted(async () => {
    pokemons.value = await getPokemons();
    getNextRound();
    console.log(pokemonOptions.value);

  });


  return {
    gameStatus,
    getPokemons,
    isLoading,
    pokemonOptions,
    randomPokemon,

    getNextRound,
    checkAnswer
  };
}
