package com.hospital.registry.repository;

import com.hospital.registry.model.AdmissionHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdmissionHistoryRepository extends JpaRepository<AdmissionHistory, Long> {
    List<AdmissionHistory> findByPatientId(Long patientId);
}

