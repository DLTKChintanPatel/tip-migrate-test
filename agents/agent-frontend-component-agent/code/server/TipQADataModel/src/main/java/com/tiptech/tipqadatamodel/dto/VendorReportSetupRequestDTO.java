// LINT_TAG 4FD5EBD8D4F6384110302A13B544986A8B508D04A1E71D54AB4F9D403D5507D6
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author JC
 */
public class  VendorReportSetupRequestDTO {    
    
    private String businessUnit;
    private String siteCode;
    private String supplierNumber;
    private String rStatus;
    private boolean manageSupplierBySiteCode;

    public VendorReportSetupRequestDTO() {    
    }

    public String getBusinessUnit() {
        return this.businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierNumber() {
        return this.supplierNumber;
    }

    public void getSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }
    
    public String getSiteCode() {
        return this.siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getrStatus() {
        return this.rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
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
            String message = "Vendor Report Setup request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

}
