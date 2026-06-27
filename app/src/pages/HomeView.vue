<template>
 <RegistrationForm />
 <Props v-for="(item, index) in dataBase"
      :name = "item.name"
      :department= item.department
      :salary="item.salary"
      :position="index"
      v-on:deleteItem="deleteCard"
 
 />
</template>

<script setup>
import RegistrationForm from '../components/RegistrationForm.vue';
import Props from '../components/Props.vue';
import { ref } from 'vue';


const dataBase = ref([
  {
    name : "Waiguru",
    department: "IT",
    salary : 30000

  },
   {
    name : "Wairimu",
    department: "Transport",
    salary : 20000
    
  },
  {
    name : "Wairimu",
    department: "Transport",
    salary : 20000
    
  }
])

function deleteCard(position){
  dataBase.value.splice(position, 1)
}


</script>


