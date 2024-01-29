// LINT_TAG AA513F60993DB2C53168BFD56177A0AEF3B84D0F8E1A5ED15E3C565E8E10A8BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author jmc
 */
public class PartStatusRequestDTO {

    private String businessUnit;
    private String hostOrganization;
    private String supplierNumber;
    private String siteCode;
    private String partNumber;
    private String srCategory;
    private boolean manageSupplierBySiteCode;

    public PartStatusRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getHostOrganization() {
        return hostOrganization;
    }

    public void setHostOrganization(String hostOrganization) {
        this.hostOrganization = hostOrganization;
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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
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
            String message = "Part Status request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier Number : " + getSupplierNumber();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
