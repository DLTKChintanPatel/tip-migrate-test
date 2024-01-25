// LINT_TAG 6B721514D77017A092406B13363250FDD178847FCED996FCF4A0C20F72D4E4BF
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.Date;

public class ApprGrSuppRelRecordDTO {
    @JsonProperty("gApprGrpSuppRelPk")
    private Long gApprGrpSuppRelPk;
    private String approvalGroup;
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;
    private String recordStatus;
    private Boolean deleted;

    public Long getgApprGrpSuppRelPk() {
        return gApprGrpSuppRelPk;
    }

    public void setgApprGrpSuppRelPk(Long gApprGrpSuppRelPk) {
        this.gApprGrpSuppRelPk = gApprGrpSuppRelPk;
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getRecordStatus() {
        return recordStatus;
    }

    public void setRecordStatus(String recordStatus) {
        this.recordStatus = recordStatus;
    }

    public Boolean getDeleted() {
        return deleted;
    }

    public void setDeleted(Boolean deleted) {
        this.deleted = deleted;
    }
}
