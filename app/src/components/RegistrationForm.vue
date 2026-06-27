<template>
    <div>
        <input v-model="studentName" type="text" placeholder="Enter Name">
        <button @click="addStudent">
            Add Student
        </button>
        <p>
            Number of Students : {{ students.length }}
        </p>
        <ul>
            <li v-for="student in students">
                {{ student }}
            </li>
        </ul>

    </div>
</template>

<script setup>
import { ref } from 'vue';

const studentName = ref("")
const students = ref([])

function addStudent(){
    if(studentName.value.trim()){
        students.value.push(studentName.value)
        studentName.value=""
    }
}

</script>

