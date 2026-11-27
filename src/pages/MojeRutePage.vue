<template>
<div class="back-container">
    <q-btn
      flat
      icon="arrow_back"
      label="Nazad"
      to="/profil"
      color="blue-grey-9"
    />
  </div>
  <q-page class="page q-pa-lg text-center">
    <h3 class="text-weight-bold">Moje rute</h3>
    <p>
      Pregledajte svoje aktivne i završene turističke rute.
      Pratite napredak obilaska znamenitosti, nastavite započete rute
      i pregledajte rezultate prethodnih avantura.
    </p>
  </q-page>
</template>

<script setup>
//
</script>

<style scoped>
.page {
  background-color: #f4f6f8;
}

h3 {
  color: #263b59;
  margin-bottom: 16px;
}

p {
  color: #263b59;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}
</style>
