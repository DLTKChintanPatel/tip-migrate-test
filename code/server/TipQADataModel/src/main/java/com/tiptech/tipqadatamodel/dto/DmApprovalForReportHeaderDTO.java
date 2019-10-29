// LINT_TAG CD40943847BECB1E346ABFB6AE3DA3DDFD7C44018C3CF654443FF32EA7D4C030
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class DmApprovalForReportHeaderDTO {
    private String title;
    private String revision;
    private String transactedBy;
    private Date transactionCompleted;
    private String approvalStatus;
    private String approvalFirstName;
    private String approvalLastName;

    public String getTitle() {
        return title;
    }

    public String getRevision() {
        return revision;
    }

    public String getTransactedBy() {
        return transactedBy;
    }

    public Date getTransactionCompleted() {
        return transactionCompleted;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    public String getApprovalFirstName() {
        return approvalFirstName;
    }

    public String getApprovalLastName() {
        return approvalLastName;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public void setTransactedBy(String transactedBy) {
        this.transactedBy = transactedBy;
    }

    public void setTransactionCompleted(Date transactionCompleted) {
        this.transactionCompleted = transactionCompleted;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public void setApprovalFirstName(String approvalFirstName) {
        this.approvalFirstName = approvalFirstName;
    }

    public void setApprovalLastName(String approvalLastName) {
        this.approvalLastName = approvalLastName;
    }
    
}
