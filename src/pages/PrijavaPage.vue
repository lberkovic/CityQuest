<template>
  <q-page class="page q-pa-lg text-center">

    <q-card class="registration-card q-pa-lg">
      <q-icon name="person_pin" color="primary" size="45px" />

      <h3 class="text-weight-bold">Prijava</h3>
      <p>
        Prijavite se u svoj korisnički račun i nastavite svoju CityQuest avanturu.
        Pristupite svojim rutama, postignućima i osvojenim nagradama.
      </p>

      <q-form class="q-gutter-md registration-form">
        <q-input outlined v-model="email" label="E-mail" type="email" 
         :rules="[v => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']" />

        <q-input outlined v-model="lozinka" label="Lozinka" :type="isPwd ? 'password' : 'text'" 
        >
            <template #append>
    <q-icon
            :name="isPwd ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="isPwd = !isPwd"
          />
      </template>
      </q-input>

        <div class="text-right q-mt-sm">
          <a href="" class="text-primary">Zaboravljena lozinka?</a>
        </div>
        <div class="text-right q-mt-sm">
       <router-link to="/registracija" class="text-primary" style="text-decoration: none;">
      Nemate račun? Registrirajte se
      </router-link>
        </div>
        
      </q-form>

      <div class="text-center q-mt-md">
        <q-btn
          color="primary"
          label="Prijavi se"
        />
      </div>

    </q-card>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const lozinka = ref('')
const isPwd = ref(true)
</script>

<style scoped>
.page {
  background-color: #eaf1f8;
}

.registration-card {
  max-width: 500px;
  margin: 20px auto;
  border-radius: 12px;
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

a {
  text-decoration: none;
  font-size: 14px;
}
</style>