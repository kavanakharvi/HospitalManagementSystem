
package com.example.hospital.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class PatientDTO {

    private Integer patientID;

    @NotBlank(message = "Patient name is required")
    @Size(max = 100, message = "Patient name cannot exceed 100 characters")
    @Pattern(
        regexp = "^[A-Za-z]+(?: [A-Za-z]+)*$",
        message = "Patient name must contain only letters and spaces"
    )
    private String patientName;

    @NotNull
    @Min(0)
    @Max(120)
    private Integer age;

    @NotBlank
    @Size(max = 10)
    private String gender;

    @NotNull
    private LocalDate admissionDate;

    @NotBlank
    @Size(max = 255)
    private String ailment;

    @NotBlank
    @Size(max = 100)
    private String assignedDoctor;

    public PatientDTO() {}

    public Integer getPatientID() {
        return patientID;
    }

    public void setPatientID(Integer patientID) {
        this.patientID = patientID;
    }

    public String getPatientName() {
        return patientName;
    }

    public void setPatientName(String patientName) {
        this.patientName = patientName;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public LocalDate getAdmissionDate() {
        return admissionDate;
    }

    public void setAdmissionDate(LocalDate admissionDate) {
        this.admissionDate = admissionDate;
    }

    public String getAilment() {
        return ailment;
    }

    public void setAilment(String ailment) {
        this.ailment = ailment;
    }

    public String getAssignedDoctor() {
        return assignedDoctor;
    }

    public void setAssignedDoctor(String assignedDoctor) {
        this.assignedDoctor = assignedDoctor;
    }
}
