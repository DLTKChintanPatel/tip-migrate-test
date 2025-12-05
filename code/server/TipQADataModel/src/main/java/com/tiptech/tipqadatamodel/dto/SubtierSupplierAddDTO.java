/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author pkk
 */
public class SubtierSupplierAddDTO {
    
    private String supplierNumber;
    private String businessUnit;
    private String siteCode;
    private String newSubtierNumber;
    private String newSubtierSiteCode;

    public SubtierSupplierAddDTO() {}

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getNewSubtierNumber() {
        return newSubtierNumber;
    }

    public void setNewSubtierNumber(String newSubtierNumber) {
        this.newSubtierNumber = newSubtierNumber;
    }

    public String getNewSubtierSiteCode() {
        return newSubtierSiteCode;
    }

    public void setNewSubtierSiteCode(String newSubtierSiteCode) {
        this.newSubtierSiteCode = newSubtierSiteCode;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getNewSubtierNumber() == null) {
            String message = "Subtier Supplier Add request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNew Subtier Number : " + getNewSubtierNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
