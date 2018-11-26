// LINT_TAG 5E9683FAE74A89DC2F7B6B18521B04472F45DE64BEB9517296587C7105FE3E16
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class RiCommonCritQueryRequestDTO {
    private String critCode;
    private String critDesc;
    private String classification;
    private Date revisedDateFrom;
    private Date revisedDateTo;
    private String revisedBy;
    private String skillLevel;
    private String accountabilityType;
    private String businessUnit;
    private boolean includeChildBu;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getCritDesc() {
        return critDesc;
    }

    public void setCritDesc(String critDesc) {
        this.critDesc = critDesc;
    }

    public String getClassification() {
        return classification;
    }

    public void setClassification(String classification) {
        this.classification = classification;
    }

    public Date getRevisedDateFrom() {
        return revisedDateFrom;
    }

    public void setRevisedDateFrom(Date revisedDateFrom) {
        this.revisedDateFrom = revisedDateFrom;
    }

    public Date getRevisedDateTo() {
        return revisedDateTo;
    }

    public void setRevisedDateTo(Date revisedDateTo) {
        this.revisedDateTo = revisedDateTo;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getAccountabilityType() {
        return accountabilityType;
    }

    public void setAccountabilityType(String accountabilityType) {
        this.accountabilityType = accountabilityType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIncludeChildBu() {
        return includeChildBu;
    }

    public void setIncludeChildBu(boolean includeChildBu) {
        this.includeChildBu = includeChildBu;
    }


    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
