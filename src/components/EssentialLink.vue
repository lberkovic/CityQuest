
<template>
  <q-item clickable @click="goToPage">
    <q-item-section v-if="props.icon" avatar>
      <q-icon :name="props.icon" />
    </q-item-section>

    <q-item-section>
      <q-item-label>
        {{ props.label }}
      </q-item-label>

      <q-item-label caption>
        {{ props.caption }}
      </q-item-label>
    </q-item-section>
  </q-item>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const props = defineProps({
  label: {
    type: String,
    required: true
  },

  caption: {
    type: String,
    default: ''
  },

  goTo: {
    type: String,
    default: '/'
  },

  icon: {
    type: String,
    default: ''
  }
})

function goToPage() {
  router.push(props.goTo)
}
</script>
