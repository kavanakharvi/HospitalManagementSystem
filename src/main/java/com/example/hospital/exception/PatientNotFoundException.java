package com.example.hospital.exception;

public class PatientNotFoundException extends RuntimeException {
    public PatientNotFoundException(Integer id) { super("Patient not found with ID: " + id); }
}
