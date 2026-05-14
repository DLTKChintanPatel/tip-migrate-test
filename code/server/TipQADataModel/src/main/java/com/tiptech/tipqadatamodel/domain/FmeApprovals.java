// LINT_TAG CF7DB6598C5A0A125C557D17E37F4A0622FC70DD4BA988EBA32EC13EB4ACFA8D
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
@Table(name = "FME_APPROVALS")
public class FmeApprovals extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_APPROVALS_PK")
    private long fmeApprovalsPk;
    @Column(name = "FME_TYPE", nullable = false, length = 2)
    private String fmeType;
    @Column(name = "GROUP_ID", nullable = false, length = 8)
    private String groupId;
    @Column(name = "ASMNT_ORDER")
    private Long asmntOrder;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "ORIG_BUSINESS_UNIT", nullable = false, length = 3)
    private String origBusinessUnit;
    @Column(name = "LOCATE_CODE", length = 60)
    private String locateCode;
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;

    public long getFmeApprovalsPk() {
        return fmeApprovalsPk;
    }

    public void setFmeApprovalsPk(long fmeApprovalsPk) {
        this.fmeApprovalsPk = fmeApprovalsPk;
    }

    public String getFmeType() {
        return fmeType;
    }

    public void setFmeType(String fmeType) {
        this.fmeType = fmeType;
    }

    public String getGroupId() {
        return groupId;
    }

    public void setGroupId(String groupId) {
        this.groupId = groupId;
    }

    public Long getAsmntOrder() {
        return asmntOrder;
    }

    public void setAsmntOrder(Long asmntOrder) {
        this.asmntOrder = asmntOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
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

    public String getParentRecordBusinessUnitKey() {
        return fmeType + '-' + businessUnit;
    }
}