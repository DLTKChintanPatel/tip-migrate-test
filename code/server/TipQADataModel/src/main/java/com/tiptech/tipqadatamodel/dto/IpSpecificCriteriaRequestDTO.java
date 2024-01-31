// LINT_TAG C8B5F08203C831F91B4F1B42200EC160751AB2AAC083DA6E2F301FF9294C6581
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class IpSpecificCriteriaRequestDTO extends BaseRequestDTO{
    private String critCode;
    private String operationCode;
    private String skillLevel;
    private String accountability;
    private Long stepOrder;
    private Long stepOrderSub;
    private String partNumber;
    private String partRevision;
    private String defectLocation;
    private String refrenceLocation;
    private String customer;
    private String revisedBy;
    private String revisionRequired;
    private String critStatus;
    private String approvedBy;
    private String completedBy;
//    private Date dateApprovedFrom;
//    private Date dateApprovedTo;
//    private Date dateCompletedFrom;
//    private Date dateCompletedTo
//    private Date dateRevisedFrom;
//    private Date dateRevisedTo;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateRevised;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateApproved;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateCompleted;
    private String processCode;
    private String activeDeactive;
    private String prvntIfPriorCritIncmp;
    private String approved;
    private String completed;
    private String machineDataDeviceId;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public String getSkillLevel() {
        return skillLevel;
    }

    public void setSkillLevel(String skillLevel) {
        this.skillLevel = skillLevel;
    }

    public String getAccountability() {
        return accountability;
    }

    public void setAccountability(String accountability) {
        this.accountability = accountability;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartRevision() {
        return partRevision;
    }

    public void setPartRevision(String partRevision) {
        this.partRevision = partRevision;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getRefrenceLocation() {
        return refrenceLocation;
    }

    public void setRefrenceLocation(String refrenceLocation) {
        this.refrenceLocation = refrenceLocation;
    }

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

//    public Date getDateRevisedFrom() {
//        return dateRevisedFrom;
//    }
//
//    public void setDateRevisedFrom(Date dateRevisedFrom) {
//        this.dateRevisedFrom = dateRevisedFrom;
//    }
//
//    public Date getDateRevisedTo() {
//        return dateRevisedTo;
//    }
//
//    public void setDateRevisedTo(Date dateRevisedTo) {
//        this.dateRevisedTo = dateRevisedTo;
//    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public String getRevisionRequired() {
        return revisionRequired;
    }

    public void setRevisionRequired(String revisionRequired) {
        this.revisionRequired = revisionRequired;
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

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getActiveDeactive() {
        return activeDeactive;
    }

    public void setActiveDeactive(String activeDeactive) {
        this.activeDeactive = activeDeactive;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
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
    
}
