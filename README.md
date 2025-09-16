```markdown
# 🚀 Kubernetes Microservices Platform with Helm Charts

A cloud-native microservices application orchestrated with **Kubernetes** and **Helm**, featuring scalable architecture, service discovery, and automated deployments.  

---

## 📌 Features
- **3 Microservices**:  
  - Frontend (UI)  
  - Product API  
  - User Management API  
- **Service Discovery & Communication** via Kubernetes Services  
- **Ingress Controller** for external traffic routing  
- **Health Monitoring** with Liveness & Readiness Probes  
- **Horizontal Scaling** using Kubernetes HPA  

---

## 🛠️ Tech Stack
- **Orchestration**: Kubernetes, Helm, Minikube  
- **Containerization**: Docker  
- **Backend**: Node.js, Express, REST APIs  
- **Frontend**: JavaScript (Node.js app)  
- **Networking**: Nginx Ingress  
- **OS**: CentOS 9  

---

## 📂 Project Structure
```

k8s-microservices-project/
├── frontend/             # Helm charts for deployments
├── helm-chart/           # Source code for each microservice
│   ├── frontend/
│   ├── product-api/
│   └── user-service/
├── product-service/
└── README.md

````

---

## 🚦 Getting Started
1. **Clone the repo**  
   ```bash
   git clone https://github.com/AyaanShaheer/k8s-microservices-platform.git
   cd k8s-microservices-project
````

2. **Start Minikube**

   ```bash
   minikube start
   ```

3. **Deploy with Helm**

   ```bash
   helm install microservices ./charts
   ```

4. **Access via Ingress**

   ```bash
   minikube service frontend --url
   ```

---

## 📊 Architecture Diagram


---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss your ideas.

---

## 📜 License

MIT License © 2025 \[AyaanShaheer]

```

