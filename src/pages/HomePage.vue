<template>
  <q-page class="home-page q-pa-lg">
    <div class="text-center q-mt-xl">
      <h3 class="text-weight-bold">CityQuest</h3>
      <p class="text-grey-7">Istraži grad na drugačiji način.</p>
    </div>

    <div class="welcome-section q-pa-lg q-mt-xl">
      <h5 class="text-weight-bold">Dobrodošli u CityQuest!</h5>
      <p>
        Otkrij nova mjesta, upoznaj grad i pronađi
        zanimljive lokacije.
      </p>
    </div>
  </q-page>
</template>

<script setup>
//
</script>

<style scoped>
.home-page {
  background-color: #f4f6f8;
}

h3 {
  color: #263b59;
  margin-bottom: 8px;
}

.welcome-section {
  background-color: #dce8f5;
  border-radius: 8px;
  color: #263b59;
}

.welcome-section h5 {
  margin-top: 0;
}

.welcome-section p {
  margin-bottom: 0;
  line-height: 1.6;
}
</style>