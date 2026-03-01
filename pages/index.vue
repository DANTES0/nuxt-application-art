<script setup lang="ts">
const toggle = ref(null)
</script>

<template>
  <v-parallax src="/assets/bg.jpg" class="h-screen">
    <v-container class="fill-height">
      <v-btn class="ml-auto mr-auto mb-auto mt-auto" :to="'/home'">Начать</v-btn>
    </v-container>
  </v-parallax>
</template>

<style>
.item-text-color {
  color: #0049e6;
}
</style>
