<script setup>
import { ref } from 'vue'

defineProps({
  title: String,
  date: String,
  description: String
})

const show = ref(false)

const toggle = () => {
  show.value = !show.value
}
</script>

<template>
  <div class="card">
    <h2>{{ title }}</h2>
    <p><strong>Дата:</strong> {{ date }}</p>

    <button @click="toggle">
      {{ show ? 'Скрыть' : 'Подробнее' }}
    </button>

    <transition name="fade">
      <p v-if="show" class="desc">
        {{ description }}
      </p>
    </transition>

    <button class="buy">Купить билет</button>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #ccc;
  padding: 20px;
  margin: 20px;
  width: 300px;
  border-radius: 10px;
  box-shadow: 0 5px 10px rgba(0,0,0,0.1);
}

button {
  margin-top: 10px;
  padding: 6px 10px;
  cursor: pointer;
}

.buy {
  background: #42b883;
  color: white;
  border: none;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>