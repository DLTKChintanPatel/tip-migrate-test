// LINT_TAG E98B6A9EF9862C9724C4C4F7DA6B5F51775F15C3BB1474D028E3021AD237D679
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class UpdateWorkOrderOperationStepsRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String operationStatus;
    private String operationCode;
    private String whoModifiedStep;
    private long stepOrder;
    private long stepOrderSub;
    private long auditTrailRevision;
    private Long mfgQty;
    private String partNumber;
    private String partRevision;
    private Long dateCodeQuantity;
    private String hostOrganization;
    private String overrideBy;
    private String overrideComment;
    private Long overrideAttachmentGrp;
    private String storedUID;
    private String concatenatedUID;
    private String heatCode;
    private String dateCode;
    private String lotCode;
    private String traceCode;
    private BigDecimal qtyAccepted;
    private String altOperation;
    private String fromHost;
    private String isStepReversedFromComplete;
    private Long mfgPercentageCmplt;
    private String launchExternalType;

    public UpdateWorkOrderOperationStepsRequestDTO() {
    }

    public UpdateWorkOrderOperationStepsRequestDTO(String workOrder, String operationStatus, String operationCode, String whoModifiedStep,
                                                   long stepOrder, long stepOrderSub, long auditTrailRevision, String partNumber, String altOperation, String businessUnit) {
        this.workOrder = workOrder;
        this.operationStatus = operationStatus;
        this.operationCode = operationCode;
        this.whoModifiedStep = whoModifiedStep;
        this.stepOrder = stepOrder;
        this.stepOrderSub = stepOrderSub;
        this.auditTrailRevision = auditTrailRevision;
        this.partNumber = partNumber;
        this.altOperation = altOperation;
        this.setBusinessUnit(businessUnit);
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getWhoModifiedStep() {
        return whoModifiedStep;
    }

    public void setWhoModifiedStep(String whoModifiedStep) {
        this.whoModifiedStep = whoModifiedStep;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public long getAuditTrailRevision() {
        return auditTrailRevision;
    }

    public void setAuditTrailRevision(long auditTrailRevision) {
        this.auditTrailRevision = auditTrailRevision;
    }

    public Long getMfgQty() {
        return mfgQty;
    }

    public void setMfgQty(Long mfgQty) {
        this.mfgQty = mfgQty;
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

    public Long getDateCodeQuantity() {
        return dateCodeQuantity;
    }

    public void setDateCodeQuantity(Long dateCodeQuantity) {
        this.dateCodeQuantity = dateCodeQuantity;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
    }

    public String getOverrideBy() {
        return overrideBy;
    }

    public void setOverrideBy(String overrideBy) {
        this.overrideBy = overrideBy;
    }

    public String getOverrideComment() {
        return overrideComment;
    }

    public void setOverrideComment(String overrideComment) {
        this.overrideComment = overrideComment;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getStoredUID() {
        return storedUID;
    }

    public void setStoredUID(String storedUID) {
        this.storedUID = storedUID;
    }

    public String getConcatenatedUID() {
        return concatenatedUID;
    }

    public void setConcatenatedUID(String concatenatedUID) {
        this.concatenatedUID = concatenatedUID;
    }

    public String getHeatCode() {
        return heatCode;
    }

    public void setHeatCode(String heatCode) {
        this.heatCode = heatCode;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getLotCode() {
        return lotCode;
    }

    public void setLotCode(String lotCode) {
        this.lotCode = lotCode;
    }

    public String getTraceCode() {
        return traceCode;
    }

    public void setTraceCode(String traceCode) {
        this.traceCode = traceCode;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public BigDecimal getQtyAccepted() {
        return qtyAccepted;
    }

    public void setQtyAccepted(BigDecimal qtyAccepted) {
        this.qtyAccepted = qtyAccepted;
    }

    public String getAltOperation() {
        return altOperation;
    }

    public void setAltOperation(String altOperation) {
        this.altOperation = altOperation;
    }

    public String getFromHost() {
        return fromHost;
    }

    public void setFromHost(String fromHost) {
        this.fromHost = fromHost;
    }

    public String getIsStepReversedFromComplete() { return isStepReversedFromComplete; }

    public void setIsStepReversedFromComplete(String stepReversedFromComplete) { isStepReversedFromComplete = stepReversedFromComplete; }

    public Long getMfgPercentageCmplt() {
        return mfgPercentageCmplt;
    }

    public void setMfgPercentageCmplt(Long mfgPercentageCmplt) {
        this.mfgPercentageCmplt = mfgPercentageCmplt;
    }

    public String getLaunchExternalType() {
        return launchExternalType;
    }

    public void setLaunchExternalType(String launchExternalType) {
        this.launchExternalType = launchExternalType;
    }

    @Override
    public String toString() {
        return "UpdateWorkOrderOperationStepsRequestDTO{" +
                "workOrder='" + workOrder + '\'' +
                ", operationStatus='" + operationStatus + '\'' +
                ", operationCode='" + operationCode + '\'' +
                ", whoModifiedStep='" + whoModifiedStep + '\'' +
                ", stepOrder=" + stepOrder +
                ", stepOrderSub=" + stepOrderSub +
                ", auditTrailRevision=" + auditTrailRevision +
                ", mfgQty=" + mfgQty +
                ", partNumber='" + partNumber + '\'' +
                ", partRevision='" + partRevision + '\'' +
                ", dateCodeQuantity=" + dateCodeQuantity +
                ", hostOrganization='" + hostOrganization + '\'' +
                ", overrideBy='" + overrideBy + '\'' +
                ", overrideComment='" + overrideComment + '\'' +
                ", overrideAttachmentGrp=" + overrideAttachmentGrp +
                ", storedUID='" + storedUID + '\'' +
                ", concatenatedUID='" + concatenatedUID + '\'' +
                ", heatCode='" + heatCode + '\'' +
                ", dateCode='" + dateCode + '\'' +
                ", lotCode='" + lotCode + '\'' +
                ", traceCode='" + traceCode + '\'' +
                ", qtyAccepted=" + qtyAccepted +
                ", altOperation='" + altOperation + '\'' +
                ", fromHost='" + fromHost + '\'' +
                ", isStepReversedFromComplete='" + isStepReversedFromComplete + '\'' +
                '}';
    }
}
