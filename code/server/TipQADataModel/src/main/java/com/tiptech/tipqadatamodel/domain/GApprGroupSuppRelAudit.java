// LINT_TAG 4EEE5E176F42CE8AE4AE16FC47A8647FC72311B639F2B8C928241657002D3215
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GApprGroupSuppRelAudit {
    private Long gApprGroupSuppRelAuditPk;
    private Long gApprGroupSuppRelPk;
    private String approvalGroup;
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;
    private String recordStatus;

    public Long getgApprGroupSuppRelAuditPk() {
        return gApprGroupSuppRelAuditPk;
    }

    public void setgApprGroupSuppRelAuditPk(Long gApprGroupSuppRelAuditPk) {
        this.gApprGroupSuppRelAuditPk = gApprGroupSuppRelAuditPk;
    }

    public Long getgApprGroupSuppRelPk() {
        return gApprGroupSuppRelPk;
    }

    public void setgApprGroupSuppRelPk(Long gApprGroupSuppRelPk) {
        this.gApprGroupSuppRelPk = gApprGroupSuppRelPk;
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
}
