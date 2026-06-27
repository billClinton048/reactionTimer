<template>
    <div>
        <h1>{{ name }}</h1>
        <p>{{ department }}</p>
        <p>{{ salary }}</p>
        <p>{{ position }}</p>
        <button @click="$emit('deleteItem', position)">
            Delete
        </button>

    </div>
</template>

<script setup>
defineProps({
    name: String,
    department: String,
    salary: Number,
    position: Number
})


</script>