package com.example.hospital.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "Patients")
public class Patient {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer patientID;
    @Column(nullable = false, length = 100)
    private String patientName;
    @Column(nullable = false)
    private Integer age;
    @Column(nullable = false, length = 10)
    private String gender;
    @Column(nullable = false)
    private LocalDate admissionDate;
    @Column(nullable = false, length = 255)
    private String ailment;
    @Column(nullable = false, length = 100)
    private String assignedDoctor;

    public Patient() {}
    public Patient(String patientName, Integer age, String gender, LocalDate admissionDate, String ailment, String assignedDoctor) {
        this.patientName = patientName; this.age = age; this.gender = gender; this.admissionDate = admissionDate; this.ailment = ailment; this.assignedDoctor = assignedDoctor;
    }
    public Integer getPatientID() { return patientID; }
    public void setPatientID(Integer patientID) { this.patientID = patientID; }
    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public LocalDate getAdmissionDate() { return admissionDate; }
    public void setAdmissionDate(LocalDate admissionDate) { this.admissionDate = admissionDate; }
    public String getAilment() { return ailment; }
    public void setAilment(String ailment) { this.ailment = ailment; }
    public String getAssignedDoctor() { return assignedDoctor; }
    public void setAssignedDoctor(String assignedDoctor) { this.assignedDoctor = assignedDoctor; }
}
