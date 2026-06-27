<template>
    <div>
        <p>Reaction Time: {{ prop.score }}</p>
        <p>{{ rank }}</p>

    </div>
</template>

<script setup>
import { ref } from 'vue';


const rank = ref(null)
const prop = defineProps({
    score: Number
})

if(prop.score < 350){
    rank.value = "Hurray 🐱‍🏍"
}else if(prop.score < 600){
    rank.value = "YAY 😀"
}else{
    rank.value = "Snail Pace 🐌..."
}

</script>

