// LINT_TAG 1679B344DA791EBFA5F13B58319A02DFEE19DF28F67BD7D97BF0EEB567316AF4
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

    //Only required for GT Module setup
    private Long acGtsn;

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

    public long getAcGtsn() {
        return this.acGtsn;
    }

    public void setAcGtsn(long acGtsn) {
        this.acGtsn = acGtsn;
    }
}
