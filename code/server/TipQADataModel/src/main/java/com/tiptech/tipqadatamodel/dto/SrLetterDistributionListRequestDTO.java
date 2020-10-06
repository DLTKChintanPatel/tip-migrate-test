// LINT_TAG 1FB2E1B9133159EAF2A695D604D7FF82E8D49CCFCE56D63D4DA70F5CD950D951
package com.tiptech.tipqadatamodel.dto;

public class SrLetterDistributionListRequestDTO {
    private String distributionName;
    private String distributionDesc;
    private String businessUnit;
    private String rStatus;
    private String supplier;
    private String supplierType;
    private String printGroup;
    private String mrpStatus;
    private String srCategory;
    private String automateDistribution;

    public String getDistributionName() {
        return distributionName;
    }

    public void setDistributionName(String distributionName) {
        this.distributionName = distributionName;
    }

    public String getDistributionDesc() {
        return distributionDesc;
    }

    public void setDistributionDesc(String distributionDesc) {
        this.distributionDesc = distributionDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierType() {
        return supplierType;
    }

    public void setSupplierType(String supplierType) {
        this.supplierType = supplierType;
    }

    public String getPrintGroup() {
        return printGroup;
    }

    public void setPrintGroup(String printGroup) {
        this.printGroup = printGroup;
    }

    public String getMrpStatus() {
        return mrpStatus;
    }

    public void setMrpStatus(String mrpStatus) {
        this.mrpStatus = mrpStatus;
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
    }

    public String getAutomateDistribution() {
        return automateDistribution;
    }

    public void setAutomateDistribution(String automateDistribution) {
        this.automateDistribution = automateDistribution;
    }
}
