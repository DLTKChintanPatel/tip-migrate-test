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
public class SubtierSupplierDeleteDTO {
    private String supplierNumber;
    private String businessUnit;
    private String siteCode;
    private String delSubtierNumber;
    private String delSubtierSiteCode;

    public SubtierSupplierDeleteDTO() {}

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

    public String getDelSubtierNumber() {
        return delSubtierNumber;
    }

    public void setDelSubtierNumber(String delSubtierNumber) {
        this.delSubtierNumber = delSubtierNumber;
    }

    public String getDelSubtierSiteCode() {
        return delSubtierSiteCode;
    }

    public void setDelSubtierSiteCode(String delSubtierSiteCode) {
        this.delSubtierSiteCode = delSubtierSiteCode;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getDelSubtierNumber() == null) {
            String message = "Subtier Supplier request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nDel Subtier Number : " + getDelSubtierNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
