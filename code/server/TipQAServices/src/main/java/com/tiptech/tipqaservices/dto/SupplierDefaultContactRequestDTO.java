// LINT_TAG E06CC0A8070D39EC0A6B57992B898E8FE3B7FD2F48B6F75BD27F193A0302E9FC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class SupplierDefaultContactRequestDTO {
    
    private String supplier;
    private String siteCode;
    private String businessUnit;
    
    public SupplierDefaultContactRequestDTO() {
    }
    
    public SupplierDefaultContactRequestDTO(String supplier, String siteCode, String businessUnit) {
        this.supplier = supplier;
        this.siteCode = siteCode;
        this.businessUnit = businessUnit;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "SupplierDefaultContactRequestDTO{" + "supplier=" + supplier + ", siteCode=" + siteCode + ", businessUnit=" + businessUnit + '}';
    }
    
    
}
