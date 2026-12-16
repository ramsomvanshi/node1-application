
🚀 Node1 – End-to-End DevOps CI/CD & GitOps Project

An automated DevOps project demonstrating containerization, CI/CD automation, Docker Hub image publishing, Helm-based Kubernetes deployment configuration, and GitOps architecture using Argo CD and kOps.

📌 Project Overview

Node1 is a Node.js application integrated with a modern DevOps workflow. GitHub Actions automates the Docker image build and publishing process. Helm manages Kubernetes deployment configurations, while Argo CD is used for GitOps-based continuous delivery to a kOps-managed Kubernetes cluster.

🏗️ Project Architecture

Developer
   |
   v
GitHub – Node1 Application
   |
   v
GitHub Actions CI/CD
   |
   v
Docker Image Build
   |
   v
Docker Hub
ramsomvanshi/node1
   |
   v
GitHub – Helm Config Repository
   |
   v
Helm Chart / values.yaml
   |
   v
Argo CD
   |
   v
kOps Kubernetes Cluster
   |
   v
Node1 Application Deployment

🛠️ Technologies Used

Technology| Purpose
AWS EC2| Cloud infrastructure
kOps| Kubernetes cluster management
Kubernetes| Container orchestration
Docker| Application containerization
Docker Hub| Container image registry
GitHub| Source code management
GitHub Actions| CI/CD automation
Helm| Kubernetes package management
Argo CD| GitOps continuous delivery
Node.js| Application runtime
Express.js| Backend framework
Linux| Server environment

⚙️ Implementation

1. Application Development

- Developed a Node.js application using Express.js.
- Configured application on port 3000.
- Implemented "/health" endpoint.
- Created a deployment dashboard.

2. Docker Containerization

- Created a production Dockerfile.
- Used Node.js Alpine base image.
- Configured production dependencies.
- Exposed application port 3000.

3. GitHub Actions CI/CD

- Automated workflow using GitHub Actions.
- Configured Docker Buildx.
- Built Docker images automatically.
- Generated image tags using Git commit SHA.
- Published images to Docker Hub.

4. Docker Hub

- Configured Docker Hub authentication through GitHub Secrets.
- Published application images.
- Used version-based image tagging.

5. Helm

- Created a separate Helm configuration repository.
- Organized Kubernetes deployment templates.
- Configured image repository and tags in "values.yaml".
- Added Deployment and Service templates.
- Validated chart using Helm lint and template commands.

6. Argo CD GitOps

- Installed Argo CD in the Kubernetes environment.
- Prepared GitOps architecture using the Helm configuration repository.
- Planned automated synchronization of Kubernetes resources from Git.

7. kOps & Kubernetes

- Set up the kOps-based Kubernetes environment.
- Prepared cluster management using Kubernetes tools.
- Designed deployment using Kubernetes Deployments, Pods and Services.

📂 GitHub Repositories

Application Repository:
https://github.com/ramsomvanshi/node1-application

Helm Configuration Repository:
https://github.com/ramsomvanshi/node-one-helm-conf

Docker Hub:
https://hub.docker.com/r/ramsomvanshi/node1

🔐 Security Practices

- Stored credentials in GitHub Actions Secrets.
- Avoided hardcoding secrets in application code.
- Used Docker Hub access tokens for registry authentication.
- Used Git-based version tracking for deployment configuration.

🎯 Project Objectives

- Automate application build and image publishing.
- Implement CI/CD using GitHub Actions.
- Manage Kubernetes manifests using Helm.
- Understand GitOps architecture using Argo CD.
- Deploy containerized applications on Kubernetes managed through kOps.

👨‍💻 Author

Ramdev Somvanshi
Aspiring DevOps Engineer

Skills: AWS | Linux | Git | GitHub Actions | Docker | Kubernetes | Helm | Argo CD | kOps | CI/CD

---

This project is developed for practical learning and hands-on DevOps implementation.
