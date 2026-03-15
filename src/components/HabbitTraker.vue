<script setup lang="ts">
import { useGoogleSheets } from '@/composables/useGoogleSheets';
import { onMounted } from 'vue';

const { data, fetchData } = useGoogleSheets();

onMounted(() => {
  fetchData();
  console.log(data)
});

</script>

<template>
  <nav class="navMenu">
    <div v-for="value in data" :key="value.id">
        {{value}}
    </div>
  </nav>
</template>

<style scoped>

</style>
