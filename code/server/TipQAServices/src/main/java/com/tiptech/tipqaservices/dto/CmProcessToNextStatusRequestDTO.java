package com.tiptech.tipqaservices.dto;

public class CmProcessToNextStatusRequestDTO {
    private String loginId;
    private String businessUnit;
    private long cmsn;
    private boolean isCreateApprovalGroup;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCmsn() {
        return cmsn;
    }

    public void setCmsn(long cmsn) {
        this.cmsn = cmsn;
    }

    public boolean isCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setCreateApprovalGroup(boolean createApprovalGroup) {
        isCreateApprovalGroup = createApprovalGroup;
    }
}
