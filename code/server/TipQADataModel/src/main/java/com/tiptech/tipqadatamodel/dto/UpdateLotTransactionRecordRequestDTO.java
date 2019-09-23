// LINT_TAG A474180F7870130D753748160196112BE6E32698D23D677792A1EC16CE211B4

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;


public class UpdateLotTransactionRecordRequestDTO extends BaseRequestDTO{
    private GLotTransactions transactionRecord;
    private boolean sendEmailNotification;
    private String upperLevelWorkOrderPartNumber;
    private Long totalRequiredQuantity;
    private Long issuedQuantity;
    private String workOrder;
    private String project;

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
    public boolean isSendEmailNotification() {
        return sendEmailNotification;
    }

    public void setSendEmailNotification(boolean sendEmailNotification) {
        this.sendEmailNotification = sendEmailNotification;
    }

    public String getUpperLevelWorkOrderPartNumber() {
        return upperLevelWorkOrderPartNumber;
    }

    public void setUpperLevelWorkOrderPartNumber(String upperLevelWorkOrderPartNumber) {
        this.upperLevelWorkOrderPartNumber = upperLevelWorkOrderPartNumber;
    }

    public GLotTransactions getTransactionRecord() {
        return transactionRecord;
    }

    public void setTransactionRecord(GLotTransactions transactionRecord) {
        this.transactionRecord = transactionRecord;
    }
}
