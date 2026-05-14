package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CA_ENVIRONMENT_POPUP")
public class CaEnvironmentPopup extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_ENVIRONMENT_POPUP_PK")
    private long caEnvironmentPopupPk;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "CA_LETTER", nullable = false, length = 2)
    private String caLetter;
    @Column(name = "CA_LETTER_ORD")
    private Long caLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 8)
    private Date dateModified;

    @Column(name = "FIRSTNAME", length = 80)
    private String firstname;
    @Column(name = "LASTNAME", length = 80)
    private String lastname;
    @Column(name = "PERSONNEL_ID", length = 50)
    private String personnelId;
    @Column(name = "DEPT_NUM", length = 20)
    private String deptNum;
    @Column(name = "GENDER", length = 1)
    private String gender;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_OF_BIRTH", length = 8)
    private Date dateOfBirth;

    @Column(name = "WORK_SHIFT", length = 20)
    private String workShift;
    @Column(name = "JOB_CODE", length = 20)
    private String jobCode;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_OF_INCIDENT", length = 8)
    private Date dateOfIncident;

    @Column(name = "INCIDENT_LOCATION", length = 35)
    private String incidentLocation;
    @Column(name = "EQUIPMENT_INVOLVED", length = 30)
    private String equipmentInvolved;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_REPORTED", length = 8)
    private Date dateReported;

    @Column(name = "REPORTED_BY", length = 50)
    private String reportedBy;
    @Column(name = "REPORTED_BY_DEPT_NUM", length = 20)
    private String reportedByDeptNum;
    @Column(name = "REPORTED_BY_PHONE_NUM", length = 25)
    private String reportedByPhoneNum;
    @Column(name = "REPORTED_TO", length = 50)
    private String reportedTo;
    @Column(name = "REPORTED_TO_DEPT_NUM", length = 20)
    private String reportedToDeptNum;
    @Column(name = "REPORTED_TO_PHONE_NUM", length = 25)
    private String reportedToPhoneNum;
    @Column(name = "REPORTED_TO_JOB_CODE", length = 20)
    private String reportedToJobCode;

    // non db fields
    @Transient
    private String jobCodeDesc;
    @Transient
    private String reportedToJobCodeDesc;

    public long getCaEnvironmentPopupPk() {
        return caEnvironmentPopupPk;
    }

    public void setCaEnvironmentPopupPk(long caEnvironmentPopupPk) {
        this.caEnvironmentPopupPk = caEnvironmentPopupPk;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public Date getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(Date dateOfBirth) {
        this.dateOfBirth = dateOfBirth;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public Date getDateOfIncident() {
        return dateOfIncident;
    }

    public void setDateOfIncident(Date dateOfIncident) {
        this.dateOfIncident = dateOfIncident;
    }

    public String getIncidentLocation() {
        return incidentLocation;
    }

    public void setIncidentLocation(String incidentLocation) {
        this.incidentLocation = incidentLocation;
    }

    public String getEquipmentInvolved() {
        return equipmentInvolved;
    }

    public void setEquipmentInvolved(String equipmentInvolved) {
        this.equipmentInvolved = equipmentInvolved;
    }

    public Date getDateReported() {
        return dateReported;
    }

    public void setDateReported(Date dateReported) {
        this.dateReported = dateReported;
    }

    public String getReportedBy() {
        return reportedBy;
    }

    public void setReportedBy(String reportedBy) {
        this.reportedBy = reportedBy;
    }

    public String getReportedByDeptNum() {
        return reportedByDeptNum;
    }

    public void setReportedByDeptNum(String reportedByDeptNum) {
        this.reportedByDeptNum = reportedByDeptNum;
    }

    public String getReportedByPhoneNum() {
        return reportedByPhoneNum;
    }

    public void setReportedByPhoneNum(String reportedByPhoneNum) {
        this.reportedByPhoneNum = reportedByPhoneNum;
    }

    public String getReportedTo() {
        return reportedTo;
    }

    public void setReportedTo(String reportedTo) {
        this.reportedTo = reportedTo;
    }

    public String getReportedToDeptNum() {
        return reportedToDeptNum;
    }

    public void setReportedToDeptNum(String reportedToDeptNum) {
        this.reportedToDeptNum = reportedToDeptNum;
    }

    public String getReportedToPhoneNum() {
        return reportedToPhoneNum;
    }

    public void setReportedToPhoneNum(String reportedToPhoneNum) {
        this.reportedToPhoneNum = reportedToPhoneNum;
    }

    public String getReportedToJobCode() {
        return reportedToJobCode;
    }

    public void setReportedToJobCode(String reportedToJobCode) {
        this.reportedToJobCode = reportedToJobCode;
    }

    public String getJobCodeDesc() {
        return jobCodeDesc;
    }

    public void setJobCodeDesc(String jobCodeDesc) {
        this.jobCodeDesc = jobCodeDesc;
    }

    public String getReportedToJobCodeDesc() {
        return reportedToJobCodeDesc;
    }

    public void setReportedToJobCodeDesc(String reportedToJobCodeDesc) {
        this.reportedToJobCodeDesc = reportedToJobCodeDesc;
    }
}