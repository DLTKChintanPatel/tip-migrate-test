// LINT_TAG 794DB07FFBF858AE49A78F16F4542826923712F9F46EE600D48163B51C6514AD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class PersonnelToSkillRelationQueryRequestDTO extends BaseDTO{
    private String loginId;
    private String businessUnit;
    private String personnelId;
    private String firstName;
    private String lastName;
    private String departmentNumber;
    private String supervisor;
    private String skillLevel;
    private Date dateSkillObtained;
    private Date dateSkillExpires;
    private String skillRequired;
    private String designatorAchieved;
    private String documentAchieved;
    private String rStatus;
    private String appliesToAm;
    private String appliesToNc;    
    private String appliesToCa;
    private String appliesToRi;
    private String appliesToGt;
    private String appliesToSn;
    private String appliesToIp;
    private String appliesToTm;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public String getSkillRequired() {
        return skillRequired;
    }

    public void setSkillRequired(String skillRequired) {
        this.skillRequired = skillRequired;
    }

    public String getDesignatorAchieved() {
        return designatorAchieved;
    }

    public void setDesignatorAchieved(String designatorAchieved) {
        this.designatorAchieved = designatorAchieved;
    }

    public String getDocumentAchieved() {
        return documentAchieved;
    }

    public void setDocumentAchieved(String documentAchieved) {
        this.documentAchieved = documentAchieved;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getAppliesToAm() {
        return appliesToAm;
    }

    public void setAppliesToAm(String appliesToAm) {
        this.appliesToAm = appliesToAm;
    }

    public String getAppliesToNc() {
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc) {
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToCa() {
        return appliesToCa;
    }

    public void setAppliesToCa(String appliesToCa) {
        this.appliesToCa = appliesToCa;
    }

    public String getAppliesToRi() {
        return appliesToRi;
    }

    public void setAppliesToRi(String appliesToRi) {
        this.appliesToRi = appliesToRi;
    }

    public String getAppliesToGt() {
        return appliesToGt;
    }

    public void setAppliesToGt(String appliesToGt) {
        this.appliesToGt = appliesToGt;
    }

    public String getAppliesToSn() {
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn) {
        this.appliesToSn = appliesToSn;
    }

    public String getAppliesToIp() {
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp) {
        this.appliesToIp = appliesToIp;
    }

    public String getAppliesToTm() {
        return appliesToTm;
    }

    public void setAppliesToTm(String appliesToTm) {
        this.appliesToTm = appliesToTm;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
    
    
}
