package com.hospital.registry.repository;

import com.hospital.registry.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    
    @Query("SELECT COUNT(p) FROM Patient p WHERE p.admitted = true")
    Long countCurrentAdmissions();
    
    @Query("SELECT COUNT(p) FROM Patient p WHERE YEAR(p.createdAt) = YEAR(CURRENT_DATE) AND MONTH(p.createdAt) = MONTH(CURRENT_DATE)")
    Long countPatientsThisMonth();
    
    @Query("SELECT COUNT(ah) FROM AdmissionHistory ah WHERE ah.dischargeDate IS NOT NULL AND YEAR(ah.dischargeDate) = YEAR(CURRENT_DATE) AND MONTH(ah.dischargeDate) = MONTH(CURRENT_DATE)")
    Long countDischargedThisMonth();
    
    @Query("SELECT COUNT(ah) FROM AdmissionHistory ah")
    Long countTotalAdmissions();

}
