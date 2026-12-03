# 🐾 Pet Care Management - Backend (JSON Server)

This folder contains the mock REST API backend powered by [JSON Server](https://github.com/typicode/json-server).

---

## 🚀 Quick Start

### 1. Install Dependencies
Open a terminal in the `backend` folder and run:
```bash
npm install
```

### 2. Start the Mock API Server
```bash
npm start
```
By default, the backend will run at:
👉 **`http://localhost:5000`**

---

## 📡 REST API Endpoints

| Resource | Method | Endpoint | Description |
|---|---|---|---|
| **Pets** | `GET` | `/pets` | Fetch all pets |
| | `GET` | `/pets/:id` | Fetch a single pet by ID |
| | `POST` | `/pets` | Create a new pet |
| | `PUT` / `PATCH` | `/pets/:id` | Update pet information |
| | `DELETE` | `/pets/:id` | Delete a pet |
| **Appointments** | `GET` | `/appointments` | Fetch all appointments |
| | `GET` | `/appointments/:id` | Fetch single appointment |
| | `POST` | `/appointments` | Schedule a new appointment |
| | `PUT` / `PATCH` | `/appointments/:id` | Update appointment |
| | `DELETE` | `/appointments/:id` | Delete appointment |
| **Care Records** | `GET` | `/careRecords` | Fetch medical & care records |
| | `GET` | `/careRecords/:id` | Fetch single care record |
| | `POST` | `/careRecords` | Add a new care record |
| | `PUT` / `PATCH` | `/careRecords/:id` | Update care record |
| | `DELETE` | `/careRecords/:id` | Delete care record |
| **Reminders** | `GET` | `/reminders` | Fetch all reminders |
| | `GET` | `/reminders/:id` | Fetch single reminder |
| | `POST` | `/reminders` | Add a new reminder |
| | `PATCH` | `/reminders/:id` | Update completion / details |
| | `DELETE` | `/reminders/:id` | Delete reminder |

---

## ⚙️ Changing the Port
If port `5000` is in use, you can run JSON Server on a different port:
```bash
npx json-server db.json --port 3001
```
*(Remember to update the `API_BASE_URL` in `frontend/src/services/api.js` if you change this port).*
