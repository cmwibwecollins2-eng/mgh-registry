package com.hospital.registry.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
public class Patient {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "firstName is required")
    private String firstName;

    @NotBlank(message = "lastName is required")
    private String lastName;

    private String registrationNo;
    private String sex;
    private String age;
    private String residentialAddress;
    private String ward;
    private String occupation;
    private String nok;
    private String nokContact;
    private String nrc;
    private String religion;

    @NotBlank(message = "phone is required")
    private String phone;

    private Boolean admitted = false;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<AdmissionHistory> admissionHistory;

    public Patient() {}

    public Patient(String firstName, String lastName, String registrationNo, String sex, String age,
                   String residentialAddress, String ward, String occupation, String nok,
                   String nokContact, String nrc, String religion, String phone, Boolean admitted) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.registrationNo = registrationNo;
        this.sex = sex;
        this.age = age;
        this.residentialAddress = residentialAddress;
        this.ward = ward;
        this.occupation = occupation;
        this.nok = nok;
        this.nokContact = nokContact;
        this.nrc = nrc;
        this.religion = religion;
        this.phone = phone;
        this.admitted = admitted;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getRegistrationNo() { return registrationNo; }
    public void setRegistrationNo(String registrationNo) { this.registrationNo = registrationNo; }
    public String getSex() { return sex; }
    public void setSex(String sex) { this.sex = sex; }
    public String getAge() { return age; }
    public void setAge(String age) { this.age = age; }
    public String getResidentialAddress() { return residentialAddress; }
    public void setResidentialAddress(String residentialAddress) { this.residentialAddress = residentialAddress; }
    public String getWard() { return ward; }
    public void setWard(String ward) { this.ward = ward; }
    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }
    public String getNok() { return nok; }
    public void setNok(String nok) { this.nok = nok; }
    public String getNokContact() { return nokContact; }
    public void setNokContact(String nokContact) { this.nokContact = nokContact; }
    public String getNrc() { return nrc; }
    public void setNrc(String nrc) { this.nrc = nrc; }
    public String getReligion() { return religion; }
    public void setReligion(String religion) { this.religion = religion; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public Boolean getAdmitted() { return admitted; }
    public void setAdmitted(Boolean admitted) { this.admitted = admitted; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public List<AdmissionHistory> getAdmissionHistory() { return admissionHistory; }
    public void setAdmissionHistory(List<AdmissionHistory> admissionHistory) { this.admissionHistory = admissionHistory; }
}
