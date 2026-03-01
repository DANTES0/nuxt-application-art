<script setup lang="ts">
import type { TypeProgressCardResult } from '~/types/progress/TypeProgressCardResult'

const props = defineProps<{
  item: TypeProgressCardResult
}>()
</script>

<template>
  <v-card :color="props.item.mainCardColor" class="card rounded-lg flex-grow-1 pa-4">
    <div
      :style="{ backgroundColor: props.item.secondaryCardColor }"
      class="card-icon rounded-lg d-flex align-center justify-center"
    >
      <v-icon :icon="props.item.icon" color="white" size="48" />
    </div>

    <div class="d-flex flex-column ga-2 align-center mt-4" style="font-size: 18px">
      <div style="font-size: 34px; font-weight: 700">{{ props.item.value }}</div>
      <div style="font-weight: 500">{{ props.item.title }}</div>
      <div style="color: #4b4b4b; font-size: 12px" class="text-center">
        {{ props.item.description }}
        <span style="font-size: 16px; font-weight: 700">{{ props.item.descriptionValue }}</span>
        больше предыдущего раза
      </div>
    </div>
  </v-card>
</template>

<style scoped>
.card {
  max-width: 260px;
}

.card-icon {
  width: 64px;
  height: 64px;
  margin-left: auto;
  margin-right: auto;
}
</style>
