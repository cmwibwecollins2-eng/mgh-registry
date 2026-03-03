package com.hospital.registry.controller;

import com.hospital.registry.model.Patient;
import com.hospital.registry.model.AdmissionHistory;
import com.hospital.registry.repository.PatientRepository;
import com.hospital.registry.repository.AdmissionHistoryRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/patients")
public class PatientController {
    private final PatientRepository repo;
    private final AdmissionHistoryRepository admissionHistoryRepo;

    public PatientController(PatientRepository repo, AdmissionHistoryRepository admissionHistoryRepo) {
        this.repo = repo;
        this.admissionHistoryRepo = admissionHistoryRepo;
    }

    @GetMapping
    public List<Patient> list() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Patient> getById(@PathVariable Long id) {
        Optional<Patient> patient = repo.findById(id);
        return patient.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}/admission-history")
    public ResponseEntity<List<AdmissionHistory>> getAdmissionHistory(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        List<AdmissionHistory> history = admissionHistoryRepo.findByPatientId(id);
        return ResponseEntity.ok(history);
    }

    @PostMapping
    public ResponseEntity<Patient> create(@Valid @RequestBody Patient p) {
        Patient saved = repo.save(p);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Patient> update(@PathVariable Long id, @Valid @RequestBody Patient patientDetails) {
        Optional<Patient> optionalPatient = repo.findById(id);
        if (optionalPatient.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Patient patient = optionalPatient.get();
        patient.setFirstName(patientDetails.getFirstName());
        patient.setLastName(patientDetails.getLastName());
        patient.setRegistrationNo(patientDetails.getRegistrationNo());
        patient.setSex(patientDetails.getSex());
        patient.setAge(patientDetails.getAge());
        patient.setResidentialAddress(patientDetails.getResidentialAddress());
        patient.setWard(patientDetails.getWard());
        patient.setOccupation(patientDetails.getOccupation());
        patient.setNok(patientDetails.getNok());
        patient.setNokContact(patientDetails.getNokContact());
        patient.setNrc(patientDetails.getNrc());
        patient.setReligion(patientDetails.getReligion());
        patient.setPhone(patientDetails.getPhone());
        patient.setAdmitted(patientDetails.getAdmitted());
        
        Patient updated = repo.save(patient);
        return ResponseEntity.ok(updated);
    }

    @PatchMapping("/{id}/admission")
    public ResponseEntity<Patient> toggleAdmission(@PathVariable Long id) {
        Optional<Patient> optionalPatient = repo.findById(id);
        if (optionalPatient.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Patient patient = optionalPatient.get();
        
        if (!patient.getAdmitted()) {
            // Admitting the patient - create new admission history entry
            AdmissionHistory history = new AdmissionHistory();
            history.setPatient(patient);
            history.setAdmissionDate(LocalDateTime.now());
            history.setStatus("admitted");
            history.setWard(patient.getWard());
            admissionHistoryRepo.save(history);
            patient.setAdmitted(true);
        } else {
            // Discharging the patient - update latest admission history entry
            List<AdmissionHistory> histories = admissionHistoryRepo.findByPatientId(id);
            if (!histories.isEmpty()) {
                AdmissionHistory latest = histories.get(histories.size() - 1);
                if (latest.getDischargeDate() == null) {
                    latest.setDischargeDate(LocalDateTime.now());
                    latest.setStatus("discharged");
                    admissionHistoryRepo.save(latest);
                }
            }
            patient.setAdmitted(false);
        }
        
        Patient updated = repo.save(patient);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
