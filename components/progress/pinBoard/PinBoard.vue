<script setup lang="ts">
import filler1 from '~/assets/filler2.jpg'
import PinBoardImage from './PinBoardImage.vue'
import type { TypePinBoardCard } from '~/types/progress/TypePinBoardCard.js'
import { GRIDSIZE } from '~/utilities/constants/constants.js'
let draggedImage: TypePinBoardCard | null = null
let dragOffsetX = 0
let dragOffsetY = 0

const images = ref<TypePinBoardCard[]>([
  {
    id: 1,
    image: filler1,
    label: 'Яблочко',
    gridX: 0,
    gridY: 0,
  },
])

function onDragStart(event: DragEvent, image: TypePinBoardCard) {
  draggedImage = image
  const rect = event.target.getBoundingClientRect()
  dragOffsetX = event.clientX - rect.left
  dragOffsetY = event.clientY - rect.top
  event.dataTransfer?.setData('text/plain', image.id.toString())
  event.dataTransfer!.effectAllowed = 'move'
}

function onDragEnd(event: DragEvent) {
  draggedImage = null
}

function onDragOver(event: DragEvent) {
  event.preventDefault()
  event.dataTransfer!.dropEffect = 'move'
}

function onDrop(event: DragEvent) {
  event.preventDefault()

  const board = event.currentTarget as HTMLElement
  const boardRect = board.getBoundingClientRect()

  const x = event.clientX - boardRect.left
  const y = event.clientY - boardRect.top

  if (x < 0 || x > boardRect.width || y < 0 || y > boardRect.height) {
    draggedImage = null
    return
  }

  const gridX = Math.floor((x - dragOffsetX) / GRIDSIZE)
  const gridY = Math.floor((y - dragOffsetY) / GRIDSIZE)

  if (draggedImage) {
    draggedImage.gridX = Math.max(0, gridX)
    draggedImage.gridY = Math.max(0, gridY)
  }
  draggedImage = null
}
</script>

<template>
  <h2 class="mb-4 pinboard-title">Доска выражения :)</h2>
  <div class="dot-board" @dragover="onDragOver" @drop="onDrop">
    <v-btn
      density="comfortable"
      icon="mdi-plus"
      rounded="0"
      style="border-radius: 4px !important"
      elevation="4"
      class="ml-4 mt-4"
    />
    <PinBoardImage
      v-for="image in images"
      :key="image.id"
      :id="image.id"
      :image="image.image"
      :label="image.label"
      :grid-x="image.gridX"
      :grid-y="image.gridY"
      draggable="true"
      @dragstart="(e: DragEvent) => onDragStart(e, image)"
      @dragend="onDragEnd"
    />
  </div>
</template>

<style lang="css" scoped>
.dot-board {
  width: 100%;
  height: 50%;
  background-color: #fafafa;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ccircle cx='12' cy='12' r='1.2' fill='%23999'/%3E%3C/svg%3E");
  background-size: 24px 24px;
  background-repeat: repeat;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid rgba(0, 0, 0, 0.25);
  border-radius: 16px;
  position: relative;
}
.pinboard-title {
  font-style: italic;
}
</style>
