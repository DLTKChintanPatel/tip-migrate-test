// LINT_TAG 949A5C2B46E9FFA7F8E5A775E6CA3FFF49B35EB0A3EAA4A3CD98E17783809696
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class TmSkillsExpirationRequestDTO extends BaseRequestDTO {
    private Date dateSkillExpiresFrom;
    private Date dateSkillExpiresTo;
    private Date dateExtendedFrom;
    private Date dateExtendedTo;
    private String loginId;
    private String personnelId;
    private String firstName;
    private String lastName;
    private String departmentNumber;
    private String supervisor;
    private String skillLevel;
    private String groupBy;

    public Date getDateSkillExpiresFrom() {
        return dateSkillExpiresFrom;
    }

    public void setDateSkillExpiresFrom(Date dateSkillExpiresFrom) {
        this.dateSkillExpiresFrom = dateSkillExpiresFrom;
    }

    public Date getDateSkillExpiresTo() {
        return dateSkillExpiresTo;
    }

    public void setDateSkillExpiresTo(Date dateSkillExpiresTo) {
        this.dateSkillExpiresTo = dateSkillExpiresTo;
    }

    public Date getDateExtendedFrom() {
        return dateExtendedFrom;
    }

    public void setDateExtendedFrom(Date dateExtendedFrom) {
        this.dateExtendedFrom = dateExtendedFrom;
    }

    public Date getDateExtendedTo() {
        return dateExtendedTo;
    }

    public void setDateExtendedTo(Date dateExtendedTo) {
        this.dateExtendedTo = dateExtendedTo;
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

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getGroupBy() {
        return groupBy;
    }

    public void setGroupBy(String groupBy) {
        this.groupBy = groupBy;
    }
}
