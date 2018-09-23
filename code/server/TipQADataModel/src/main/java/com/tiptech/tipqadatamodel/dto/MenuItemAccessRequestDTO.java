// LINT_TAG 649E2FF804A8290EF47451E7812C55D76F1F1FDC92B6F61C4FD8CBF8E02DAC07
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class MenuItemAccessRequestDTO extends BaseRequestDTO{

    private String securityGroup;
    private String businessUnit;
    private String moduleType;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result;
        if (this.getBusinessUnit() == null || this.getModuleType() == null || this.getSecurityGroup() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : ";
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
