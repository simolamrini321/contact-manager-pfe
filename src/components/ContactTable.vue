<script setup>
defineProps({
  contacts: { type: Array, required: true },
  loading: { type: Boolean, default: false },
})

defineEmits(['edit-contact', 'delete-contact'])
</script>

<template>
  <div class="table-wrapper">
    <div v-if="loading" class="state-box">Chargement des contacts...</div>
    <div v-else-if="contacts.length === 0" class="state-box">Aucun contact trouvé.</div>

    <table v-else>
      <thead>
        <tr>
          <th>Nom</th>
          <th>Email</th>
          <th>Téléphone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="contact in contacts" :key="contact.id">
          <td class="name-cell">{{ contact.name }}</td>
          <td>{{ contact.email }}</td>
          <td>{{ contact.phone }}</td>
          <td class="actions">
            <button class="edit-btn" @click="$emit('edit-contact', contact)">Modifier</button>
            <button class="delete-btn" @click="$emit('delete-contact', contact)">Supprimer</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
