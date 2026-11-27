<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title> CityQuest </q-toolbar-title>

          <q-btn
          label="Prijava" to="/prijava"
          color="white"
          text-color="blue-grey-10"
          />

          <q-btn
          label="Registracija" to="/registracija"
          color="white"
          text-color="blue-grey-10"
          class="q-ml-sm"
          />

      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Brza traka </q-item-label>

        <EssentialLink
          v-for="link in linksList"
          :key="link.label"
          v-bind="link"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>


<script setup>
import { ref } from 'vue'
import EssentialLink from '@/components/EssentialLink.vue'

const linksList = [
  {
    label: 'Početna',
    caption: 'Početna stranica',
    icon: 'home',
    goTo: '/'
  },
  {
    label: 'Profil',
    caption: 'Moj korisnički profil',
    icon: 'person',
    goTo: '/profil'
  },
  {
    label: 'Partneri',
    caption: 'Naši partneri',
    icon: 'handshake',
    goTo: '/partneri'
  },
  {
    label: 'O nama',
    caption: 'Informacije o CityQuestu',
    icon: 'info',
    goTo: '/o-nama'
  },
  {
    label: 'Ljestvica',
    caption: 'Top 100 igrača',
    icon: 'leaderboard',
    goTo: '/ljestvica'
  },
  {
    label: 'Nagrade',
    caption: 'Potencijalne nagrade',
    icon: 'emoji_events',
    goTo: '/nagrade'
  }
  
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>

