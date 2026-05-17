<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  contact: { type: Object, default: null },
  saving: { type: Boolean, default: false },
})

const emit = defineEmits(['submit-contact', 'cancel-edit'])

const form = reactive({ name: '', email: '', phone: '' })
const errors = reactive({ name: '', email: '', phone: '' })

watch(
  () => props.contact,
  (contact) => {
    form.name = contact?.name || ''
    form.email = contact?.email || ''
    form.phone = contact?.phone || ''
    clearErrors()
  },
  { immediate: true }
)

function clearErrors() {
  errors.name = ''
  errors.email = ''
  errors.phone = ''
}

function validate() {
  clearErrors()
  let valid = true
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!form.name.trim()) {
    errors.name = 'Le nom est obligatoire.'
    valid = false
  }
  if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Email invalide.'
    valid = false
  }
  if (!form.phone.trim()) {
    errors.phone = 'Le téléphone est obligatoire.'
    valid = false
  }
  return valid
}

function resetForm() {
  form.name = ''
  form.email = ''
  form.phone = ''
}

function submitForm() {
  if (!validate()) return
  emit('submit-contact', {
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
  })
  if (!props.contact) resetForm()
}
</script>

<template>
  <form class="form-card" @submit.prevent="submitForm">
    <p class="eyebrow">{{ contact ? 'Mise à jour' : 'Nouveau contact' }}</p>
    <h2>{{ contact ? 'Modifier le contact' : 'Ajouter un contact' }}</h2>

    <label>
      Nom complet
      <input v-model="form.name" type="text" placeholder="Ex: Ahmed Kamali" />
      <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
    </label>

    <label>
      Email
      <input v-model="form.email" type="email" placeholder="exemple@email.com" />
      <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
    </label>

    <label>
      Téléphone
      <input v-model="form.phone" type="tel" placeholder="+212600000000" />
      <span v-if="errors.phone" class="field-error">{{ errors.phone }}</span>
    </label>

    <button class="primary-btn" :disabled="saving">
      {{ saving ? 'Enregistrement...' : contact ? 'Modifier' : 'Ajouter' }}
    </button>

    <button v-if="contact" type="button" class="ghost-btn" @click="$emit('cancel-edit')">
      Annuler la modification
    </button>
  </form>
</template>
