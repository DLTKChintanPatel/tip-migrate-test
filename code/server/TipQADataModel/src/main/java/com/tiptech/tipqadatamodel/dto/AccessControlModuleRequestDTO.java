// LINT_TAG D40CAC135C8304427B33014D667638F4E74B51180225AF068DDD6E3DC3D72D2C
package com.tiptech.tipqadatamodel.dto;


public class AccessControlModuleRequestDTO {
    private String securityGroup;
    private String businessUnit;

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
