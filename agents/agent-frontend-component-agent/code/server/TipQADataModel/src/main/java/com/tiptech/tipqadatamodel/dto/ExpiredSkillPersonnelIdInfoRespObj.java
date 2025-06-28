/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class ExpiredSkillPersonnelIdInfoRespObj{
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
    private String jobCode;
    private Date dateSkillObtained;
    private Date dateSkillExpires;
    private Date dateExtended;
    private String reasonModified;

    public ExpiredSkillPersonnelIdInfoRespObj(Object[] element) {
        this.personnelId = (String)element[0];
        this.loginId = (String)element[1];
        this.firstname = (String)element[2];
        this.lastname = (String)element[3];
        this.deptNum = (String)element[4];
        this.supervisor = (String)element[5];
        this.jobCode = (String)element[6];
        this.pisn = element[7] != null? ((Number)element[7]).longValue() : 0;
        this.dateSkillObtained = (Date)element[8];
        this.dateSkillExpires = (Date)element[9];
        this.dateExtended = (Date)element[10];
        this.reasonModified = (String)element[11];
        this.businessUnit = (String)element[12];
    }
    
    

    public String getJobCode() {
        return jobCode;
    }

    public void setJobCode(String jobCode) {
        this.jobCode = jobCode;
    }

    public Date getDateSkillObtained() {
        return dateSkillObtained;
    }

    public void setDateSkillObtained(Date dateSkillObtained) {
        this.dateSkillObtained = dateSkillObtained;
    }

    public Date getDateSkillExpires() {
        return dateSkillExpires;
    }

    public void setDateSkillExpires(Date dateSkillExpires) {
        this.dateSkillExpires = dateSkillExpires;
    }

    public Date getDateExtended() {
        return dateExtended;
    }

    public void setDateExtended(Date dateExtended) {
        this.dateExtended = dateExtended;
    }

    public String getReasonModified() {
        return reasonModified;
    }

    public void setReasonModified(String reasonModified) {
        this.reasonModified = reasonModified;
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

    public String getInspStampId() {
        return inspStampId;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }
    
    
    
}
