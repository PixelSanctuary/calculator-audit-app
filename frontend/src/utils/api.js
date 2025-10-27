import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

export const auditApi = {
  /**
   * Send an audit event to the backend
   * @param {Object} eventData - The audit event data
   * @returns {Promise} - The axios response promise
   */
  async sendAuditEvent(eventData) {
    try {
      const response = await axios.post(`${API_BASE_URL}/audit`, eventData)
      console.log('Audit event sent:', eventData)
      return response.data
    } catch (error) {
      console.error('Failed to send audit event:', error)
      // Store failed events in localStorage for retry
      const failedEvents = JSON.parse(localStorage.getItem('failedAuditEvents') || '[]')
      failedEvents.push(eventData)
      localStorage.setItem('failedAuditEvents', JSON.stringify(failedEvents))
      throw error
    }
  }
}
