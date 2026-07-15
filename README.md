# 🔐 LexAI – AI-Powered Legal Document Intelligence Platform

> **Production-grade DevOps Capstone Project** | DevSecOps Showcase | Portfolio | Interview Demonstration

## 🔐 DevSecOps Pipeline Status

[![DevSecOps Pipeline](https://github.com/Mohitind241/lexai-devsecops/actions/workflows/devsecops.yml/badge.svg?branch=devsecops)](https://github.com/Mohitind241/lexai-devsecops/actions/workflows/devsecops.yml)
[![Security Rating](https://sonarcloud.io/api/project_badges/measure?project=Mohitind241_lexai-devsecops&metric=security_rating)](https://sonarcloud.io/summary/new_code?id=Mohitind241_lexai-devsecops)
[![Vulnerabilities](https://sonarcloud.io/api/project_badges/measure?project=Mohitind241_lexai-devsecops&metric=vulnerabilities)](https://sonarcloud.io/summary/new_code?id=Mohitind241_lexai-devsecops)
[![Bugs](https://sonarcloud.io/api/project_badges/measure?project=Mohitind241_lexai-devsecops&metric=bugs)](https://sonarcloud.io/summary/new_code?id=Mohitind241_lexai-devsecops)
[![Code Smells](https://sonarcloud.io/api/project_badges/measure?project=Mohitind241_lexai-devsecops&metric=code_smells)](https://sonarcloud.io/summary/new_code?id=Mohitind241_lexai-devsecops)
[![Docker Image](https://img.shields.io/docker/v/mohitdocker241/lexai-backend?label=DockerHub&logo=docker)](https://hub.docker.com/r/mohitdocker241/lexai-backend)
[![Node.js](https://img.shields.io/badge/Node.js-20-green?logo=node.js)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

---

## 🛡️ DevSecOps Security Pipeline

This project implements a **6-stage DevSecOps "Shift-Left" pipeline** — security is enforced at every step before deployment.

```
git push → [Secret Scan] → [SAST] → [Dependency Audit] → [Container Scan] → [Sign+SBOM] → [DockerHub] → [DAST]
               │               │              │                    │                │                          │
           Gitleaks       SonarCloud      npm audit             Trivy           Cosign+Syft              OWASP ZAP
           (secrets)      (code bugs)   (CVE packages)      (image CVEs)    (supply chain)           (runtime vulns)
```

| Stage | Tool | What It Catches | Blocks Deploy? |
|---|---|---|---|
| 1️⃣ Secret Scanning | Gitleaks | Leaked API keys, tokens in git | ✅ YES |
| 2️⃣ SAST | SonarCloud | SQL injection, XSS, code bugs | ✅ YES |
| 3️⃣ Dependency Audit | npm audit | Vulnerable npm packages | ✅ YES (CRITICAL) |
| 4️⃣ Container Scan | Trivy | OS/library CVEs in Docker image | ✅ YES (CRITICAL) |
| 5️⃣ Image Signing | Cosign + Syft | Supply chain security + SBOM | Signs image |
| 6️⃣ DAST | OWASP ZAP | Runtime XSS, SQLi, misconfigs | Report only |

### Security Reports
After each pipeline run, download reports from **GitHub Actions → Artifacts**:
- `trivy-scan-report` — Container vulnerability report
- `dependency-audit-report` — npm vulnerability report
- `zap-security-report` — Runtime DAST scan report
- `sbom-lexai-backend.spdx.json` — Software Bill of Materials

---

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    LexAI Platform                       │
├──────────────────────┬──────────────────────────────────┤
│  React + Vite        │    Node.js + Express API         │
│  Tailwind CSS        │                                  │
│  Framer Motion       │  Auth  │  Articles │  Chat       │
│  React Router        │  Admin │  Contact  │  OpenAI     │
├──────────────────────┴──────────────────────────────────┤
│                   PostgreSQL + Sequelize ORM             │
│           users │ articles │ contacts │ chats           │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** v18 or higher → [Download](https://nodejs.org)
- **PostgreSQL** v14 or higher → [Download](https://www.postgresql.org/download/windows/)
- **Git** → [Download](https://git-scm.com)

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd lexai
```

### Step 2: Setup the Backend

```bash
cd backend

# Copy environment file
copy .env.example .env

# Edit .env and set your values:
# DB_PASSWORD=your_postgres_password
# JWT_SECRET=your_secret_key_here
# OPENAI_API_KEY=your_openai_key (optional - works in demo mode without it)

# Install dependencies
npm install
```

### Step 3: Setup PostgreSQL Database

1. Open **pgAdmin** or **psql**
2. Create a database named `lexai_db`:
   ```sql
   CREATE DATABASE lexai_db;
   ```

### Step 4: Start the Backend Server

```bash
# Development mode (with hot reload)
npm run dev

# Seed demo data (first time only)
npm run db:seed
```

Backend will start at: `http://localhost:5000`

Health check: `http://localhost:5000/health`

### Step 5: Setup the Frontend

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will start at: `http://localhost:5173`

---

## 🔑 Demo Login Accounts

After running `npm run db:seed` in the backend:

| Role   | Email                | Password       |
|--------|----------------------|----------------|
| Admin  | admin@lexai.com      | Admin@123456   |
| Lawyer | lawyer@lexai.com     | Lawyer@123456  |
| User   | user@lexai.com       | User@123456    |

> **Tip**: Use the quick-fill buttons on the login page!

---

## 📁 Project Structure

```
lexai/
├── 📁 frontend/                    # React + Vite app
│   ├── src/
│   │   ├── context/               # Auth context (JWT management)
│   │   ├── services/              # Axios API calls
│   │   ├── pages/                 # All page components
│   │   │   ├── Home.jsx           # Landing page with hero, features
│   │   │   ├── About.jsx          # Mission, vision, tech stack, roadmap
│   │   │   ├── Services.jsx       # Service cards with benefits
│   │   │   ├── KnowledgeHub.jsx   # Articles with search & filter
│   │   │   ├── ArticleDetail.jsx  # Individual article with markdown
│   │   │   ├── AIAssistant.jsx    # Chat interface with AI
│   │   │   ├── Contact.jsx        # Contact form
│   │   │   ├── Login.jsx          # JWT login with demo accounts
│   │   │   ├── Register.jsx       # Registration with role selection
│   │   │   └── admin/             # Admin dashboard pages
│   │   └── components/
│   │       └── layout/            # Navbar, Footer
│   ├── Dockerfile                 # Production Nginx build
│   └── nginx.conf                 # Nginx config for SPA routing
│
├── 📁 backend/                    # Node.js + Express API
│   ├── server.js                  # Express entry point
│   └── src/
│       ├── config/database.js     # Sequelize + PostgreSQL config
│       ├── controllers/           # Business logic
│       │   ├── authController.js  # Register, Login, GetMe
│       │   ├── articleController.js # CRUD + search + pagination
│       │   ├── chatController.js  # AI questions + history
│       │   ├── contactController.js # Form submit + status update
│       │   └── adminController.js # Stats, user management
│       ├── middleware/
│       │   ├── auth.js            # JWT protect + RBAC authorize
│       │   └── errorHandler.js    # Global error handler + 404
│       ├── models/
│       │   ├── User.js            # bcrypt hooks, toJSON()
│       │   ├── Article.js         # Categories enum, tags
│       │   ├── Chat.js            # Token tracking
│       │   ├── Contact.js         # Status management
│       │   └── index.js           # Sequelize associations
│       ├── routes/                # Express route definitions
│       ├── services/
│       │   └── openaiService.js   # OpenAI + demo mode fallback
│       ├── utils/logger.js        # Winston logger
│       └── database/seed.js       # Demo data seeder
│   └── Dockerfile                 # Multi-stage production build
│
├── docker-compose.yml             # Phase 2: Full stack Docker
└── README.md
```

---

## 🌐 API Reference

### Authentication

```
POST /api/auth/register     → Register new user
POST /api/auth/login        → Login (returns JWT)
GET  /api/auth/me           → Get current user [Protected]
```

### Articles (Knowledge Hub)

```
GET    /api/articles         → List articles (filter by category, search, paginate)
GET    /api/articles/:id     → Get article by ID
POST   /api/articles         → Create article [Admin/Lawyer]
PUT    /api/articles/:id     → Update article [Admin/Lawyer]
DELETE /api/articles/:id     → Delete article [Admin]
```

### AI Chat

```
POST /api/chat/ask          → Send question to AI [Protected]
GET  /api/chat/history      → Get user's chat history [Protected]
```

### Contact

```
POST  /api/contact           → Submit contact form
GET   /api/contact           → Get all contacts [Admin]
PATCH /api/contact/:id/status → Update contact status [Admin]
```

### Admin

```
GET    /api/admin/stats          → Dashboard statistics [Admin]
GET    /api/admin/users          → List all users [Admin]
DELETE /api/admin/users/:id      → Delete user [Admin]
PATCH  /api/admin/users/:id/role → Update user role [Admin]
GET    /api/admin/chats          → All chat logs [Admin]
```

---

## 🎨 UI Pages

| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Hero, Features, How It Works, Testimonials |
| About | `/about` | Mission, Tech Stack, DevOps Roadmap |
| Services | `/services` | 6 service cards with benefits |
| Knowledge Hub | `/knowledge` | Articles with search, filter, pagination |
| Article | `/knowledge/:id` | Full article with markdown rendering |
| AI Assistant | `/ai-assistant` | Chatbot with history, suggested prompts |
| Contact | `/contact` | Contact form with PostgreSQL storage |
| Login | `/login` | JWT auth, demo account quick-fill |
| Register | `/register` | Registration with role selection |
| Admin Dashboard | `/admin` | Stats, recent users, quick actions |
| Admin Users | `/admin/users` | View, delete, update role |
| Admin Articles | `/admin/articles` | Full CRUD with modal editor |
| Admin Contacts | `/admin/contacts` | Status tracking |
| Admin Chats | `/admin/chats` | AI conversation logs |

---

## 🔒 Role-Based Access Control (RBAC)

| Feature | Public | User | Lawyer | Admin |
|---------|--------|------|--------|-------|
| View Home/About/Services | ✅ | ✅ | ✅ | ✅ |
| Browse Knowledge Hub | ✅ | ✅ | ✅ | ✅ |
| AI Assistant | ❌ | ✅ | ✅ | ✅ |
| Chat History | ❌ | ✅ | ✅ | ✅ |
| Create Articles | ❌ | ❌ | ✅ | ✅ |
| Delete Articles | ❌ | ❌ | ❌ | ✅ |
| Admin Dashboard | ❌ | ❌ | ❌ | ✅ |
| Manage Users | ❌ | ❌ | ❌ | ✅ |

---

## 🤖 AI Chatbot

### With OpenAI API Key

- Set `OPENAI_API_KEY` in `backend/.env`
- Uses GPT-3.5-Turbo
- Structured prompting for legal responses

### Without API Key (Demo Mode)

The chatbot automatically falls back to demo mode with pre-written responses for:
- FIR (First Information Report)
- Bail
- Breach of Contract
- Legal Notice

### Response Format

Every AI response is structured as:
```
📚 Definition    → Clear legal definition
📖 Explanation   → Detailed explanation in simple language
💡 Example       → Real-world practical example
⚠️ Disclaimer    → Legal disclaimer
```

---

## 🐳 Phase 2: Docker

```bash
# Build and start all services
docker-compose up --build

# Or in background
docker-compose up -d

# Stop all services
docker-compose down
```

Services:
- **Frontend**: http://localhost (Port 80)
- **Backend**: http://localhost:5000
- **PostgreSQL**: localhost:5432

---

## 🔬 Phase 3: Jenkins CI/CD Pipeline

```groovy
// Jenkinsfile stages:
// 1. Clone    - git checkout
// 2. Install  - npm install
// 3. Test     - npm test
// 4. Build    - npm run build
// 5. Docker   - docker build
// 6. Push     - docker push to ECR
// 7. Deploy   - kubectl apply
```

---

## ☁️ Phase 4: AWS Deployment

| Service | Usage |
|---------|-------|
| **EC2** | Backend API hosting |
| **RDS** | PostgreSQL managed database |
| **S3** | Frontend static hosting |
| **ECR** | Docker image registry |
| **ALB** | Application Load Balancer |

---

## 🏗️ Phase 5: Terraform IaC

```hcl
# Resources to create:
# VPC + Subnets (public/private)
# Internet Gateway + NAT Gateway
# EC2 + Auto Scaling Group
# RDS PostgreSQL
# ECR Repository
# Security Groups
```

---

## ⚙️ Phase 7: Kubernetes

```yaml
# Deployments:   backend, frontend, postgres
# Services:      ClusterIP for inter-pod, LoadBalancer for external
# Ingress:       NGINX Ingress Controller
# ConfigMaps:    Non-sensitive config
# Secrets:       DB credentials, JWT, OpenAI key
```

---

## 📊 Phase 9: Monitoring

| Tool | Purpose |
|------|---------|
| **Prometheus** | Metrics collection |
| **Grafana** | Dashboard visualization |
| **Winston** | Application logging |
| **Morgan** | HTTP request logging |

Grafana Dashboards:
- CPU and Memory usage per Pod
- API response times (p50, p95, p99)
- Error rates
- Database connection pool usage

---

## 🧪 Running Tests

```bash
# Backend tests
cd backend
npm test

# Test API endpoints
curl http://localhost:5000/health
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@lexai.com","password":"Admin@123456"}'
```

---

## 🤝 Contributing

This is a DevOps training project. To extend it:
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/docker-compose`
3. Commit changes: `git commit -m 'Add Docker support'`
4. Push: `git push origin feature/docker-compose`
5. Open a Pull Request

---

## 📜 License

MIT License — Free to use for learning and portfolio purposes.

---

## 👨‍💻 About This Project

**LexAI** is designed as a production-grade DevOps capstone project demonstrating:
- Clean Architecture patterns
- REST API design best practices
- JWT Authentication with RBAC
- AI integration (OpenAI)
- Containerization-ready code structure
- Cloud-native design principles

Perfect for **DevOps engineers**, **full-stack developers**, and **cloud architects** building their portfolio.
