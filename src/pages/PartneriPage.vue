<template>
  <q-page class="page q-pa-lg text-center">
    <h3 class="text-weight-bold">Partnerski objekti</h3>
    <p>
      Upoznajte partnerske objekte koji sudjeluju u CityQuest projektu.
      Istražite njihovu ponudu i otkrijte pogodnosti koje možete ostvariti korištenjem aplikacije.
    </p>
    <div class="q-pa-md row items-start q-gutter-md">
      <q-card class="my-card">
        <q-img 
          src="src/assets/KingsStation.jpg"
          height="450px">
          <div class="absolute-bottom text-h6 text-left"> King's Caffe Smash Station </div>
        </q-img>

        <q-card-section>
          <div class="text-subtitle1">King's Caffe Smash Station nalazi se u Rijeci.</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          Uživajte u odličnoj atmosferi, ukusnoj hrani i zabavi uz jedinstveni koncept smash tenisa. Posjetite nas u Rijeci!
        </q-card-section>

        <q-card-actions>
          <q-btn
            href="https://www.kingscaffe.com/kings-caffe-smash-station"
            target="_blank"
            label="Saznaj više"
            color="primary"
            flat
            icon-right="open_in_new"
          />
        </q-card-actions>
      </q-card>

      <q-card class="my-card">
        <q-img 
          src="src/assets/muzej.jpg"
          height="450px">
          <div class="absolute-bottom text-h6 text-left"> Pomorski i povijesni muzej Hrvatskog primorja Rijeka </div>
        </q-img>

        <q-card-section>
          <div class="text-subtitle1">Pomorski i povijesni muzej Hrvatskog primorja nalazi se u Rijeci.</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          Otkrijte bogatu povijest Rijeke i Hrvatskog primorja kroz zanimljive muzejske zbirke, povijesne predmete i kulturnu baštinu. Posjetite muzej i upoznajte prošlost ovog kraja na jedinstven način!
        </q-card-section>

        <q-card-actions>
          <q-btn
            href="https://ppmhp.hr/"
            target="_blank"
            label="Saznaj više"
            color="primary"
            flat
            icon-right="open_in_new"
          />
        </q-card-actions>
      </q-card>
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

.my-card {
  width: 450px;
  min-height: 600px;
  max-width: 100%;
  border-radius: 12px;
  overflow: hidden;
  margin-top: 40px;
}
</style>