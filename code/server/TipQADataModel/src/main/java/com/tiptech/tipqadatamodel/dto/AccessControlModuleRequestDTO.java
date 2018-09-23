// LINT_TAG 3C42F42152F9B3EFAEA4019360011BDE6BA0848BE4AE9CA1C6FA4BE82E49240D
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
