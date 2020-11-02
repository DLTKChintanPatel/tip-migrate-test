// LINT_TAG 5F59841CE4583A5E6D7FFBEB8B1A19D638E101A60488BB58394AA82F2E8A8ED2
package com.tiptech.tipqaservices.dto;

import java.util.Date;

public class TmNotificationTemplateFieldsDTO {
    //Class Scheduling notification fields
    private long trainingClassSn;
    private String skillLevel;
    private Integer minAttendees;
    private Long numRegistered;
    private String instructorId;
    private String personnelFirstName;
    private String personnelLastName;
    private Date dateCompleted;
    private String businessUnit;

    //SKill Level relation fields
    private Date dateSkillExpires;
    private String lastEscLoginId;
    private String loginId;
    private String personnelId;
    private long pisn;

    //Training Class fields
    private Date plannedStartDate;
    private String courseDesc;

    public long getTrainingClassSn() {
        return trainingClassSn;
    }

    public void setTrainingClassSn(long trainingClassSn) {
        this.trainingClassSn = trainingClassSn;
    }
    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public Integer getMinAttendees() {
        return minAttendees;
    }

    public void setMinAttendees(Integer minAttendees) {
        this.minAttendees = minAttendees;
    }

    public Long getNumRegistered() {
        return numRegistered;
    }

    public void setNumRegistered(Long numRegistered) {
        this.numRegistered = numRegistered;
    }

    public String getInstructorId() {
        return instructorId;
    }

    public void setInstructorId(String instructorId) {
        this.instructorId = instructorId;
    }

    public String getPersonnelFirstName() {
        return personnelFirstName;
    }

    public void setPersonnelFirstName(String personnelFirstName) {
        this.personnelFirstName = personnelFirstName;
    }

    public String getPersonnelLastName() {
        return personnelLastName;
    }

    public void setPersonnelLastName(String personnelLastName) {
        this.personnelLastName = personnelLastName;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateSkillExpires() {
        return dateSkillExpires;
    }

    public void setDateSkillExpires(Date dateSkillExpires) {
        this.dateSkillExpires = dateSkillExpires;
    }

    public String getLastEscLoginId() {
        return lastEscLoginId;
    }

    public void setLastEscLoginId(String lastEscLoginId) {
        this.lastEscLoginId = lastEscLoginId;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public Date getPlannedStartDate() {
        return plannedStartDate;
    }

    public void setPlannedStartDate(Date plannedStartDate) {
        this.plannedStartDate = plannedStartDate;
    }

    public String getCourseDesc() {
        return courseDesc;
    }

    public void setCourseDesc(String courseDesc) {
        this.courseDesc = courseDesc;
    }
}
