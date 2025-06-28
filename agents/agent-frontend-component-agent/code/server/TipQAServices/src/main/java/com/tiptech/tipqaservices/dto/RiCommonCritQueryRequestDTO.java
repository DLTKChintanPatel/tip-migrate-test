// LINT_TAG 1C84491B1F4AA740C1E0860AEF026DCE1A6320A768D50E53C8F2F5E43218FEEA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class RiCommonCritQueryRequestDTO {
    private String critCode;
    private String critDesc;
    private String classification;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date revisedDateFrom;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date revisedDateTo;
    private String revisedBy;
    private String skillLevel;
    private String accountabilityType;
    private String businessUnit;
    private boolean includeChildBu;
    private String machineDataDeviceId;
    private String queryRecordFromHistory;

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

    public String getMachineDataDeviceId() {
        return machineDataDeviceId;
    }

    public void setMachineDataDeviceId(String machineDataDeviceId) {
        this.machineDataDeviceId = machineDataDeviceId;
    }

    public String shouldQueryRecordFromHistory() {
        return queryRecordFromHistory;
    }

    public void setQueryRecordFromHistory(String queryRecordFromHistory) {
        this.queryRecordFromHistory = queryRecordFromHistory;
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
