# Calculator with Audit Logging

A full-stack calculator application that demonstrates real-time audit logging of user interactions. Every button click is tracked and stored in MongoDB, providing a comprehensive audit trail of calculations.

## Features

- **Modern Calculator Interface**
  - Basic arithmetic operations (add, subtract, multiply, divide)
  - Clean, responsive design using Tailwind CSS
  - Support for decimal numbers and parentheses
  - Clear function to reset calculations

- **Real-Time Audit Logging**
  - Tracks every number and operator input
  - Records timestamp for each action
  - Stores calculation results
  - Maintains chronological history

- **API Integration**
  - RESTful endpoints for audit data
  - Real-time log retrieval
  - Configurable result limits
  - Error handling and retry mechanism

## Tech Stack

### Frontend
- Vue.js 3
- Vite
- Tailwind CSS
- Axios for API calls

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled

## Project Structure

```
calculator-audit-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Calculator.vue
│   │   │   └── AuditLog.vue
│   │   ├── services/
│   │   │   └── auditService.js
│   │   └── App.vue
│   └── package.json
│
└── backend/
    ├── src/
    │   ├── models/
    │   │   └── AuditEvent.js
    │   ├── routes/
    │   │   └── audit.js
    │   └── index.js
    └── package.json
```

## Local Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v6.0 or higher)
- Git

### MongoDB Setup

1. Install MongoDB Community Edition:
   - **macOS** (using Homebrew):
     ```bash
     brew tap mongodb/brew
     brew install mongodb-community
     ```
   - **Windows**: Download and install from [MongoDB Download Center](https://www.mongodb.com/try/download/community)

2. Start MongoDB service:
   - **macOS**:
     ```bash
     brew services start mongodb-community
     ```
   - **Windows**: MongoDB runs as a service automatically

3. Verify MongoDB is running:
   ```bash
   mongosh
   ```
   You should see the MongoDB shell connect successfully.

### Backend Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/PixelSanctuary/calculator-audit-app.git
   cd calculator-audit-app/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a .env file in the backend directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/calculator-audit
   CORS_ORIGIN=http://localhost:5173
   ```
   
   Note: For local development, we're using the default MongoDB connection URL. The database 'calculator-audit' will be created automatically when the application first runs.

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd calculator-audit-app/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## API Documentation

### POST /api/audit
Creates a new audit event.

Request:
```json
{
  "id": 1698422568123,
  "timestamp": 1698422568123,
  "action": "numberEntered",
  "value": "5"
}
```

Response:
```json
{
  "eventId": 1698422568123,
  "timestamp": 1698422568123,
  "action": "numberEntered",
  "value": "5",
  "createdAt": "2025-10-27T10:36:08.123Z",
  "updatedAt": "2025-10-27T10:36:08.123Z",
  "_id": "5f9b2c1b9d3e6a1b2c3d4e5f"
}
```

### GET /api/audit
Retrieves all audit events.

Response:
```json
[
  {
    "eventId": 1698422568123,
    "timestamp": 1698422568123,
    "action": "numberEntered",
    "value": "5",
    "createdAt": "2025-10-27T10:36:08.123Z",
    "updatedAt": "2025-10-27T10:36:08.123Z",
    "_id": "5f9b2c1b9d3e6a1b2c3d4e5f"
  }
]
```

### GET /api/audit/latest/:count
Retrieves the latest N audit events.

Example: GET /api/audit/latest/5

Response:
```json
[
  {
    "eventId": 1698422568123,
    "timestamp": 1698422568123,
    "action": "numberEntered",
    "value": "5",
    "createdAt": "2025-10-27T10:36:08.123Z",
    "updatedAt": "2025-10-27T10:36:08.123Z",
    "_id": "5f9b2c1b9d3e6a1b2c3d4e5f"
  }
]
```

## Usage Guide

1. Open your browser to `http://localhost:5173`
2. Use the calculator by clicking the number and operator buttons
3. Click the "Show Audit Log" button to view the history of operations
4. The audit log displays all actions in chronological order
5. Each log entry shows the timestamp, action type, and value

## Notes for Reviewers

- The application is configured to run locally for assessment purposes
- MongoDB connection should be configured via the .env file in the backend directory
- Both frontend and backend servers must be running to test the full functionality
- The audit log demonstrates real-time updates and persistent storage
- Error handling is implemented for both calculation and database operations

## Future Improvements

1. **Cloud Deployment**
   - Deploy frontend to Vercel/Netlify
   - Host backend on Heroku/AWS
   - Migrate to MongoDB Atlas for production

2. **Enhanced Features**
   - Advanced calculator functions (scientific operations)
   - User authentication and personal calculation history
   - Export audit logs to CSV/PDF
   - Real-time analytics dashboard

3. **Technical Enhancements**
   - Add unit and integration tests
   - Implement WebSocket for real-time updates
   - Add rate limiting and request validation
   - Implement proper error handling middleware

## Author

Developed by Pranesh Srinivasan

---

For questions or feedback, please open an issue in the repository.
