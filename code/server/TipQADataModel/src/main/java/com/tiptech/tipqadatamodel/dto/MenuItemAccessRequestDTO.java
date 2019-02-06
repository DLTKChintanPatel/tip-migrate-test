// LINT_TAG 66B0F9FFE4B532CA220B662755A3AFC14DAF05A016BCC34A4A2691BC446F38F0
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
