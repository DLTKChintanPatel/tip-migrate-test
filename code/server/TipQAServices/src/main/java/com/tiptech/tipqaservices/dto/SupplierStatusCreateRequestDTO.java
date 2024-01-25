// LINT_TAG 8690B88543BF877180E03A51A1E108287294FBC6F2E483E8937B397D421E5649
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class SupplierStatusCreateRequestDTO {
     private String loginId;
     private String statusCode;
     private String statusDesc;
     private String supplierStatus;
     private String businessUnit;
     private String appliesToSupplier;
     private String appliesToPart;
     private String appliesToCommodity;
     private String pnAslStatus;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getStatusCode() {
        return statusCode;
    }

    public void setStatusCode(String statusCode) {
        this.statusCode = statusCode;
    }

    public String getStatusDesc() {
        return statusDesc;
    }

    public void setStatusDesc(String statusDesc) {
        this.statusDesc = statusDesc;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToSupplier() {
        return appliesToSupplier;
    }

    public void setAppliesToSupplier(String appliesToSupplier) {
        this.appliesToSupplier = appliesToSupplier;
    }

    public String getAppliesToPart() {
        return appliesToPart;
    }

    public void setAppliesToPart(String appliesToPart) {
        this.appliesToPart = appliesToPart;
    }

    public String getAppliesToCommodity() {
        return appliesToCommodity;
    }

    public void setAppliesToCommodity(String appliesToCommodity) {
        this.appliesToCommodity = appliesToCommodity;
    }

    public String getPnAslStatus() {
        return pnAslStatus;
    }

    public void setPnAslStatus(String pnAslStatus) {
        this.pnAslStatus = pnAslStatus;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Supplier Status Create request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
     
}
