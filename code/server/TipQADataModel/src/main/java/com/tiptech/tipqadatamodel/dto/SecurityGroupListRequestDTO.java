// LINT_TAG 78B7B652C448C42C9E98B5383B4C03756E88CFB1869AD7273288EBB980F1EE9D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class SecurityGroupListRequestDTO extends BaseRequestDTO{
    
    private String businessUnit;
    
    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result;
        if (this.getBusinessUnit() == null) {
            String message = "Query request expects a value for the following : \nReceived the values :\nConditions : ";
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
