// LINT_TAG 8A7C8B0F76898DE8937BAC2AC1C85470BFEF1B2D9EA5CE7E980336C720D81038
package com.tiptech.tipqadatamodel.dto;

public class TmValidateDTO {
    private String businessUnit;
    private String departmentNumber;
    private String workCenter;
    private String jobCode;
    private String locationCode;
    private String supervisor;
    private String personnelType;
    private String personnelClass;
    private String trainingType;
    private String workShift;
    private String trainingMethod;
    private String roomSetup;
    private String surveyFollowUpFrequency;
    private String skillClassification;

    public TmValidateDTO() {
    }

    public TmValidateDTO(String businessUnit, String trainingType, String skillClassification) {
        this.businessUnit = businessUnit;
        this.trainingType = trainingType;
        this.skillClassification = skillClassification;
    }

    public TmValidateDTO(String businessUnit, String departmentNumber, String workCenter, String locationCode, String supervisor, String personnelType, String personnelClass, String workShift) {
        this.businessUnit = businessUnit;
        this.departmentNumber = departmentNumber;
        this.workCenter = workCenter;
        this.locationCode = locationCode;
        this.supervisor = supervisor;
        this.personnelType = personnelType;
        this.personnelClass = personnelClass;
        this.workShift = workShift;
    }

    public TmValidateDTO(String businessUnit, String trainingMethod, String roomSetup, String surveyFollowUpFrequency) {
        this.businessUnit = businessUnit;
        this.trainingMethod = trainingMethod;
        this.roomSetup = roomSetup;
        this.surveyFollowUpFrequency = surveyFollowUpFrequency;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getPersonnelType() {
        return personnelType;
    }

    public void setPersonnelType(String personnelType) {
        this.personnelType = personnelType;
    }

    public String getPersonnelClass() {
        return personnelClass;
    }

    public void setPersonnelClass(String personnelClass) {
        this.personnelClass = personnelClass;
    }

    public String getTrainingType() {
        return trainingType;
    }

    public void setTrainingType(String trainingType) {
        this.trainingType = trainingType;
    }

    public String getWorkShift() {
        return workShift;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public String getTrainingMethod() {
        return trainingMethod;
    }

    public void setTrainingMethod(String trainingMethod) {
        this.trainingMethod = trainingMethod;
    }

    public String getRoomSetup() {
        return roomSetup;
    }

    public void setRoomSetup(String roomSetup) {
        this.roomSetup = roomSetup;
    }

    public String getSurveyFollowUpFrequency() {
        return surveyFollowUpFrequency;
    }

    public void setSurveyFollowUpFrequency(String surveyFollowUpFrequency) {
        this.surveyFollowUpFrequency = surveyFollowUpFrequency;
    }

    public String getSkillClassification() {
        return skillClassification;
    }

    public void setSkillClassification(String skillClassification) {
        this.skillClassification = skillClassification;
    }
}
