<script setup lang="ts">
import logo from '@/assets/logo.png'
const isOpenAuthDialog = defineModel<boolean>()
</script>

<template>
  <v-dialog v-model="isOpenAuthDialog" :max-width="600">
    <v-card rounded="xl">
      <v-form @submit.prevent>
        <v-card-title class="">
          <div class="d-flex flex-column align-center justify-center">
            <v-img :src="logo" max-width="196" :height="196" :width="196" :aspect-ratio="1" />
            <v-divider style="width: 500px" />
          </div>
        </v-card-title>
        <v-card-text>
          <div>
            <div class="ml-4 mb-2">Почта</div>
            <v-text-field variant="solo-filled" rounded="xl" clearable />
          </div>
          <div>
            <div class="ml-4 mb-2">Пароль</div>
            <v-text-field variant="solo-filled" rounded="xl" clearable />
          </div>
        </v-card-text>
        <v-card-actions class="justify-center">
          <div class="d-flex flex-column align-items ga-4">
            <div class="d-flex ga-4">
              <v-btn elevation="2" icon="mdi-book-open-blank-variant" />
              <v-btn elevation="2" icon="mdi-book-open-blank-variant" />
              <v-btn elevation="2" icon="mdi-book-open-blank-variant" />
            </div>
            <v-btn
              class="text-none mb-4"
              rounded="xl"
              color="primary"
              variant="flat"
              style="font-weight: 400; font-size: 18px"
              >Войти</v-btn
            >
          </div>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<style scoped></style>
