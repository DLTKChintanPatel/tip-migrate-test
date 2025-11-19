// LINT_TAG 34647196A85138D7C6DA308FFC8C7810395623D61D1D29B3FFD8A1F0CDBE4F1A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 *
 * @author aef
 */
public class SFEWitnessTransSaveRequestDTO {
    private String workOrder;
    private String businessUnit;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;
    private List<String> serialNums;
    private BigDecimal quantity;
    private String witnessId;
    private Long witnessCommentMtsn;
    private String witnessComments;
    private Long attachmentGroup;
    private String operationStatus;
    private String partNumber;
    private long auditTrailRevision;
    private String whoModifiedStep;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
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

    public List<String> getSerialNums() {
        return serialNums;
    }

    public void setSerialNums(List<String> serialNums) {
        this.serialNums = serialNums;
    }

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
        this.quantity = quantity;
    }

    public String getWitnessId() {
        return witnessId;
    }

    public void setWitnessId(String witnessId) {
        this.witnessId = witnessId;
    }

    public Long getWitnessCommentMtsn() {
        return witnessCommentMtsn;
    }

    public void setWitnessCommentMtsn(Long witnessCommentMtsn) {
        this.witnessCommentMtsn = witnessCommentMtsn;
    }

    public String getWitnessComments() {
        return witnessComments;
    }

    public void setWitnessComments(String witnessComments) {
        this.witnessComments = witnessComments;
    }    

    public Long getAttachmentGroup() {
        return attachmentGroup;
    }

    public void setAttachmentGroup(Long attachmentGroup) {
        this.attachmentGroup = attachmentGroup;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public String getWhoModifiedStep() {
        return whoModifiedStep;
    }

    public void setWhoModifiedStep(String whoModifiedStep) {
        this.whoModifiedStep = whoModifiedStep;
    }
}
