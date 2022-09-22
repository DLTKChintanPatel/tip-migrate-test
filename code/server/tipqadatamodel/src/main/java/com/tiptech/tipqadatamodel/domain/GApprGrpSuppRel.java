// LINT_TAG 764050091454845D79AF020AAED9ED5CCE0192A2A2D459C9CEF3791E069D72E0
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class GApprGrpSuppRel {
    private long gApprGrpSuppRelPk;
    private String approvalGroup;
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;

    public long getgApprGrpSuppRelPk() {
        return gApprGrpSuppRelPk;
    }

    public void setgApprGrpSuppRelPk(long gApprGrpSuppRelPk) {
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

}
