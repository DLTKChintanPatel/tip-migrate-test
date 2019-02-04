// LINT_TAG 5E049046E560102487F1968DD4784CC34B7203AF0F39DFB6ACBFCB22EB353C42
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
