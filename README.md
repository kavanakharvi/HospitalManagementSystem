# Hospital Management System — Spring Boot REST + Bootstrap
# 🏥 Hospital Management System

A web-based **Hospital Management System** developed using Java Spring Boot, REST API, MySQL, HTML, CSS, Bootstrap, and JavaScript. This project helps manage patient information efficiently with features to add, view, update, delete, and generate patient reports.

## 🚀 Technologies Used

### Backend
- Java 17+
- Spring Boot 3.3.5
- Spring Web
- Spring Data JPA
- Bean Validation
- Hibernate

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript (Fetch API)

### Database
- MySQL

### Development Tools
- Eclipse IDE
- Maven
- MySQL Workbench
- Git and GitHub

## ✨ Features

- Add new patient details.
- View all registered patients.
- Update existing patient information.
- Delete patient records.
- Automatic patient ID generation.
- Patient form validation.
- Age validation (0–120).
- Gender selection.
- Admission date management.
- Search patients by ailment.
- Search patients by assigned doctor.
- Generate admission-date reports.
- REST API integration using JavaScript Fetch API.
- Responsive user interface using Bootstrap 5.
- Backend exception handling.

## 📂 Project Structure

```text
Hospital-Management-System/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/hospital/
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       ├── entity/
│       │       ├── dto/
│       │       ├── exception/
│       │       └── HospitalManagementApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   └── script.js
│           │
│           └── application.properties
│
├── database.sql
├── pom.xml
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/Hospital-Management-System.git
```

### 2. Open in Eclipse

1. Open Eclipse IDE.
2. Select **File → Import**.
3. Choose **Maven → Existing Maven Projects**.
4. Select the extracted project folder.
5. Click Finish.
6. Wait for Maven dependencies to download.

### 3. Configure MySQL

Create the database:

```sql
CREATE DATABASE hospital_management;
```

### 4. Configure Database Credentials

Open:

`src/main/resources/application.properties`

Configure your MySQL username and password.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital_management?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
```

Alternatively, configure the `DB_USERNAME` and `DB_PASSWORD` environment variables if your application properties use them.

### 5. Run the Application

Run:

`HospitalManagementApplication.java`

as **Java Application** in Eclipse.

### 6. Open in Browser

```text
http://localhost:8080
```

## 🔗 REST API Endpoints

Base URL:

```text
/api/v1/patients
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/patients` | Add patient |
| GET | `/api/v1/patients` | View all patients |
| GET | `/api/v1/patients/{patientId}` | View patient by ID |
| PUT | `/api/v1/patients/{patientId}` | Update patient |
| DELETE | `/api/v1/patients/{patientId}` | Delete patient |
| GET | `/api/v1/patients/reports/admissions?start=YYYY-MM-DD&end=YYYY-MM-DD` | Admission report |
| GET | `/api/v1/patients/reports/ailment?ailment=Fever` | Search by ailment |
| GET | `/api/v1/patients/reports/doctor?doctor=Dr.%20Sharma` | Search by doctor |

## 📋 Patient Details

The system manages the following patient information:

- Patient ID (Auto-generated)
- Patient Name
- Age
- Gender
- Admission Date
- Ailment
- Assigned Doctor

## 📦 Sample JSON Request

```json
{
  "patientName": "Sample Patient",
  "age": 35,
  "gender": "Female",
  "admissionDate": "2026-11-30",
  "ailment": "Fever",
  "assignedDoctor": "Dr. Sharma"
}
```

## 🛡️ Validation and Error Handling

- Mandatory field validation.
- Age must be between 0 and 120.
- Invalid requests return HTTP 400.
- Patient not found returns HTTP 404.
- Successful patient creation returns HTTP 201.
- Successful deletion returns HTTP 204.

## 🎯 Project Objective

The main objective of this project is to develop a simple and efficient hospital patient management application that reduces manual record management and provides easy access to patient information through a responsive web interface and RESTful APIs.

## 🔮 Future Enhancements

- Doctor management.
- Appointment scheduling.
- Patient authentication.
- Admin dashboard.
- Billing and payment management.
- Role-based access control.

## 👩‍💻 Author

Github Repository:
https://github.com/kavanakharvi/HospitalManagementSystem


Live Demo
https://hospitalmanagementsystem-p8ch.onrender.com/
## 📄 License

This project is developed for academic and educational purposes..







<img width="1906" height="975" alt="hospital1" src="https://github.com/user-attachments/assets/c31d6875-ed68-4333-ac8c-63f3f28c633c" />


<img width="1680" height="886" alt="hospital2" src="https://github.com/user-attachments/assets/763e8653-2f27-4a3c-81fd-3b7181190c5b" />


<img width="1795" height="926" alt="hospital3" src="https://github.com/user-attachments/assets/dc3246bb-f2d9-42eb-9797-340d9f7fb487" />


<img width="1682" height="956" alt="hospital4" src="https://github.com/user-attachments/assets/04f80186-eb60-4a8d-8c52-64189b959a4c" />


<img width="1872" height="927" alt="hospital5" src="https://github.com/user-attachments/assets/328c1f27-8e5a-4cba-86bc-688ceaad84ac" />


<img width="1757" height="965" alt="hospital6" src="https://github.com/user-attachments/assets/81ea2f89-be49-4352-a3f4-6a2e786e0420" />

