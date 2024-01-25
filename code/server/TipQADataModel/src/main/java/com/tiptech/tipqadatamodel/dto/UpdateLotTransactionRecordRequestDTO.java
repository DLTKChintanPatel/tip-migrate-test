// LINT_TAG 2177869C49ADAA58431984480334F284DE1879022C7385385A7AF61862DC3176

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;
import java.math.BigDecimal;


public class UpdateLotTransactionRecordRequestDTO extends BaseRequestDTO{
    private GLotTransactions transactionRecord;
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

    public String getLowerLevelPartNumber() {
        return lowerLevelPartNumber;
    }

    public void setLowerLevelPartNumber(String lowerLevelPartNumber) {
        this.lowerLevelPartNumber = lowerLevelPartNumber;
    }
}
