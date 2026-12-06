<div align="center">

# 💼 Job Portal Management System

**A full-stack recruitment platform connecting students with career opportunities, powered by Spring Boot and Next.js.**

![Python](https://shields.io)
![Java](https://shields.io)
![Spring Boot](https://shields.io)
![Next.js](https://shields.io)

</div>

---

## 📖 Overview
The **Job Portal Management System** bridges the gap between job-seeking students and hiring organizations. Built with a decoupled client-server architecture, it combines a robust **Spring Boot REST API** backend with a responsive **Student Portal** frontend to streamline job discovery, profile management, and application tracking.

---

## ✨ Key Features

### 🎓 For Students
* **Job Discovery:** Browse and filter active job openings across roles and companies.
* **One-Click Applications:** Apply directly to listings and monitor real-time application statuses.
* **Profile Management:** Maintain academic details, skills, and career preferences in one dashboard.

### ⚙️ System & Architecture
* **RESTful API Design:** Clean, modular backend endpoints powering seamless frontend integration.
* **Scalable Structure:** Independent backend (`demo`) and frontend (`student-portal`) modules for easy maintenance and deployment.
* **Project Documentation:** Detailed system specifications and workflow diagrams included in `document.docx`.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Backend** | Java, Spring Boot, Spring Web, Maven |
| **Frontend** | Next.js / React, JavaScript / TypeScript, CSS |
| **Documentation** | Microsoft Word (`document.docx`) |
| **Version Control** | Git & GitHub |

---

## 📂 Repository Structure

```text
Springboot---Job-Portal-Management/
├── demo/                  # Spring Boot backend application & REST APIs
├── student-portal/        # Frontend web application for students
├── document.docx          # Detailed project documentation & report
└── README.md              # Project overview and setup guide
```

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### 1. Clone the Repository
```bash
git clone https://github.com
cd Springboot---Job-Portal-Management
```

### 2. Run the Backend (`demo`)
*Prerequisites: Java 17 or higher*

```bash
cd demo
./mvnw spring-boot:run
```
> The backend server will start on `http://localhost:8080` by default.

### 3. Run the Frontend (`student-portal`)
*Prerequisites: Node.js & npm*

```bash
cd student-portal
npm install
npm run dev
```
> Open `http://localhost:3000` in your browser to view the application.

---

## 📄 Documentation
For architecture diagrams, database schemas, and functional requirements, check out the `document.docx` file included in the root directory.

---

## 👩‍💻 Author
**Suparna Das**
* GitHub: [@Das-Suparna](https://github.com)

---

<div align="center">
  If you found this project helpful, feel free to give it a ⭐!
</div>
