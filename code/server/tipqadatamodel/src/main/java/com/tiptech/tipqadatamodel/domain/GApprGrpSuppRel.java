// LINT_TAG 764050091454845D79AF020AAED9ED5CCE0192A2A2D459C9CEF3791E069D72E0
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "G_APPR_GRP_SUPP_REL")
public class GApprGrpSuppRel {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_APPR_GRP_SUPP_REL_PK")
    private long gApprGrpSuppRelPk;
    @Column(name = "APPROVAL_GROUP", nullable = false, length = 8)
    private String approvalGroup;
    @Column(name = "SUPPLIER_NUMBER", nullable = false, length = 30)
    private String supplierNumber;
    @Column(name = "SITE_CODE", length = 15)
    private String siteCode;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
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