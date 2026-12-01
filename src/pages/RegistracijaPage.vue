<template>
  <q-page class="page q-pa-lg text-center">

     <q-card class="registration-card q-pa-lg">
      <q-icon name="explore" color="primary" size="45px" />

      <h3 class="text-weight-bold">Registracija</h3>
      <p>
        Postanite dio CityQuest tima! Izradite korisnički račun i započnite
        istraživati gradove, prikupljati bodove i osvajati nagrade.
      </p>

      <q-form @submit="Registriraj" class="q-gutter-y-md registration-form">

        <div class="row q-col-gutter-md">
          <div class="col-6">
            <q-input outlined v-model="ime" label="Ime"
            :rules="[v => !!v.trim() || 'Unesite ime']" />
          </div>

          <div class="col-6">
            <q-input outlined v-model="prezime" label="Prezime" 
            :rules="[v => !!v.trim() || 'Unesite prezime']" />
          </div>
        </div>

        <q-input outlined v-model="korisnickoIme" label="Korisničko ime" 
        :rules="[v => !!v.trim() || 'Unesite korisničko ime']" />

        <q-input v-model="grad" label="Grad" outlined
        :rules="[v => !!v.trim() || 'Unesite grad']" />


        <q-input outlined v-model="email" label="E-mail" type="email" 
         :rules="[v => /.+@.+\..+/.test(v) || 'Unesite valjanu e-adresu']" />

        
        <q-input outlined v-model="lozinka" label="Lozinka" :type="isPwd ? 'password' : 'text'" 
        :rules="[v => v.length >= 6 || 'Lozinka mora imati najmanje 6 znakova']"
        >
            <template #append>
    <q-icon
            :name="isPwd ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="isPwd = !isPwd"
          />
      </template>
      </q-input>

        <q-input outlined v-model="potvrdaLozinke" label="Potvrdi lozinku" :type="isPwd2 ? 'password' : 'text'" 
        :rules="[v => v === lozinka || 'Lozinke se ne podudaraju']"
        >
            <template #append>
    <q-icon
            :name="isPwd2 ? 'visibility_off' : 'visibility'"
            class="cursor-pointer"
            @click="isPwd2 = !isPwd2"
          />
      </template>
      </q-input>

        <q-checkbox
          v-model="uvjeti"
          label="Slažem se s uvjetima korištenja i pravilima privatnosti"
        />

      <q-banner v-if="greska" class="bg-grey-3 text-dark">
         {{ greska }}
      </q-banner>

        <div class="text-center q-mt-md">
        <q-btn
          color="primary"
          type="submit"
          label="Registriraj se"
          :disable="!uvjeti"
        />
      </div>
      </q-form>

    </q-card>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '@/services/auth'

const router = useRouter()

const uvjeti = ref(false)
const ime = ref('')
const prezime = ref('')
const email = ref('')
const grad = ref('');
const korisnickoIme = ref('')
const lozinka = ref('')
const potvrdaLozinke = ref('')
const greska = ref('')

const isPwd = ref(true)
const isPwd2 = ref(true)

function Registriraj()  {
  greska.value= ''

    try {
    register(ime.value, prezime.value, email.value, korisnickoIme.value,grad.value, lozinka.value);
    router.push('/profil');
  } catch (e) {
    greska.value = e.message;
  }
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
</style>