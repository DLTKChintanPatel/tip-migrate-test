// LINT_TAG 1FCFFAB1E31ECF4E841E1580FF10F6C2F834E7FAD6076C34A561AC2E1934B645
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class IpTypeBaseRequestDTO {
    private String businessUnit;
    private String typeCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getTypeCode() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() +"\nTypoeCode : " + getTypeCode();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
