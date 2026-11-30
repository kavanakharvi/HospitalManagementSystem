package com.example.hospital.controller;

import com.example.hospital.dto.PatientDTO;
import com.example.hospital.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import java.net.URI;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/patients")
public class PatientController {
    private final PatientService service;
    public PatientController(PatientService service) { this.service = service; }
    @PostMapping public ResponseEntity<PatientDTO> create(@Valid @RequestBody PatientDTO dto) {
        PatientDTO created = service.create(dto); URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(created.getPatientID()).toUri();
        return ResponseEntity.created(uri).body(created);
    }
    @GetMapping public List<PatientDTO> getAll() { return service.getAll(); }
    @GetMapping("/{patientId}") public PatientDTO getById(@PathVariable Integer patientId) { return service.getById(patientId); }
    @PutMapping("/{patientId}") public PatientDTO update(@PathVariable Integer patientId, @Valid @RequestBody PatientDTO dto) { return service.update(patientId,dto); }
    @DeleteMapping("/{patientId}") public ResponseEntity<Void> delete(@PathVariable Integer patientId) { service.delete(patientId); return ResponseEntity.noContent().build(); }
    @GetMapping("/reports/admissions") public List<PatientDTO> dateReport(@RequestParam LocalDate start, @RequestParam LocalDate end) {
        if (end.isBefore(start)) throw new IllegalArgumentException("End date must be on or after start date."); return service.byDates(start,end);
    }
    @GetMapping("/reports/ailment") public List<PatientDTO> ailmentReport(@RequestParam String ailment) { return service.byAilment(ailment); }
    @GetMapping("/reports/doctor") public List<PatientDTO> doctorReport(@RequestParam String doctor) { return service.byDoctor(doctor); }
}
