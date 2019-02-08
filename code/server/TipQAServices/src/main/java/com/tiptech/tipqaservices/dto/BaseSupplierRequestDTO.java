// LINT_TAG FE1A8DA64236C373C5D16C5A0E5D608D5CEC49DBEAFC7F0604C69379D926F364
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

public class BaseSupplierRequestDTO {

    private String loginId;
    private String businessUnit;
    private String masterBusinessUnit;
    private String supplierNumber;
    private String siteCode;
    private boolean manageSupplierBySiteCode;
    private String defaultBusinessUnitSiteCode;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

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

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public boolean isManageSupplierBySiteCode() {
        return manageSupplierBySiteCode;
    }

    public void setManageSupplierBySiteCode(boolean manageSupplierBySiteCode) {
        this.manageSupplierBySiteCode = manageSupplierBySiteCode;
    }

    public String getDefaultBusinessUnitSiteCode() {
        return defaultBusinessUnitSiteCode;
    }

    public void setDefaultBusinessUnitSiteCode(String defaultBusinessUnitSiteCode) {
        this.defaultBusinessUnitSiteCode = defaultBusinessUnitSiteCode;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSupplierNumber() == null) {
            String message = "Base Supplier request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "BaseSupplierRequestDTO{" + "loginId=" + loginId + ", businessUnit=" + businessUnit + ", masterBusinessUnit=" + masterBusinessUnit + ", supplierNumber=" + supplierNumber + ", siteCode=" + siteCode + ", manageSupplierBySiteCode=" + manageSupplierBySiteCode + ", defaultBusinessUnitSiteCode=" + defaultBusinessUnitSiteCode + '}';
    }
    
}
