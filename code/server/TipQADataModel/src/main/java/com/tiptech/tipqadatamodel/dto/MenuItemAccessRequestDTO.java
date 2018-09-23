// LINT_TAG 9F96ACE569EB700750780ADE5D20E340237EC1DBC3E9CB5668270F1B36E1E790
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
