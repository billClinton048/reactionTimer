<template>

  <h1>{{ message }}</h1>
  <h2>{{ count }}</h2>
  <input v-model="name" type="text" placeholder="Enter Your name">
  <h3>You have Typed : {{ name }}</h3>
  
  <br>

  <button @click="addAtClick">
    Click Me! 
  </button>

</template>

<script setup>
import { ref } from 'vue'
const message = "One Term"
let count = ref(0)
const name = ref("")


//  function to add
function addAtClick(){
   count.value += 100

}



</script>
<style scoped>
button{
  background-color: blue;
}
</style>

