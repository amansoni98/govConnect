# 🏛️ GovConnect – Digital Government Complaint Management System

A full-stack web application where citizens can submit complaints to Indian government departments with **AI-powered auto-assignment**, image uploads, and real-time tracking.

---

## 🎨 Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, Vite, React Router v6, Tailwind CSS, Recharts |
| Backend    | Python Flask, Flask-SQLAlchemy, Flask-CORS      |
| Database   | SQLite (auto-created on first run)              |
| AI/NLP     | Keyword-based department classifier             |

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+ and pip
- Node.js 18+ and npm

---

### Step 1 — Backend Setup

```bash
cd govconnect/backend

# Create virtual environment
python -m venv venv

# Activate (Linux/Mac)
source venv/bin/activate

# Activate (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

✅ Backend runs at **http://localhost:5000**
✅ SQLite DB `govcomplaints.db` auto-created
✅ Admin account seeded automatically
✅ `uploads/` folder auto-created

---

### Step 2 — Frontend Setup

Open a **new terminal**:

```bash
cd govconnect/frontend
npm install
npm run dev
```

✅ Frontend runs at **http://localhost:3000**

---

## 🔐 Admin Credentials

| Field    | Value        |
|----------|--------------|
| Email    | admin@gov.in |
| Password | admin123     |

---

## 🤖 AI Department Auto-Classification

Keywords → Department mapping:

| Keywords                                  | Department              |
|-------------------------------------------|-------------------------|
| road, pothole, street, bridge, drain      | Public Works Department |
| electricity, power, voltage, outage, wire | Electricity Department  |
| water, pipeline, leak, tap, sewage        | Water Department        |
| hospital, health, doctor, disease         | Health Department       |
| school, college, teacher, exam, student   | Education Department    |
| bus, traffic, parking, accident, signal   | Transport Department    |
| police, crime, theft, harassment          | Law & Order             |
| land, property, tax, patta, mutation      | Revenue Department      |
| (no match)                                | General Administration  |

---

## 📋 API Reference

### Auth
| Method | Endpoint           | Description   |
|--------|--------------------|---------------|
| POST   | /api/auth/register | Register user |
| POST   | /api/auth/login    | Login         |

### Complaints
| Method | Endpoint                      | Description                   |
|--------|-------------------------------|-------------------------------|
| POST   | /api/complaints/              | Submit complaint (with image) |
| GET    | /api/complaints/user/:id      | Get user's complaints         |
| GET    | /api/complaints/all           | Get all complaints (admin)    |
| PUT    | /api/complaints/:id           | Update status / department    |
| DELETE | /api/complaints/:id           | Delete complaint + image      |
| GET    | /api/complaints/uploads/:file | Serve uploaded image          |

### Analytics
| Method | Endpoint             | Description            |
|--------|----------------------|------------------------|
| GET    | /api/analytics/stats | Stats, charts, monthly |

---

## ✅ Features

### 👤 Citizen
- Register and login
- Submit complaints with AI auto-department assignment
- Attach image evidence (PNG, JPG, GIF, WEBP — max 16MB)
- Track complaint status: Pending → Ongoing → Completed
- Filter complaints by status

### 👑 Admin
- View all citizen complaints
- Search by title, citizen name, or department
- Filter by status and department
- Edit department and status inline
- Delete complaints (auto-removes image file)

### 📊 Analytics (Admin)
- Total / Pending / Ongoing / Completed stat cards
- Resolution rate progress bar
- Bar chart — complaints by department (Recharts)
- Line chart — monthly trends (last 6 months)
- Department breakdown table with share %

---

## 🎨 UI Design
- Dark glassmorphism theme (navy + saffron/orange accents)
- Indian tricolour accents throughout
- Outfit + Syne Google Fonts
- Sidebar navigation for authenticated users
- Top navbar for public pages
- Smooth hover & fade-in animations
- Responsive grid layouts

## 🎨 IMAGES
![Citizen Registration and Login Interface – Clean centered authentication forms 
with inline validation](images/login.png)

![ Complaint Submission Form – Mandatory fields for title and description, optional 
image upload, character count indicators ](images/complaintSubmission.png)


![Citizen Dashboard – Complaint Tracking View – Filterable card list with 
color-coded status badges (Pending/Amber, Ongoing/Blue, Completed/Green)](images/citizerDashboard.png)


![Admin Management Panel – Paginated table with global search, multi-criterion 
filter, inline status/department editing, and deletion](images/adminManagementPannel.png)



![Analytics Dashboard – Summary statistics cards, Recharts bar chart 
(department-wise), line chart (6-month trend), and summary table](images/analyticalDashboard.png)


