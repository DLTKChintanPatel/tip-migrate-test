
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author JC
 */
public class  VendorSurveyRequestDTO {    
    
    String businessUnit;
    String siteCode;
    String supplierNumber;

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
