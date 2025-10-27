<template>
  <div v-if="showLogs" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
    <div class="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
      <div class="p-4 border-b flex justify-between items-center bg-gray-50">
        <h2 class="text-xl font-semibold">Calculator Audit Log</h2>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <span class="text-2xl">×</span>
        </button>
      </div>
      
      <div class="p-4 overflow-y-auto flex-grow">
        <div v-if="loading" class="text-center py-4">Loading...</div>
        <div v-else-if="error" class="text-center py-4 text-red-500">
          {{ error }}
        </div>
        <div v-else-if="events.length === 0" class="text-center py-4 text-gray-500">
          No audit events found
        </div>
        <div v-else class="space-y-2">
          <div v-for="event in events" :key="event.id" 
               class="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div class="flex justify-between text-sm text-gray-600">
              <span>{{ new Date(event.timestamp).toLocaleString() }}</span>
              <span class="font-mono">ID: {{ event._id }}</span>
            </div>
            <div class="mt-1 flex justify-between">
              <span class="font-medium">{{ formatAction(event.action) }}</span>
              <span class="font-mono">{{ event.value }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="p-4 border-t bg-gray-50 flex justify-between items-center">
        <span class="text-sm text-gray-500">Total Events: {{ events.length }}</span>
        <button @click="fetchEvents" 
                class="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition-colors">
          Refresh
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { auditService } from '../services/auditService'

const props = defineProps({
  showLogs: {
    type: Boolean,
    required: true
  }
})

defineEmits(['close'])

const events = ref([])
const loading = ref(false)
const error = ref(null)

const formatAction = (action) => {
  const formatted = action
    .replace(/([A-Z])/g, ' $1')
    .toLowerCase()
    .replace(/^\w/, c => c.toUpperCase())
  return formatted
}

const fetchEvents = async () => {
  loading.value = true
  error.value = null
  try {
    events.value = await auditService.getAllEvents()
  } catch (err) {
    error.value = 'Failed to load audit events. Please try again.'
    console.error('Error fetching audit events:', err)
  } finally {
    loading.value = false
  }
}

onMounted(fetchEvents)
</script>

<style scoped>
/* Using standard classes since they are already defined by Tailwind CSS */
</style>
