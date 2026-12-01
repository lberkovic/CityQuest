
<template>
  <q-page class="q-pa-lg" style="background-color: #f4f6f8;">

    <div class="q-mx-auto" style="max-width: 900px;">

      <div class="text-center">

        <q-icon
          name="account_circle"
          size="70px"
          color="blue-grey-9"
        />

        <h3>Profil</h3>

        <p>
          Ovdje možete pregledati svoj profil, bodove i trenutačnu
          razinu. Također možete pogledati svoja postignuća,
          rute i nagrade.
        </p>
      
      </div>

      <q-card class="profile-card q-mt-xl">

        <q-card-section>

          <div class="text-h6 text-weight-bold text-primary q-mb-md">
            Osobni podaci
          </div>

          <div class="q-mb-md">
            <div class="text-grey-7">Ime i prezime</div>
            <div class="text-subtitle1">
              {{ currentUser.ime }} {{ currentUser.prezime }}
            </div>
          </div>

          <q-separator class="q-my-md" />

          <div class="q-mb-md">
            <div class="text-grey-7">Korisničko ime</div>
            <div class="text-subtitle1">
              {{ currentUser.korisnickoIme }}
            </div>
          </div>

          <q-separator class="q-my-md" />

          <div class="q-mb-md">
            <div class="text-grey-7">E-mail</div>
            <div class="text-subtitle1">
              {{ currentUser.email }}
            </div>
          </div>

          <q-separator class="q-my-md" />

          <div>
            <div class="text-grey-7">Grad</div>
            <div class="text-subtitle1">
              {{ currentUser.grad || 'Nije naveden' }}
            </div>
          </div>

        </q-card-section>

      </q-card>

      <div class="row q-col-gutter-md q-mt-xl">

        <div class="col-12 col-sm-4">
          <q-btn
            class="full-width"
            to="/moja-postignuca"
            icon="emoji_events"
            label="Postignuća"
            stack
            color="blue-grey-9"
            size="lg"
            style="height: 140px;"
          />
        </div>

        <div class="col-12 col-sm-4">
          <q-btn
            class="full-width"
            to="/moje-rute"
            icon="map"
            label="Osobne rute"
            stack
            color="blue-grey-9"
            size="lg"
            style="height: 140px;"
          />
        </div>

        <div class="col-12 col-sm-4">
          <q-btn
            class="full-width"
            to="/moje-nagrade"
            icon="card_giftcard"
            label="Osobne nagrade"
            stack
            color="blue-grey-9"
            size="lg"
            style="height: 140px;"
          />
        </div>

      </div>

    </div>

  </q-page>
</template>

<script setup>
import { currentUser } from '@/services/auth'
</script>

<style>
.page {
  background-color: #eaf1f8;
}

.profile-card {
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  border-radius: 12px;
}

h3 {
  color: #263b59;
  font-weight: bold;
  margin-bottom: 15px;
}

p {
  color: #52647a;
  font-size: 16px;
  max-width: 600px;
  margin: auto;
  line-height: 1.5;
}
</style>
