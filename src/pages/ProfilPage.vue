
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
//
</script>

<style>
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
