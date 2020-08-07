// LINT_TAG C022443D8BA25E2F87B6DE6AA3F0BDCB5997AC5E217907DDF8E26F7B174E219D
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



}
