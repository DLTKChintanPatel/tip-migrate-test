// LINT_TAG 1D553E65091BE609567DD6F5C11C97DED7ADC41BF487177DB47A6695571DB401
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class PersonnelToSkillRelationDTO {
    private long pisn ;
    private String personnelId;
    private String email;
    private String firstName;
    private String lastName;
    private String loginId;
    private String skillLevel;
    private Date dateSkillExpires;
    private String businessUnit;
    private String supervisor;
    private Date nextEscDate;
    private long gSkillsToEmpPk;
    private String lastEscLoginId;

    public long getPisn() {
        return pisn;
    }

    public void setPisn(long pisn) {
        this.pisn = pisn;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public Date getDateSkillExpires() {
        return dateSkillExpires;
    }

    public void setDateSkillExpires(Date dateSkillExpires) {
        this.dateSkillExpires = dateSkillExpires;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public Date getNextEscDate() {
        return nextEscDate;
    }

    public void setNextEscDate(Date nextEscDate) {
        this.nextEscDate = nextEscDate;
    }

    public long getgSkillsToEmpPk() {
        return gSkillsToEmpPk;
    }

    public void setgSkillsToEmpPk(long gSkillsToEmpPk) {
        this.gSkillsToEmpPk = gSkillsToEmpPk;
    }

    public String getLastEscLoginId() {
        return lastEscLoginId;
    }

    public void setLastEscLoginId(String lastEscLoginId) {
        this.lastEscLoginId = lastEscLoginId;
    }
}
