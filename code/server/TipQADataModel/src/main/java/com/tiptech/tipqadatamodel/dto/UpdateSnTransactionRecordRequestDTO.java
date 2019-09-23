// LINT_TAG 129F2D209A2A1E80A77616013836B13377C92493322093A341FB5FE39F2BCD86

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
    
}
