import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

export const auditService = {
  /**
   * Log a calculator event to the backend
   * @param {string} action - The type of action performed
   * @param {string} value - The value associated with the action
   * @returns {Promise} The axios response
   */
  async logEvent(action, value) {
    try {
      const event = {
        id: Date.now(),
        timestamp: Date.now(),
        action,
        value: value.toString()
      }
      
      const response = await axios.post(`${API_URL}/audit`, event)
      console.log('Audit event logged:', event)
      return response.data
    } catch (error) {
      console.error('Failed to log audit event:', error)
      throw error
    }
  },

  /**
   * Get all audit events from the backend
   * @returns {Promise} Array of audit events
   */
  async getAllEvents() {
    try {
      const response = await axios.get(`${API_URL}/audit`)
      return response.data
    } catch (error) {
      console.error('Failed to fetch audit events:', error)
      throw error
    }
  },

  /**
   * Get the latest N audit events
   * @param {number} count - Number of events to retrieve
   * @returns {Promise} Array of latest audit events
   */
  async getLatestEvents(count = 10) {
    try {
      const response = await axios.get(`${API_URL}/audit/latest/${count}`)
      return response.data
    } catch (error) {
      console.error('Failed to fetch latest audit events:', error)
      throw error
    }
  }
}
