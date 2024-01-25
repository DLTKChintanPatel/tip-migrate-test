// LINT_TAG 4D12F6F12C5516FC1275F6BD8A7F4D37C9068F010CF041C8B69D00310F50F89E
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class CmApprovals extends DomainBase {
    private long cmApprovalsPk;
    private String cmType;
    private String groupId;
    private Long asmntOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String locateCode;
    private Date dateModified;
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