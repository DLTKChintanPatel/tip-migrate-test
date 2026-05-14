// LINT_TAG 2164FD29B81E9BC88B572B06DBE713BFBFC37396ACEAB9EC87E409686FE5202E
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
@Table(name = "G_APPR_GRP_SUPP_REL_AUDIT")
public class GApprGrpSuppRelAudit {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "G_APPR_GRP_SUPP_REL_AUDIT_PK")
    private Long gApprGrpSuppRelAuditPk;
    @Column(name = "G_APPR_GRP_SUPP_REL_PK", nullable = false)
    private Long gApprGrpSuppRelPk;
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
    @Column(name = "RECORD_STATUS", length = 10)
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