<script setup lang="ts">
import type { TypePinBoardCard } from '~/types/progress/TypePinBoardCard'
import { GRIDSIZE } from '~/utilities/constants/constants'

const props = defineProps<TypePinBoardCard>()
</script>

<template>
  <div
    class="pinboard-card"
    :style="{
      left: `${gridX * GRIDSIZE}px`,
      top: `${gridY * GRIDSIZE}px`,
    }"
  >
    <v-icon color="error" class="pinboard-card-pin" size="x-large"> mdi-cat </v-icon>
    <v-img
      :width="218"
      :height="160"
      :src="props.image"
      cover
      class="pinboard-card-img"
      draggable="false"
    />
    <div class="pinboard-card-label">{{ props.label }}</div>
  </div>
</template>

<style scoped>
.pinboard-card {
  width: 250px;
  height: 220px;
  background-color: white;
  box-shadow: 0px 4px 6px 1px rgba(0, 0, 0, 0.25);
  position: relative;
  user-select: none;
  cursor: grab;
  transition:
    left 0.15s ease,
    top 0.15s ease;
  z-index: 1;
  position: absolute;
}

.pinboard-card:active {
  cursor: grabbing;
  z-index: 10;
}

.pinboard-card.dragging {
  opacity: 0.5;
  transform: scale(1.05);
}

.pinboard-card:hover {
  box-shadow: 0px 6px 12px 2px rgba(0, 0, 0, 0.3);
  z-index: 5;
}

.pinboard-card-pin {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: -16px;
}
.pinboard-card-img {
  margin-left: auto;
  margin-right: auto;
}
.pinboard-card-img :deep(img) {
  margin-top: 16px;
}
.pinboard-card-label {
  display: flex;
  justify-content: center;
  margin-top: 16px;
  font-weight: 500;
}
</style>
