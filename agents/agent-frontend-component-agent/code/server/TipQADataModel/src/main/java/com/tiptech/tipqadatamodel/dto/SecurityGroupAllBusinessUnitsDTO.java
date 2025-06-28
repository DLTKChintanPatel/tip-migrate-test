// LINT_TAG 24DA9B55FBCC6F1497D5F06F6F3C6E3CEE56FAB5C8733AD1E7CD3C4FC60596D7
package com.tiptech.tipqadatamodel.dto;

public class SecurityGroupAllBusinessUnitsDTO {
    private String businessUnit;
    private String allowAccess;
    private String securityGroup;
    private String securityDesc;

    public SecurityGroupAllBusinessUnitsDTO() {
    }
    
    public SecurityGroupAllBusinessUnitsDTO(Object[] element) {
        this.businessUnit = ((String)element[0]);
        this.allowAccess = ((String)element[1]);
        this.securityGroup = ((String)element[2]);
        this.securityDesc = ((String)element[3]);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAllowAccess() {
        return allowAccess;
    }

    public void setAllowAccess(String allowAccess) {
        this.allowAccess = allowAccess;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public String getSecurityDesc() {
        return securityDesc;
    }

    public void setSecurityDesc(String securityDesc) {
        this.securityDesc = securityDesc;
    }
    
}
