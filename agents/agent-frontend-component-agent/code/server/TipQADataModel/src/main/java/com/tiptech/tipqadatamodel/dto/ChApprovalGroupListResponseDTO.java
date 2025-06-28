// LINT_TAG 7A322FEA747877F13975FBE75C5F590B250B6B5F2C076838E713C2FA8EF79836
package com.tiptech.tipqadatamodel.dto;

public class ChApprovalGroupListResponseDTO {
    private String approvalGroup;
    private String groupName;
    private String forceLoginidUse;
    private String loginid;
    private String businessUnit;

    public ChApprovalGroupListResponseDTO(Object[] element) {
        this.approvalGroup = (String) element[0];
        this.groupName = (String) element[1];
        this.forceLoginidUse = (String) element[2];
        this.businessUnit = (String) element[3];
        this.loginid = (String) element[4];
    }

    public String getApprovalGroup() {
        return approvalGroup;
    }

    public void setApprovalGroup(String approvalGroup) {
        this.approvalGroup = approvalGroup;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public String getForceLoginidUse() {
        return forceLoginidUse;
    }

    public void setForceLoginidUse(String forceLoginidUse) {
        this.forceLoginidUse = forceLoginidUse;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
