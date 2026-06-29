<script lang="ts" setup>
import type { TypeProgressImageCarousel } from '~/types/progress/TypeProgressImageCarousel'
import ImagePreview from '../UI/ImagePreview.vue'

defineProps<{
  title: string
  items: TypeProgressImageCarousel[]
  //   isActive: boolean
}>()
const isActive = defineModel<boolean>()
const isOpenImagePreview = ref<boolean>(false)
const selectedImage = ref<TypeProgressImageCarousel>()
const openImagePreview = (item: TypeProgressImageCarousel) => {
  console.log(item)
  isOpenImagePreview.value = true
  selectedImage.value = item
}
</script>

<template>
  <ImagePreview :item="selectedImage" v-model="isOpenImagePreview" />
  <v-dialog v-model="isActive" max-width="1024">
    <v-card>
      <v-card-title class="d-flex align-center justify-space-between">
        <div>
          <h3>{{ title }}</h3>
        </div>
        <v-btn
          icon="mdi-close"
          variant="text"
          active-color="red"
          @click="isActive = false"
          class="close-button"
        />
      </v-card-title>
      <v-divider />
      <v-card-text>
        <!-- <div class="d-flex">
          <div v-for="item in items" :key="item.id">
            <v-img :src="item.image" :width="240" :height="240" cover />
          </div>
        </div> -->
        <v-row align="center">
          <v-col v-for="item in items" :key="item.id" cols="4">
            <v-img
              :src="item.image"
              :width="240"
              :height="240"
              cover
              class="ml-auto mr-auto cursor-pointer"
              rounded="xl"
              @click="openImagePreview(item)"
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.close-button {
  transition: color 0.5s;
}
.close-button:hover {
  color: rgb(156, 0, 0);
}
</style>
