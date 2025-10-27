<template>
  <div class="flex flex-col items-center gap-4 w-full min-w-md">
    <div class="bg-gray-800 p-4 rounded-lg shadow-lg max-w-xs w-full">
      <div class="bg-gray-700 p-4 rounded-lg mb-4 text-right">
        <div class="text-gray-300 text-lg mb-1 min-h-[1.5rem] break-all max-h-[4.5rem] overflow-y-auto">{{ currentInput || '0' }}</div>
        <div class="text-white text-2xl font-bold min-h-[2rem] break-all">{{ displayResult }}</div>
      </div>
      
      <div class="grid grid-cols-4 gap-2">
        <button @click="clear" 
          class="bg-red-600 hover:bg-red-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          C
        </button>
        <button @click="appendInput('(')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          (
        </button>
        <button @click="appendInput(')')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          )
        </button>
        <button @click="appendInput('÷')" 
          class="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          ÷
        </button>
        
        <button @click="appendInput('7')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          7
        </button>
        <button @click="appendInput('8')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          8
        </button>
        <button @click="appendInput('9')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          9
        </button>
        <button @click="appendInput('×')" 
          class="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          ×
        </button>
        
        <button @click="appendInput('4')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          4
        </button>
        <button @click="appendInput('5')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          5
        </button>
        <button @click="appendInput('6')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          6
        </button>
        <button @click="appendInput('-')" 
          class="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          -
        </button>
        
        <button @click="appendInput('1')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          1
        </button>
        <button @click="appendInput('2')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          2
        </button>
        <button @click="appendInput('3')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          3
        </button>
        <button @click="appendInput('+')" 
          class="bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          +
        </button>
        
        <button @click="appendInput('0')" 
          class="col-span-2 bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          0
        </button>
        <button @click="appendInput('.')"
          class="bg-gray-600 hover:bg-gray-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          .
        </button>
        <button @click="calculate" 
          class="bg-green-600 hover:bg-green-500 text-white p-4 rounded-lg text-xl font-semibold transition-colors duration-200 active:transform active:scale-95">
          =
        </button>
      </div>
    </div>

    <button 
      @click="showAuditLog = true"
      class="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-colors duration-200"
    >
      Show Audit Log
    </button>

    <AuditLog 
      v-if="showAuditLog"
      :showLogs="showAuditLog"
      @close="showAuditLog = false"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { auditService } from '../services/auditService'
import AuditLog from './AuditLog.vue'

const currentInput = ref('')
const result = ref('')
const hasError = ref(false)
const showAuditLog = ref(false)

// Computed property to format the display
const displayResult = computed(() => {
  if (hasError.value) return 'Error'
  return result.value || '0'
})

// Handler for number and operator buttons
const appendInput = async (value) => {
  // Reset error state when new input starts
  if (hasError.value) {
    hasError.value = false
    currentInput.value = ''
  }
  
  // Handle special cases for operators
  const lastChar = currentInput.value.slice(-1)
  const isOperator = ['+', '-', '×', '÷'].includes(value)
  const lastCharIsOperator = ['+', '-', '×', '÷'].includes(lastChar)

  // Don't allow two operators in a row
  if (isOperator && lastCharIsOperator) {
    currentInput.value = currentInput.value.slice(0, -1) + value
    // Log operator replacement
    await auditService.logEvent('operatorEntered', value)
    return
  }

  // Don't allow operator as first character except minus
  if (isOperator && currentInput.value === '' && value !== '-') {
    return
  }

  currentInput.value += value

  // Log the action
  try {
    await auditService.logEvent(
      isOperator ? 'operatorEntered' : 'numberEntered',
      value
    )
  } catch (error) {
    console.error('Failed to log input event:', error)
  }
}

// Clear all state
const clear = async () => {
  const previousInput = currentInput.value || '0'
  currentInput.value = ''
  result.value = ''
  hasError.value = false
  
  try {
    await auditService.logEvent('clearPressed', `cleared: ${previousInput}`)
  } catch (error) {
    console.error('Failed to log clear event:', error)
  }
}

// Calculate the result
const calculate = async () => {
  try {
    if (!currentInput.value) return

    // Replace × and ÷ with * and / for evaluation
    let expression = currentInput.value
      .replace(/×/g, '*')
      .replace(/÷/g, '/')

    // Validate the expression
    if (!/^[-0-9+*/().\s]+$/.test(expression)) {
      throw new Error('Invalid expression')
    }

    // Evaluate and format the result
    const evaluated = new Function('return ' + expression)()
    
    // Check if the result is valid
    if (typeof evaluated !== 'number' || !isFinite(evaluated)) {
      throw new Error('Invalid result')
    }

    result.value = Number(evaluated.toFixed(8)).toString()
    currentInput.value = result.value
    hasError.value = false

    // Log the calculation
    try {
      await auditService.logEvent(
        'equalsPressed',
        `${currentInput.value}=${result.value}`
      )
    } catch (error) {
      console.error('Failed to log calculation event:', error)
    }
  } catch (error) {
    hasError.value = true
    result.value = ''
    // Log the error
    try {
      await auditService.logEvent('equalsPressed', 'error')
    } catch (logError) {
      console.error('Failed to log error event:', logError)
    }
  }
}
</script>

<style scoped>
/* All styling is handled by Tailwind classes in the template */
</style>
