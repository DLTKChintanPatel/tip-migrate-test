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
    
}
