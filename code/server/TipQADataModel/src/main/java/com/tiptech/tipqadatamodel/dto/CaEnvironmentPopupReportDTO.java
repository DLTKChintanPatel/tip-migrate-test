package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.PopupReportData;
import com.tiptech.tipqadatamodel.domain.CaEnvironmentWitness;

import java.util.List;

public class CaEnvironmentPopupReportDTO implements PopupReportData {
    private long caEnvironmentPopupPk;
    private long casn;
    private String caLetter;
    private Long caLetterOrd;
    private String businessUnit;
    private String whoModified;
    private String dateModified;
    private String firstname;
    private String lastname;
    private String personnelId;
    private String deptNum;
    private String gender;
    private String dateOfBirth;
    private String workShift;
    private String jobCode;
    private String jobCodeDesc;
    private String dateOfIncident;
    private String incidentLocation;
    private String equipmentInvolved;
    private String dateReported;
    private String reportedBy;
    private String reportedByDeptNum;
    private String reportedByPhoneNum;
    private String reportedTo;
    private String reportedToDeptNum;
    private String reportedToPhoneNum;
    private String reportedToJobCode;
    private String reportedToJobCodeDesc;
    private List<CaEnvironmentWitness> caEnvironmentWitnessList;

    public CaEnvironmentPopupReportDTO() {}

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

    public String getDateModified() {
        return dateModified;
    }

    public void setDateModified(String dateModified) {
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

    public String getDateOfBirth() {
        return dateOfBirth;
    }

    public void setDateOfBirth(String dateOfBirth) {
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

    public String getJobCodeDesc() {
        return jobCodeDesc;
    }

    public void setJobCodeDesc(String jobCodeDesc) {
        this.jobCodeDesc = jobCodeDesc;
    }

    public String getDateOfIncident() {
        return dateOfIncident;
    }

    public void setDateOfIncident(String dateOfIncident) {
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

    public String getDateReported() {
        return dateReported;
    }

    public void setDateReported(String dateReported) {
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

    public String getReportedToJobCodeDesc() {
        return reportedToJobCodeDesc;
    }

    public void setReportedToJobCodeDesc(String reportedToJobCodeDesc) {
        this.reportedToJobCodeDesc = reportedToJobCodeDesc;
    }

    public List<CaEnvironmentWitness> getCaEnvironmentWitnessList() {
        return caEnvironmentWitnessList;
    }

    public void setCaEnvironmentWitnessList(List<CaEnvironmentWitness> caEnvironmentWitnessList) {
        this.caEnvironmentWitnessList = caEnvironmentWitnessList;
    }
}