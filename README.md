# Prometheus + Grafana Monitoring with Docker

## 📌 Project Overview
This project demonstrates monitoring of a Node.js application using Prometheus and Grafana with Docker Compose.

## 🚀 Tech Stack
- Node.js
- Prometheus
- Grafana
- Docker Compose

## ⚙️ Setup Instructions

```bash
docker-compose up --build

```

# 🌐 Services

App → http://localhost:3000
Prometheus → http://localhost:9090
Grafana → http://localhost:3001

# 📊 Metrics Used
node_requests_total
rate(node_requests_total[1m])
increase(node_requests_total[5m])

# 📸 Output

Grafana dashboard showing request count and rate.