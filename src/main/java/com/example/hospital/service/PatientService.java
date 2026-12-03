
package com.example.hospital.service;

import com.example.hospital.dto.PatientDTO;
import com.example.hospital.entity.Patient;
import com.example.hospital.exception.PatientNotFoundException;
import com.example.hospital.repository.PatientRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class PatientService {

    private final PatientRepository repository;

    public PatientService(PatientRepository repository) {
        this.repository = repository;
    }

    // Check duplicate patient name
    private void checkDuplicateName(String name, Integer currentId) {

        repository.findByPatientNameIgnoreCase(name.trim())
            .ifPresent(existing -> {

                if (currentId == null ||
                    !existing.getPatientID().equals(currentId)) {

                    throw new IllegalArgumentException(
                        "Patient name already exists! Enter a different name."
                    );
                }
            });
    }

    // Register patient
    public PatientDTO create(PatientDTO dto) {

        checkDuplicateName(dto.getPatientName(), null);

        Patient patient = repository.save(toEntity(dto));

        return toDTO(patient);
    }

    // Get all patients
    public List<PatientDTO> getAll() {
        return repository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    // Get patient by ID
    public PatientDTO getById(Integer id) {

        return toDTO(
            repository.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(id))
        );
    }

    // Update patient
    public PatientDTO update(Integer id, PatientDTO dto) {

        Patient patient = repository.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(id));

        checkDuplicateName(dto.getPatientName(), id);

        patient.setPatientName(dto.getPatientName());
        patient.setAge(dto.getAge());
        patient.setGender(dto.getGender());
        patient.setAdmissionDate(dto.getAdmissionDate());
        patient.setAilment(dto.getAilment());
        patient.setAssignedDoctor(dto.getAssignedDoctor());

        return toDTO(repository.save(patient));
    }

    // Delete patient
    public void delete(Integer id) {

        if (!repository.existsById(id)) {
            throw new PatientNotFoundException(id);
        }

        repository.deleteById(id);
    }

    // Report by admission dates
    public List<PatientDTO> byDates(LocalDate start, LocalDate end) {

        return repository.findByAdmissionDateBetween(start, end)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    // Report by ailment
    public List<PatientDTO> byAilment(String ailment) {

        return repository.findByAilmentContainingIgnoreCase(ailment)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    // Report by doctor
    public List<PatientDTO> byDoctor(String doctor) {

        return repository.findByAssignedDoctorIgnoreCase(doctor)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    // Convert DTO to Entity
    private Patient toEntity(PatientDTO d) {

        return new Patient(
            d.getPatientName(),
            d.getAge(),
            d.getGender(),
            d.getAdmissionDate(),
            d.getAilment(),
            d.getAssignedDoctor()
        );
    }

    // Convert Entity to DTO
    private PatientDTO toDTO(Patient p) {

        PatientDTO d = new PatientDTO();

        d.setPatientID(p.getPatientID());
        d.setPatientName(p.getPatientName());
        d.setAge(p.getAge());
        d.setGender(p.getGender());
        d.setAdmissionDate(p.getAdmissionDate());
        d.setAilment(p.getAilment());
        d.setAssignedDoctor(p.getAssignedDoctor());

        return d;
    }
}
