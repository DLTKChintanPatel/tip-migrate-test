// LINT_TAG CD8361B7D917354D62C280C1511BF6951ED743CE5FB2DABE81F21BE841DD2B12

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;

public class UpdateSnTransactionRecordRequestDTO extends BaseRequestDTO{
    private GSnTransactions transactionRecord;
    private boolean sendEmailNotification;
    private String upperLevelWorkOrderPartNumber;
    private Long totalRequiredQuantity;
    private Long issuedQuantity;
    private String workOrder;
    private String project;
    private String lowerLevelPartNumber;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public Long getTotalRequiredQuantity() {
        return totalRequiredQuantity;
    }

    public void setTotalRequiredQuantity(Long totalRequiredQuantity) {
        this.totalRequiredQuantity = totalRequiredQuantity;
    }

    public Long getIssuedQuantity() {
        return issuedQuantity;
    }

    public void setIssuedQuantity(Long issuedQuantity) {
        this.issuedQuantity = issuedQuantity;
    }

    public String getUpperLevelWorkOrderPartNumber() {
        return upperLevelWorkOrderPartNumber;
    }

    public void setUpperLevelWorkOrderPartNumber(String upperLevelWorkOrderPartNumber) {
        this.upperLevelWorkOrderPartNumber = upperLevelWorkOrderPartNumber;
    }

    public boolean isSendEmailNotification() {
        return sendEmailNotification;
    }

    public void setSendEmailNotification(boolean sendEmailNotification) {
        this.sendEmailNotification = sendEmailNotification;
    }

    public GSnTransactions getTransactionRecord() {
        return transactionRecord;
    }

    public void setTransactionRecord(GSnTransactions transactionRecord) {
        this.transactionRecord = transactionRecord;
    }


    public String getLowerLevelPartNumber() {
        return lowerLevelPartNumber;
    }

    public void setLowerLevelPartNumber(String lowerLevelPartNumber) {
        this.lowerLevelPartNumber = lowerLevelPartNumber;
    }
}
