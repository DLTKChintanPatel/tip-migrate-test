// LINT_TAG 4D12F6F12C5516FC1275F6BD8A7F4D37C9068F010CF041C8B69D00310F50F89E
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
@Table(name = "CM_APPROVALS")
public class CmApprovals extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_APPROVALS_PK")
    private long cmApprovalsPk;
    @Column(name = "CM_TYPE", nullable = false, length = 4)
    private String cmType;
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

    public long getCmApprovalsPk() {
        return cmApprovalsPk;
    }

    public void setCmApprovalsPk(long cmApprovalsPk) {
        this.cmApprovalsPk = cmApprovalsPk;
    }

    public String getCmType() {
        return cmType;
    }

    public void setCmType(String cmType) {
        this.cmType = cmType;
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
        return cmType + '-' + businessUnit;
    }
}