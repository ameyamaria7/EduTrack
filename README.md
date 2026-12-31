# EduTrack – Student Management System

EduTrack is a full-stack Student Management System designed to manage student records efficiently. It provides a web-based interface and REST API, with Docker containerization and automated AWS deployment through GitHub Actions.

## 🚀 Live Deployment

- **Live Application:** http://3.26.155.113
- **Backend API Health:** http://3.26.155.113/api/health
- **GitHub Repository:** https://github.com/ameyamaria7/EduTrack

## 🛠️ Technology Stack

- **Frontend:** React.js, Vite, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Containerization:** Docker, Docker Compose
- **Cloud Platform:** AWS EC2
- **CI/CD:** GitHub Actions
- **Deployment:** AWS Systems Manager (SSM) and GitHub OIDC

## ✨ Features

- Student management system
- Add, view, update and delete student records
- REST API integration
- MongoDB database connectivity
- Docker-based application deployment
- Automated deployment using GitHub Actions

## 📁 Project Structure

```text
EduTrack/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── client/
│   ├── Dockerfile
│   └── src/
├── server/
│   ├── Dockerfile
│   └── server.js
├── docker-compose.yml
└── README.md
```

## 🐳 Run the Project Using Docker

### Prerequisites
- Node.js
- Docker Desktop
- Git

### Steps

1. Clone the repository:

```bash
git clone https://github.com/ameyamaria7/EduTrack.git
```

2. Navigate to the project directory:

```bash
cd EduTrack
```

3. Start the application:

```bash
docker compose up -d --build
```

4. Check running containers:

```bash
docker compose ps
```

## ☁️ AWS Deployment

EduTrack is deployed on an AWS EC2 Ubuntu instance.

The deployment process is automated using GitHub Actions:

1. Developer pushes code to the `main` branch.
2. GitHub Actions workflow is triggered.
3. GitHub authenticates with AWS using OpenID Connect (OIDC).
4. AWS Systems Manager sends deployment commands to EC2.
5. Docker Compose rebuilds and restarts the application.
6. The updated application becomes available through the public EC2 address.

## 🔄 CI/CD Pipeline

The GitHub Actions workflow is located at:

`.github/workflows/deploy.yml`

It automates deployment whenever changes are pushed to the `main` branch.

## 🩺 API Health Check

Endpoint:

`/api/health`

Successful response:

```json
{
  "success": true,
  "message": "EduTrack backend is running!"
}
```

## 👩‍💻 Developer

**Ameya Maria Saji**

GitHub: https://github.com/ameyamaria7

---

*EduTrack – Simplifying Student Management through Cloud and DevOps.*
