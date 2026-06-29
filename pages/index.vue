<script setup lang="ts">
import Auth from '~/components/auth/Auth.vue'

const toggle = ref(null)
const isOpenAuthDialog = ref<boolean>(false)
</script>

<template>
  <v-parallax src="/assets/bg.jpg" class="h-screen">
    <v-container class="fill-height">
      <v-btn class="ml-auto mr-auto mb-auto mt-auto" :to="'/home'">Начать</v-btn>
      <v-btn class="ml-auto mr-auto mb-auto mt-auto" @click="() => (isOpenAuthDialog = true)"
        >Войти</v-btn
      >
    </v-container>
  </v-parallax>
  <Auth v-model="isOpenAuthDialog" />
</template>

<style>
.item-text-color {
  color: #0049e6;
}
</style>
