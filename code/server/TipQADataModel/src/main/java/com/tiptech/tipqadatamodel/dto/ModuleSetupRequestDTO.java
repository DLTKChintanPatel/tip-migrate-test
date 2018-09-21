// LINT_TAG F12C29F6351215FA78370600B3C1E597574BA50719D8295C508B308CA22BAC97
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
