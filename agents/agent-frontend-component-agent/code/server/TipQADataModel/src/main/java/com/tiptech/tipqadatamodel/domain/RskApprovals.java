// LINT_TAG 567201673269DA98862A8F4A76670DCA0D07E41A8B449E7DAF0E8E2332DA5C86
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class RskApprovals extends DomainBase {
    private long rskApprovalsPk;
    private String rskType;
    private String groupId;
    private Long asmntOrder;
    private String businessUnit;
    private String origBusinessUnit;
    private String locateCode;
    private Date dateModified;
    private String whoModified;

    public long getRskApprovalsPk() {
        return rskApprovalsPk;
    }

    public void setRskApprovalsPk(long rskApprovalsPk) {
        this.rskApprovalsPk = rskApprovalsPk;
    }

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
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
        return rskType + '-' + businessUnit;
    }
}