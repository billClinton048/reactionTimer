<template>
  <div class="container">
    <h1>Reaction Timer 👀</h1>
    <button :disabled="isPlaying" @click="start">Play</button>

    <ReactionBlock :delay="delay" v-if="isPlaying" @end ="endGame"/>
    <Results v-if="showResults" :score = "score" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import ReactionBlock from "../components/ReactionBlock.vue";
import Results from "../components/Results.vue";
// Variables
const delay = ref(null);
const isPlaying = ref(false);
const score = ref(null);
const showResults = ref(false);

const start = () => {
  delay.value = 2000 + Math.random() * 5000;
  isPlaying.value = true;
  showResults.value = false;
};

// end Game
const endGame = (reactionTime) => {
    score.value = reactionTime;
    isPlaying.value = false
    showResults.value  = true

}
</script>
<style scoped>
.container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.container button {
  background-color: burlywood;
  color: black;
  border: none;
  padding: 5px 10px;
}
button :disabled{
    cursor: none;
}
</style>
