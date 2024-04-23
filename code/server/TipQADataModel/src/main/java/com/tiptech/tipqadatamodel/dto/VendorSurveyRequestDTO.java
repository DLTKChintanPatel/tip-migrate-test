// LINT_TAG 883F0A024E590A76464F0DAEF1F9AD58602F41FCED74AEC5C55F57392EAACA89

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author JC
 */
public class  VendorSurveyRequestDTO {
    
    private String businessUnit;
    private String siteCode;
    private String supplierNumber;
    private boolean manageSupplierBySiteCode;
    private String defaultBusinessUnitSiteCode;

    public VendorSurveyRequestDTO() {    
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

    public void getSupplierNumber(String supplierNumber) {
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

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSupplierNumber() == null) {
            String message = "Vendor Survey request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier Number : " + getSupplierNumber();
                    //+ ":\nSite Code : " + getSiteCode();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
