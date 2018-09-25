// LINT_TAG 8854F6215D73F2ABF11DB3FCACE0D490BAA20708EBF947155D31AC5CB6761D6
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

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
        this.securityDesc = (StringHelper.removeSymbolsAndReplaceSpaceWithUnderScore((String)element[3]));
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
