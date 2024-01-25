// LINT_TAG 7A11B7409BF5D13F0617A4FF9E62FFB7B9086BD105DF7ED713922171506F9FFE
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
    private String whoResp;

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

    public String getWhoResp() {
        return whoResp;
    }

    public void setWhoResp(String whoResp) {
        this.whoResp = whoResp;
    }
    
}
