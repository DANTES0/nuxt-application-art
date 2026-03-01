import type { TypeProgressCardResult } from '~/types/progress/TypeProgressCardResult'

export const MocDataProgressCardResult: TypeProgressCardResult[] = [
  {
    title: 'Ваш стрик',
    value: 8,
    icon: 'mdi-fire',
    mainCardColor: '#FFBEBE',
    secondaryCardColor: '#ef8c8c',
    description: 'Это на',
    descriptionValue: 2,
  },
  {
    title: 'Работ за месяц',
    value: 14,
    icon: 'mdi-palette',
    mainCardColor: '#BEEFFF',
    secondaryCardColor: '#8ccfef',
    description: 'На',
    descriptionValue: 3,
  },
  {
    title: 'Всего работ',
    value: 87,
    icon: 'mdi-image-multiple',
    mainCardColor: '#D1FFBE',
    secondaryCardColor: '#a8ef8c',
    description: 'Вы загрузили',
    descriptionValue: 5,
  },
  {
    title: 'Среднее время',
    value: 42,
    icon: 'mdi-clock-outline',
    mainCardColor: '#F0BEFF',
    secondaryCardColor: '#d48cef',
    description: 'Минут на работу — на',
    descriptionValue: 8,
  },
]
