<template>
  <q-page class="page q-pa-lg text-center">

    <q-card class="registration-card q-pa-lg">
      <q-icon name="person_pin" color="primary" size="45px" />

      <h3 class="text-weight-bold">Prijava</h3>
      <p>
        Prijavite se u svoj korisnički račun i nastavite svoju CityQuest avanturu.
        Pristupite svojim rutama, postignućima i osvojenim nagradama.
      </p>

      <q-form @submit="prijavi" class="q-gutter-md" style="max-width: 420px">
        <q-input outlined v-model="email" label="E-mail" type="email" 
         :rules="[v => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']" />

        <q-input outlined v-model="lozinka" label="Lozinka" 
          :type="isPwd ? 'password' : 'text'"
        >
          <template v-slot:append>
            <q-icon
              :name="isPwd ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="isPwd = !isPwd"
            />
          </template>
        </q-input>

        <q-banner v-if="greska" class="bg-grey-3 text-dark">
          {{ greska }}
        </q-banner>

        <div class="text-center q-mt-md">
          <q-btn
            type="submit"
            label="Prijavi se"
            color="primary"
          />
        </div>

        <div class="text-right q-mt-sm">
          <a href="#" class="text-primary"
            @click.prevent="popupLozinka = true">
            Zaboravljena lozinka?
          </a>
        </div>
        <div class="text-right q-mt-sm">
       <router-link to="/registracija" class="text-primary" style="text-decoration: none;">
      Nemate račun? Registrirajte se
      </router-link>
        </div>
        
      </q-form>


    </q-card>

    <q-dialog v-model="popupLozinka">
  <q-card style="width: 350px; max-width: 90vw;">

    <q-card-section>
      <div class="text-h6">Zaboravljena lozinka?</div>

      <p>
        Unesite svoju e-mail adresu kako biste zatražili
        promjenu lozinke.
      </p>
    </q-card-section>

    <q-form @submit="posaljiZahtjev">

      <q-card-section>
        <q-input
          outlined
          v-model="emailZaLozinku"
          label="E-mail"
          type="email"
          lazy-rules
          :rules="[
            v => !!v || 'Unesite e-mail adresu',
            v => /.+@.+\..+/.test(v) || 'Unesite ispravnu e-mail adresu'
          ]"
        />
      </q-card-section>

      <q-card-actions align="right">
        <q-btn
          flat
          label="Odustani"
          color="dark"
          v-close-popup
        />

        <q-btn
          label="Pošalji"
          color="primary"
          type="submit"
        />
      </q-card-actions>

    </q-form>

  </q-card>
</q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { login } from '../services/auth';
const route = useRoute();
const router = useRouter();
const email = ref('');
const lozinka = ref('');
const greska = ref('');
const isPwd = ref(true);
const popupLozinka = ref(false)
const emailZaLozinku = ref('')

function prijavi() {
  greska.value = '';
  try {
    login(email.value, lozinka.value);
    const next = route.query.redirect;
    const destination = typeof next === 'string' &&
      next.startsWith('/') && !next.startsWith('//') ? next : '/profil';
    router.push(destination);
  } catch (e) {
    greska.value = e.message;
  }
}

function posaljiZahtjev() {
  alert('Zahtjev za promjenu lozinke je poslan.')

  popupLozinka.value = false
  emailZaLozinku.value = ''
}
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