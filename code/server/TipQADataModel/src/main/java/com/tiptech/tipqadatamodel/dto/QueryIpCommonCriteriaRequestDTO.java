// LINT_TAG 6FAA4045C5716241F833246EC08911F8E9403004750770A89EF6B9221DA01A5C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author rs
 */
public class QueryIpCommonCriteriaRequestDTO extends BaseRequestDTO{
    private String critCode;
    private String skillLevel;
    private String accountabilityType;
    private String defectLocation;
    private String referenceLocation;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date critDate;
    private String whoModified;
    private String critStatus;
    private String approvedBy;
    private String completedBy;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateApproved;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateCompleted;
    private boolean requireRevision;
    private String critDesc;
    private String classification;
    private String prvntIfPriorCritIncmp;
    private String approved;
    private String completed;
    private String machineDataDeviceId;
    private String getInactiveRecord;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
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

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getReferenceLocation() {
        return referenceLocation;
    }

    public void setReferenceLocation(String referenceLocation) {
        this.referenceLocation = referenceLocation;
    }

    public Date getCritDate() {
        return critDate;
    }

    public void setCritDate(Date critDate) {
        this.critDate = critDate;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
    
    public String getCritStatus() {
        return critStatus;
    }
    
    public void setCritStatus(String critStatus) {
        this.critStatus = critStatus;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public String getCompletedBy() {
        return completedBy;
    }

    public void setCompletedBy(String completedBy) {
        this.completedBy = completedBy;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public Date getDateCompleted() {
        return dateCompleted;
    }

    public void setDateCompleted(Date dateCompleted) {
        this.dateCompleted = dateCompleted;
    }

    public boolean isRequireRevision() {
        return requireRevision;
    }

    public void setRequireRevision(boolean requireRevision) {
        this.requireRevision = requireRevision;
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

    public String getPrvntIfPriorCritIncmp() {
        return prvntIfPriorCritIncmp;
    }

    public void setPrvntIfPriorCritIncmp(String prvntIfPriorCritIncmp) {
        this.prvntIfPriorCritIncmp = prvntIfPriorCritIncmp;
    }

    public String getApproved() {
        return approved;
    }

    public void setApproved(String approved) {
        this.approved = approved;
    }

    public String getCompleted() {
        return completed;
    }

    public void setCompleted(String completed) {
        this.completed = completed;
    }

    public String getMachineDataDeviceId() {
        return machineDataDeviceId;
    }

    public void setMachineDataDeviceId(String machineDataDeviceId) {
        this.machineDataDeviceId = machineDataDeviceId;
    }

    public String getGetInactiveRecord() {
        return getInactiveRecord;
    }

    public void setGetInactiveRecord(String getInactiveRecord) {
        this.getInactiveRecord = getInactiveRecord;
    }

    public boolean validate() throws Exception {
        if(this.getBusinessUnit() != null && !this.getBusinessUnit().equals("")) {
            return true;
        } else {
            throw new Exception("no businessUnit specified");
        }
    }
}
