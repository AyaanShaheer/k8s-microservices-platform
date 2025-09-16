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

<img width="1893" height="954" alt="Screenshot 2025-09-17 002924" src="https://github.com/user-attachments/assets/c5a5d199-b033-4dc9-b55a-b4ab1304c4a0" />


<img width="829" height="435" alt="Screenshot 2025-09-17 003035" src="https://github.com/user-attachments/assets/d8499b44-0c38-4ecb-9b00-11e46a97b25b" />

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

<img width="1536" height="1024" alt="ChatGPT Image Sep 17, 2025, 01_13_06 AM" src="https://github.com/user-attachments/assets/f56158aa-19a1-433b-a27a-1ddf0c88dc05" />


---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss your ideas.

---

## 📜 License

MIT License © 2025 \[AyaanShaheer]

```

