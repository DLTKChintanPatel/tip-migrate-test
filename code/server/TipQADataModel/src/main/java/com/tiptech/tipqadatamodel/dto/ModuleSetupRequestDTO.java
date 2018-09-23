// LINT_TAG 546329AEDFCDA703F69C2885BBF4579A500F1CF8D23B189F1ADC4D93EE1A5698
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class ModuleSetupRequestDTO {
    private String securityGroup;
    private String businessUnit;
    private String moduleType;

    public ModuleSetupRequestDTO() {
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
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
