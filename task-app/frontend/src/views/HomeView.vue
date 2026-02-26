<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const people = ref([])

const loadData = async () => {
  const res = await axios.get('http://localhost:5000/zodiac')
  people.value = res.data
}

onMounted(loadData)
</script>

<template>
  <div class="container">
    <h1>Знаки зодиака группы</h1>

    <div class="card" v-for="person in people" :key="person.id">
      <h2>{{ person.name }}</h2>
      <p><strong>Дата рождения:</strong> {{ person.birthdate }}</p>
      <p><strong>Знак зодиака:</strong> {{ person.zodiac_sign }}</p>
      <p class="prediction">{{ person.prediction }}</p>
    </div>
  </div>
</template>

<style>
.container {
  text-align: center;
}

.card {
  border: 1px solid #ccc;
  padding: 20px;
  margin: 20px auto;
  width: 350px;
  border-radius: 10px;
  box-shadow: 0 5px 10px rgba(0,0,0,0.1);
}

.prediction {
  margin-top: 10px;
  font-style: italic;
  color: #42b883;
}
</style>