<template>
  <section  v-if="isLoading || randomPokemon.id === null" class="flex flex-col justify-center items-center w-full h-screen">
    <h1 class="text-3xl"> Espere por favor</h1>
    <h3 class="animate-pulse"> Cargando Pókemons</h3>
  </section>

  <section  v-else class="flex flex-col justify-center items-center w-full h-screen">
    <h1 class="m-5">¿Quién es este Pókemon?</h1>
    <div class="h-20">
      <button class="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-700 transition-all"
      v-if="gameStatus !== GameStatus.playing"
      @click="getNextRound(4)"
      >
        ¿Jugar de nuevo?
      </button>
    </div>


    <!-- Pókemon Picture -->
    <PokemonPicture :pokemon-id="randomPokemon.id" :show-pokemon="gameStatus !== GameStatus.playing" />

    <!-- Pókemon Options -->
    <PokemonOptions
      :options="options"
      :block-selection="gameStatus!== GameStatus.playing"
      :correct-answer="randomPokemon.id"
      @selected-option="checkAnswer"
      />
  </section>

</template>

<script setup lang="ts">
import PokemonPicture from '../components/PokemonPicture.vue';
import PokemonOptions from '../components/PokemonOptions.vue';
import { usePokemonGame } from '../composables/usePokemonGame';
import { GameStatus } from '../interfaces';

const { randomPokemon, isLoading, gameStatus, pokemonOptions:options, checkAnswer, getNextRound } = usePokemonGame();

</script>
