import mongoose from 'mongoose'

const auditSchema = new mongoose.Schema({
  eventId: {
    type: Number,
    required: true,
    unique: true
  },
  timestamp: {
    type: Number,
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ['numberEntered', 'operatorEntered', 'equalsPressed', 'clearPressed']
  },
  value: {
    type: String,
    required: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt
})

// Ensure events are stored in sequence
auditSchema.index({ eventId: 1 })

export const AuditEvent = mongoose.model('AuditEvent', auditSchema)
