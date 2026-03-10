package com.hospital.registry.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
public class AdmissionHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    private LocalDateTime admissionDate;
    private LocalDateTime dischargeDate;
    private String status;
    private String ward;
    private String notes;

    public AdmissionHistory() {}

    public AdmissionHistory(Patient patient, LocalDateTime admissionDate, String status, String ward) {
        this.patient = patient;
        this.admissionDate = admissionDate;
        this.status = status;
        this.ward = ward;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }

    public LocalDateTime getAdmissionDate() { return admissionDate; }
    public void setAdmissionDate(LocalDateTime admissionDate) { this.admissionDate = admissionDate; }

    public LocalDateTime getDischargeDate() { return dischargeDate; }
    public void setDischargeDate(LocalDateTime dischargeDate) { this.dischargeDate = dischargeDate; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getWard() { return ward; }
    public void setWard(String ward) { this.ward = ward; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}

