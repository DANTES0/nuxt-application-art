<script setup lang="ts">
import Dialog from '~/components/progress/Dialog.vue'
import PinBoard from '~/components/progress/pinBoard/PinBoard.vue'
import type { TypeProgressImageCarousel } from '~/types/progress/TypeProgressImageCarousel'
import { MocDataProgressCardResult } from '~/utilities/moc_data/progress/MocProgressCardResult'
import { MocDataImageCarousel } from '~/utilities/moc_data/progress/MocProgressImageCarousel'
const model = ref(null)
const isActiveDialogImages = ref(false)
const isSelectedDialogTitle = ref('')
const dialogImagesItems = ref<TypeProgressImageCarousel[]>([])

const formatedLocaleDate = (date: string) => {
  const datePrototype = new Date(date)
  return datePrototype.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  })
}
const openDialog = (date: string, items: TypeProgressImageCarousel[]) => {
  isActiveDialogImages.value = true
  isSelectedDialogTitle.value = formatedLocaleDate(date)
  dialogImagesItems.value = items
}
// const parsedArray = ref<
//   | {
//       date: string
//       item: TypeProgressImageCarousel[]
//     }[]
//   | null
// >(null)

const parsedArray = ref<Record<string, TypeProgressImageCarousel[]>>({})
onMounted(() => {
  if (!parsedArray.value) {
    parsedArray.value = {}
  }

  MocDataImageCarousel.map((data) => {
    if (Object.hasOwn(parsedArray.value, data.date)) {
      parsedArray.value[data.date]!.push(data)
    } else {
      parsedArray.value[data.date] = [data]
    }
  })

  console.log(parsedArray.value)
})
const groupedImages = computed(() => {
  return Object.entries(parsedArray.value)
    .map(([date, items]) => ({ date, items }))
    .sort((a, b) => b.date.localeCompare(a.date))
})
</script>

<template>
  <Dialog
    v-model="isActiveDialogImages"
    :title="isSelectedDialogTitle"
    :items="dialogImagesItems"
  />

  <PinBoard />
  <div class="d-flex justify-center ga-8 flex-wrap">
    <ProgressCardResult
      v-for="(item, index) in MocDataProgressCardResult"
      :key="index"
      :item="item"
    />
  </div>
  <div class="d-flex justify-center">
    <v-sheet max-width="1168" color="transparent">
      <v-slide-group :max="3" v-model="model" center-active show-arrows>
        <v-slide-group-item
          v-for="item in groupedImages"
          :key="item.date"
          v-slot="{ isSelected, toggle }"
        >
          <v-card class="ma-3 pa-4 d-flex align-center flex-column" color="transparent" flat>
            <div style="font-weight: 500">
              {{ formatedLocaleDate(item.date) }} • {{ item.items.length }} работы
            </div>
            <div
              class="position-relative d-flex align-center justify-center ga-8"
              style="width: 300px; height: 250px"
            >
              <v-img
                v-if="item.items.length != 1"
                class="position-absolute image"
                style="transform: rotate(-10deg); left: 0"
                rounded="xl"
                :width="200"
                :height="200"
                :aspect-ratio="1"
                cover
                :src="item.items.length == 2 ? item.items[0]?.image : item.items[1]?.image"
              ></v-img>
              <v-img
                v-if="item.items.length != 1"
                class="position-absolute"
                style="transform: rotate(10deg); right: 0"
                :width="200"
                :height="200"
                rounded="xl"
                :aspect-ratio="1"
                cover
                :src="item.items.length == 2 ? item.items[1]?.image : item.items[2]?.image"
              ></v-img>
              <v-img
                v-if="item.items.length >= 3 || item.items.length == 1"
                class="position-absolute"
                :width="200"
                :height="200"
                rounded="xl"
                :aspect-ratio="1"
                cover
                :src="item.items[0]?.image"
              ></v-img>
            </div>
            <v-btn class="rounded-xl text-none" @click="openDialog(item?.date, item?.items)"
              >Открыть</v-btn
            >
          </v-card>
        </v-slide-group-item>
      </v-slide-group>
    </v-sheet>
  </div>
</template>

<style lang="css" scoped>
.image {
  transition: all;
}
.image:hover {
  transform: translate(100px, 100px);
}
</style>
