// LINT_TAG E3D23AA18996D1A0A3A75CEE8A26047459E009D88C6C611303E51BDC5B3FCEBE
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
