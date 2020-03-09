// LINT_TAG 53FCA2909846E898020856BDE5376A590992EE312A18363E438D60F882B6AECD

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;
import java.math.BigDecimal;

public class UpdateSnTransactionRecordRequestDTO extends BaseRequestDTO{
    private GSnTransactions transactionRecord;
    private boolean sendEmailNotification;
    private String upperLevelWorkOrderPartNumber;
    private Long totalRequiredQuantity;
    private BigDecimal issuedQuantity;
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

    public BigDecimal getIssuedQuantity() {
        return issuedQuantity;
    }

    public void setIssuedQuantity(BigDecimal issuedQuantity) {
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
