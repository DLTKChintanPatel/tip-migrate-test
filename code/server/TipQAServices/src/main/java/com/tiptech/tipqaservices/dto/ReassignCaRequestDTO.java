// LINT_TAG E9FD321BE26D140E98A440612C66B7170DF1B3E76B5886780BDC1FF9659FECD2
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
public class ReassignCaRequestDTO {
    private String businessUnit;
    private String supplierNumber;
    private Long casn;
    private String reassignComntText;
    private String newCaWhoResp;
    private boolean isSupplier;
    private String ccLoginId;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public Long getCasn() {
        return casn;
    }

    public void setCasn(Long casn) {
        this.casn = casn;
    }

    public String getReassignComntText() {
        return reassignComntText;
    }

    public void setReassignComntText(String reassignComntText) {
        this.reassignComntText = reassignComntText;
    }

    public String getNewCaWhoResp() {
        return newCaWhoResp;
    }

    public void setNewCaWhoResp(String newCaWhoResp) {
        this.newCaWhoResp = newCaWhoResp;
    }

    public boolean isIsSupplier() {
        return isSupplier;
    }

    public void setIsSupplier(boolean isSupplier) {
        this.isSupplier = isSupplier;
    }

    public String getCcLoginId() {
        return ccLoginId;
    }

    public void setCcLoginId(String ccLoginId) {
        this.ccLoginId = ccLoginId;
    }
    
    
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Reassign CA request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
