<script setup>
import { computed, onMounted, ref } from 'vue'
import ContactForm from './components/ContactForm.vue'
import ContactTable from './components/ContactTable.vue'
import StatCard from './components/StatCard.vue'
import { contactService } from './services'

const contacts = ref([])
const loading = ref(false)
const saving = ref(false)
const error = ref('')
const success = ref('')
const selectedContact = ref(null)
const search = ref('')

const filteredContacts = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  if (!keyword) return contacts.value
  return contacts.value.filter((contact) =>
    [contact.name, contact.email, contact.phone].some((value) =>
      value.toLowerCase().includes(keyword)
    )
  )
})

function showSuccess(message) {
  success.value = message
  setTimeout(() => (success.value = ''), 2500)
}

async function loadContacts() {
  loading.value = true
  error.value = ''
  try {
    contacts.value = await contactService.getAll()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function saveContact(formData) {
  saving.value = true
  error.value = ''
  try {
    if (selectedContact.value) {
      const updated = await contactService.update(selectedContact.value.id, {
        id: selectedContact.value.id,
        ...formData,
      })
      contacts.value = contacts.value.map((contact) =>
        contact.id === updated.id ? updated : contact
      )
      selectedContact.value = null
      showSuccess('Contact modifié avec succès.')
    } else {
      const created = await contactService.create(formData)
      contacts.value = [...contacts.value, created]
      showSuccess('Contact ajouté avec succès.')
    }
  } catch (err) {
    error.value = err.message
  } finally {
    saving.value = false
  }
}

function editContact(contact) {
  selectedContact.value = { ...contact }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function cancelEdit() {
  selectedContact.value = null
}

async function deleteContact(contact) {
  const confirmed = confirm(`Voulez-vous vraiment supprimer ${contact.name} ?`)
  if (!confirmed) return

  error.value = ''
  try {
    await contactService.remove(contact.id)
    contacts.value = contacts.value.filter((item) => item.id !== contact.id)
    if (selectedContact.value?.id === contact.id) selectedContact.value = null
    showSuccess('Contact supprimé avec succès.')
  } catch (err) {
    error.value = err.message
  }
}

onMounted(loadContacts)
</script>

<template>
  <main class="page-shell">
    <section class="hero-card">
      <div>
        <p class="eyebrow">Projet Vue.js · CRUD · json-server</p>
        <h1>Gestionnaire de Contacts</h1>
        <p class="subtitle">
          Application SPA moderne pour créer, afficher, modifier et supprimer des contacts.
        </p>
      </div>
      <div class="hero-badge">PFE 2025/2026</div>
    </section>

    <section class="stats-grid">
      <StatCard label="Contacts" :value="contacts.length" />
      <StatCard label="Résultats affichés" :value="filteredContacts.length" />
      <StatCard label="Mode" :value="selectedContact ? 'Modification' : 'Ajout'" />
    </section>

    <div v-if="success" class="alert success">{{ success }}</div>
    <div v-if="error" class="alert error">{{ error }}</div>

    <section class="workspace">
      <ContactForm
        :contact="selectedContact"
        :saving="saving"
        @submit-contact="saveContact"
        @cancel-edit="cancelEdit"
      />

      <div class="list-card">
        <div class="list-header">
          <div>
            <h2>Liste des contacts</h2>
            <p>Recherche rapide par nom, email ou téléphone.</p>
          </div>
          <input v-model="search" class="search-input" placeholder="Rechercher..." />
        </div>

        <ContactTable
          :contacts="filteredContacts"
          :loading="loading"
          @edit-contact="editContact"
          @delete-contact="deleteContact"
        />
      </div>
    </section>
  </main>
</template>
