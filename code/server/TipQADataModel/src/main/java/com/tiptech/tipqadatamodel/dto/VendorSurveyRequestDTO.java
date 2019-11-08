// LINT_TAG 33DB4B05F7AF9E6D736B07B5A79E7C446F63E4BF588C5675A0BD3CA8B5574C3A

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
