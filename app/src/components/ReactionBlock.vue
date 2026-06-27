<template>
  <div @click="stopTimer" v-if="showBlock" class="block">
    Click Me!
  {{ reactionTime }}
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

// Varibles
const timer = ref(null);
const reactionTime = ref(0);
const showBlock = ref(false);

const prop = defineProps({
  delay: Number,
});

const emit = defineEmits(['end'])


onMounted(() => {
  setTimeout(() => {
    showBlock.value = true;
    startTimer();
  }, prop.delay);
});

const startTimer = () => {
  timer.value = setInterval(() =>{
    reactionTime.value += 10
  }, 10)
}

const stopTimer = () =>{
  clearInterval(timer.value);
  emit("end", reactionTime.value);
}


</script>
<style scoped>
.block {
  width: 200px;
  height: 200px;
  background-color: burlywood;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 50px;
}
</style>
