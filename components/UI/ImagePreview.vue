<script lang="ts" setup>
import { useDisplay } from 'vuetify'
import type { TypeProgressImageCarousel } from '~/types/progress/TypeProgressImageCarousel'
const isOpenImagePreview = defineModel<boolean>()

const props = defineProps<{
  item: TypeProgressImageCarousel
}>()

const { width, height } = useDisplay()
</script>

<template>
  <!-- fullscreen -->
  <v-dialog
    transition="fade-transition"
    v-model="isOpenImagePreview"
    opacity="0.8"
    style="max-width: 1024px"
  >
    <!-- <v-card :width="item.width" :height="item.height"> -->
    <div class="d-flex justify-center">
      <!-- <v-img :src="props.item.image" fill :aspect-ratio="1" /> -->
      <v-img
        :src="props.item.image"
        :aspect-ratio="props.item.width / props.item.height"
        max-width="95vw"
        max-height="95vh"
        style="object-fit: fill"
      />
      <!-- :height="props.item.height" -->
    </div>
    <!-- </v-card> -->
    <!-- <v-card> Открылось изображение </v-card> -->
  </v-dialog>
</template>

<style scoped></style>
