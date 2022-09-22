// LINT_TAG 8CBC1C6586476E6FC53369B3626DDD535FFCC24AB476CE8F1ED1C20B6BB1C04F
package com.tiptech.tipqadatamodel.domain;

import javax.persistence.CascadeType;
import javax.persistence.ManyToMany;
import java.util.Date;

public class GApprGroupSuppRel {
    private long gApprGroupSuppRelPk;
    @ManyToMany(cascade = CascadeType.ALL)
    private String approvalGroup;
    private String supplierNumber;
    private String siteCode;
    private String businessUnit;
    private Date dateModified;
    private String whoModified;

    public long getgApprGroupSuppRelPk() {
        return gApprGroupSuppRelPk;
    }

    public void setgApprGroupSuppRelPk(long gApprGroupSuppRelPk) {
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

}
