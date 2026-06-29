<script lang="ts" setup>
import { useTheme } from 'vuetify'

const theme = useTheme()
</script>

<template>
  <v-app style="background: #f8fafc">
    <div class="d-flex">
      <v-navigation-drawer
        expand-on-hover
        permanent
        rail
        v-if="$route.path != '/'"
        style="position: static; height: 100vh; flex-shrink: 0"
        color="#f8fafc"
      >
        <v-list>
          <v-list-item
            prepend-avatar="../assets/64.jpg"
            title="John Dee"
            subtitle="Люблю кошка жену"
          >
          </v-list-item>
          <v-divider />
          <v-list-item
            title="Мой прогресс"
            prepend-icon="mdi-table-account"
            value="myProgress"
            :to="'/progress'"
          />
          <v-divider />
          <v-list-item
            title="Поменять тему"
            prepend-icon="mdi-theme-light-dark"
            @click="() => theme.toggle()"
          />
          <v-list-item title="Выйти из аккаунта" prepend-icon="mdi-logout" />
        </v-list>
      </v-navigation-drawer>
      <v-container class="flex-grow-1">
        <NuxtPage />
      </v-container>
    </div>
  </v-app>
</template>
