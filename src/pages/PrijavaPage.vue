<template>
  <q-page class="page q-pa-lg text-center">
    <h3 class="text-weight-bold">Prijava</h3>
    <p>
      Prijavite se u svoj korisnički račun i nastavite svoju CityQuest avanturu.
      Pristupite svojim rutama, postignućima i osvojenim nagradama.
    </p>
    <q-form class="q-gutter-md registration-form">

      <q-input outlined v-model="email" label="E-mail" />

      <q-input outlined v-model="lozinka" label="Lozinka" type="password" />

    </q-form>

    <div class="text-center q-mt-md">
  <q-btn color="primary" label="Prijavi se" />
</div>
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

.registration-form {
  max-width: 450px;
  margin: 30px auto 0;
}
</style>
