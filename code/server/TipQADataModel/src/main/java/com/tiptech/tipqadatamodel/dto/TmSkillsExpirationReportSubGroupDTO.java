// LINT_TAG B72ECEC1D3435F2F3D0BD1EDF7DDFF159950F976ADA71EBC9586540D9DEF9F8
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class TmSkillsExpirationReportSubGroupDTO {
    private String loginId;
    private String name;
    private String inspectionStamp;
    private String department;
    private String supervisor;
    private String skillLevel;
    private Date dateExpires;
    private Date dateExtended;
    private String personnelId;
    private String groupByValue;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getInspectionStamp() {
        return inspectionStamp;
    }

    public void setInspectionStamp(String inspectionStamp) {
        this.inspectionStamp = inspectionStamp;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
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

    public Date getDateExpires() {
        return dateExpires;
    }

    public void setDateExpires(Date dateExpires) {
        this.dateExpires = dateExpires;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public String getGroupByValue() {
        return groupByValue;
    }

    public void setGroupByValue(String groupByValue) {
        this.groupByValue = groupByValue;
    }
}
