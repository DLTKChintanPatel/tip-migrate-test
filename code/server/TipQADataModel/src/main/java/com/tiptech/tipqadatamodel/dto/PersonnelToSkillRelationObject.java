// LINT_TAG 2ECAFCFAF07C2382D9043C90E02091322CA0346E9646B92AFCB935827D8B2626
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class PersonnelToSkillRelationObject {
    private long pisn;
    private String personnelId;
    private String loginId;
    private String firstname;
    private String firstInitial;
    private String lastname;
    private String businessUnit;
    private String supervisor;
    private String deptNum;
    private String inspStampId;
    private String rStatus;

    public PersonnelToSkillRelationObject(Object[] element) {
        this.pisn = element[0] != null? ((Number)element[0]).longValue() : 0;
        this.personnelId = (String)element[1];
        this.loginId = (String)element[2];
        this.firstname = (String)element[3];
        this.firstInitial = (String)element[4];
        this.lastname = (String)element[5];
        this.businessUnit = (String)element[6];
        this.supervisor = (String)element[7];
        this.deptNum = (String)element[8];
        this.inspStampId = (String)element[9];
        this.rStatus = (String)element[10];
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }
    
    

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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getFirstInitial() {
        return firstInitial;
    }

    public void setFirstInitial(String firstInitial) {
        this.firstInitial = firstInitial;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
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

    public String getDeptNum() {
        return deptNum;
    }

    public void setDeptNum(String deptNum) {
        this.deptNum = deptNum;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
}
