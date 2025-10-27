import express from 'express'
import { AuditEvent } from '../models/AuditEvent.js'

const router = express.Router()

// POST /api/audit - Create new audit event
router.post('/', async (req, res) => {
  try {
    const { id, timestamp, action, value } = req.body

    const auditEvent = new AuditEvent({
      eventId: id,
      timestamp,
      action,
      value
    })

    await auditEvent.save()
    res.status(201).json(auditEvent)
  } catch (error) {
    console.error('Error creating audit event:', error)
    res.status(500).json({ message: 'Failed to create audit event', error: error.message })
  }
})

// GET /api/audit - Get all audit events
router.get('/', async (req, res) => {
  try {
    const events = await AuditEvent.find()
      .sort({ eventId: 1 }) // Sort by eventId ascending
      .exec()
    res.json(events)
  } catch (error) {
    console.error('Error fetching audit events:', error)
    res.status(500).json({ message: 'Failed to fetch audit events', error: error.message })
  }
})

// GET /api/audit/latest - Get latest N audit events
router.get('/latest/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count) || 10
    const events = await AuditEvent.find()
      .sort({ eventId: -1 })
      .limit(count)
      .exec()
    res.json(events.reverse()) // Return in chronological order
  } catch (error) {
    console.error('Error fetching latest audit events:', error)
    res.status(500).json({ message: 'Failed to fetch latest audit events', error: error.message })
  }
})

export const auditRoutes = router
