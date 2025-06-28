// LINT_TAG 1759BB111AD62DB5DDC658CF2DA62C5581C00C7B14CF2E73C2D284938FD0C878
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class SupplierSearchDTO {
    
    private String supplier;
    private String supplierName;
    private String siteCode;
    private String distributionGroup;
    private String srCategory;
    private String supplierType;
    private String mrpStatus;
    private String businessUnit;
    private boolean useForPrinting;
    private String destinationEmail;
    private String destByEmail;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getDistributionGroup() {
        return distributionGroup;
    }

    public void setDistributionGroup(String distributionGroup) {
        this.distributionGroup = distributionGroup;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isUseForPrinting() {
        return useForPrinting;
    }

    public void setUseForPrinting(boolean useForPrinting) {
        this.useForPrinting = useForPrinting;
    }

    public String getDestinationEmail() {
        return destinationEmail;
    }

    public void setDestinationEmail(String destinationEmail) {
        this.destinationEmail = destinationEmail;
    }

    public String getDestByEmail() {
        return destByEmail;
    }

    public void setDestByEmail(String destByEmail) {
        this.destByEmail = destByEmail;
    }
}
