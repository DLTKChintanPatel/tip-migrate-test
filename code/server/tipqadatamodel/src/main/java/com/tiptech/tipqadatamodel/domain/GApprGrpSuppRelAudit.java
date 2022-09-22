// LINT_TAG 2164FD29B81E9BC88B572B06DBE713BFBFC37396ACEAB9EC87E409686FE5202E
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GApprGrpSuppRelAudit {
    private Long gApprGrpSuppRelAuditPk;
    private Long gApprGrpSuppRelPk;
    private String approvalGroup;
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;
    private String recordStatus;

    public Long getgApprGrpSuppRelAuditPk() {
        return gApprGrpSuppRelAuditPk;
    }

    public void setgApprGrpSuppRelAuditPk(Long gApprGrpSuppRelAuditPk) {
        this.gApprGrpSuppRelAuditPk = gApprGrpSuppRelAuditPk;
    }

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
}
