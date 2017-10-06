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

    VendorReportSetupRequestDTO() {    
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

}
