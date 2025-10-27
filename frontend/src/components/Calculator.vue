<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-100">
    <div class="w-80 bg-white rounded-2xl shadow-2xl p-6 space-y-4">
      <!-- Display Area -->
      <div class="space-y-2">
        <div class="text-right text-gray-500 text-sm h-6 px-2 font-mono">{{ currentInput || '0' }}</div>
        <div class="text-right text-3xl font-semibold px-2 h-10 font-mono" :class="{ 'text-red-500': hasError }">
          {{ displayResult }}
        </div>
      </div>

      <!-- Calculator Grid -->
      <div class="grid grid-cols-4 gap-3">
        <!-- First Row -->
        <button class="btn bg-red-500 hover:bg-red-600 text-white" @click="clear">C</button>
        <button class="btn bg-gray-200 hover:bg-gray-300" @click="appendInput('(')">(</button>
        <button class="btn bg-gray-200 hover:bg-gray-300" @click="appendInput(')')">)</button>
        <button class="btn bg-indigo-500 hover:bg-indigo-600 text-white" @click="appendInput('÷')">÷</button>

        <!-- Second Row -->
        <button class="btn" @click="appendInput('7')">7</button>
        <button class="btn" @click="appendInput('8')">8</button>
        <button class="btn" @click="appendInput('9')">9</button>
        <button class="btn bg-indigo-500 hover:bg-indigo-600 text-white" @click="appendInput('×')">×</button>

        <!-- Third Row -->
        <button class="btn" @click="appendInput('4')">4</button>
        <button class="btn" @click="appendInput('5')">5</button>
        <button class="btn" @click="appendInput('6')">6</button>
        <button class="btn bg-indigo-500 hover:bg-indigo-600 text-white" @click="appendInput('-')">-</button>

        <!-- Fourth Row -->
        <button class="btn" @click="appendInput('1')">1</button>
        <button class="btn" @click="appendInput('2')">2</button>
        <button class="btn" @click="appendInput('3')">3</button>
        <button class="btn bg-indigo-500 hover:bg-indigo-600 text-white" @click="appendInput('+')">+</button>

        <!-- Fifth Row -->
        <button class="btn col-span-2" @click="appendInput('0')">0</button>
        <button class="btn" @click="appendInput('.')">.</button>
        <button class="btn bg-indigo-500 hover:bg-indigo-600 text-white" @click="calculate">=</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { auditApi } from '../utils/api'

const currentInput = ref('')
const result = ref('')
const hasError = ref(false)
const eventId = ref(1)

// Computed property to format the display
const displayResult = computed(() => {
  if (hasError.value) return 'Error'
  return result.value || '0'
})

// Audit logging function
const sendAuditEvent = async (action, value) => {
  const auditEvent = {
    id: eventId.value++,
    timestamp: Date.now(),
    action,
    value: value.toString()
  }
  
  try {
    await auditApi.sendAuditEvent(auditEvent)
  } catch (error) {
    // Error is already logged in the API utility
  }
}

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
    await sendAuditEvent('operatorEntered', value)
    return
  }

  // Don't allow operator as first character except minus
  if (isOperator && currentInput.value === '' && value !== '-') {
    return
  }

  currentInput.value += value

  // Log the action
  await sendAuditEvent(
    isOperator ? 'operatorEntered' : 'numberEntered',
    value
  )
}

// Clear all state
const clear = async () => {
  currentInput.value = ''
  result.value = ''
  hasError.value = false
  await sendAuditEvent('clearPressed', '')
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
    await sendAuditEvent('equalsPressed', `${currentInput.value}=${result.value}`)
  } catch (error) {
    hasError.value = true
    result.value = ''
    // Log the error
    await sendAuditEvent('equalsPressed', 'error')
  }
}
</script>

<style scoped>
.btn {
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  font-size: 1.125rem;
  font-weight: 500;
  background-color: rgb(243 244 246);
  transition: background-color 200ms ease-in-out, transform 200ms ease-in-out;
}

.btn:hover {
  background-color: rgb(229 231 235);
}

.btn:active {
  transform: scale(0.95);
}
</style>
