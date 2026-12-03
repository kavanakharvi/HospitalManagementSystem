
package com.example.hospital.repository;

import com.example.hospital.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface PatientRepository extends JpaRepository<Patient, Integer> {

    // Check whether a patient name already exists (case-insensitive)
    Optional<Patient> findByPatientNameIgnoreCase(String patientName);

    // Report patients between admission dates
    List<Patient> findByAdmissionDateBetween(
        LocalDate startDate,
        LocalDate endDate
    );

    // Report patients by ailment
    List<Patient> findByAilmentContainingIgnoreCase(String ailment);

    // Report patients by doctor
    List<Patient> findByAssignedDoctorIgnoreCase(String doctorName);
}
