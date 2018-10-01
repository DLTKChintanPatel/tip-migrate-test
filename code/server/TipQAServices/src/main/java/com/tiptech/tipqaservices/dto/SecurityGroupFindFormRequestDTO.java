// LINT_TAG 8EF2CF120A1D7E1B17AB5EE8DF49ED5F7B2092134C3C6BFECCCC524A4F6446AE
package com.tiptech.tipqaservices.dto;


public class SecurityGroupFindFormRequestDTO {
    private String businessUnit;
    private String securityGroup;
    private String securityDesc;

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public void setSecurityDesc(String securityDesc) {
        this.securityDesc = securityDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public String getSecurityDesc() {
        return securityDesc;
    }
}
