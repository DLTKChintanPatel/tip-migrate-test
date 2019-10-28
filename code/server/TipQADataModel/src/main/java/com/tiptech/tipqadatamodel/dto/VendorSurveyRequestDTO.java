// LINT_TAG 90121B0201864920C7DEE8A734EA3BD0A0BA79C5AB51A20EE4B8AB91A45D32F2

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
        if (this.getBusinessUnit() == null || this.getSiteCode() == null || this.getSupplierNumber() == null) {
            String message = "Vendor Survey request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier Number : " + getSupplierNumber();
                    //+ ":\nSite Code : " + getSiteCode();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
