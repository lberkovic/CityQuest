<template>
  <q-page class="page q-pa-lg text-center">
    <h3 class="text-weight-bold">Registracija</h3>
    <p>
      Postanite dio CityQuest tima! Izradite korisnički račun i započnite
      istraživati gradove, prikupljati bodove i osvajati nagrade.
    </p>

    <q-form class="q-gutter-md registration-form">

      <div class="row q-col-gutter-md">
        <div class="col-6">
          <q-input outlined v-model="ime" label="Ime" />
        </div>

        <div class="col-6">
          <q-input outlined v-model="prezime" label="Prezime" />
        </div>
      </div>

      <q-input outlined v-model="email" label="E-mail" />

      <q-input outlined v-model="korisnickoIme" label="Korisničko ime" />

      <q-input outlined v-model="lozinka" label="Lozinka" type="password" />

      <q-input outlined v-model="potvrdaLozinke" label="Potvrdi lozinku" type="password" />


    </q-form>

    <div class="text-center q-mt-md">
  <q-btn color="primary" label="Registriraj se" />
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