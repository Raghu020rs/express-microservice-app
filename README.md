# express-microservice-app

# 📦 Express Microservice Application (Application Repo)

[![CI Pipeline](https://img.shields.io/github/actions/workflow/status/YOUR_GITHUB_USERNAME/express-microservice-app/ci.yml?branch=main&style=for-the-badge&logo=githubactions)](https://github.com/YOUR_GITHUB_USERNAME/express-microservice-app/actions)
[![Docker](https://img.shields.io/badge/Docker-Multi--Stage-2496ED?style=for-the-badge&logo=docker)](https://www.docker.com/)
[![Node.js](https://img.shields.io/badge/Node.js-v20-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)

This repository contains the core application source code, automated test suite, multi-stage Dockerfile, and GitHub Actions CI workflow for the **Cloud-Native GitOps Continuous Delivery Pipeline**.

---

## 🛠️ Tech Stack & Key Features

* **Framework:** Node.js & Express.js
* **Testing Suite:** Jest & Supertest
* **Containerization:** Multi-stage Docker build running under a non-root (`node`) user for security.
* **CI Integration:** Automated testing, Docker image building, and automated cross-repository manifest updates triggered on push to `main`.

---

## 🧪 Application Endpoints

| Route | Method | Purpose |
| :--- | :--- | :--- |
| `/` | `GET` | Returns main application health payload and operational state. |
| `/healthz` | `GET` | Kubernetes Liveness & Readiness probe endpoint. |

---

## 🔄 CI/CD Workflow (`.github/workflows/ci.yml`)

When changes are pushed to `main`:
1. **Test Phase:** Installs dependencies and runs Jest unit tests.
2. **Build Phase:** Constructs an optimized multi-stage Docker image tagged with both `latest` and the unique Git Commit SHA (`${{ github.sha }}`).
3. **Publish Phase:** Pushes the container image to Docker Hub.
4. **GitOps Trigger Phase:** Automatically clones the dedicated GitOps repository ([`express-microservice-gitops`](https://github.com/YOUR_GITHUB_USERNAME/express-microservice-gitops)) and updates `k8s/deployment.yaml` with the new commit SHA tag.

---

## 🚀 Local Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Run automated test suite
npm test

# 3. Build and test Docker image locally
docker build -t express-app:local .
docker run -p 3000:3000 express-app:local