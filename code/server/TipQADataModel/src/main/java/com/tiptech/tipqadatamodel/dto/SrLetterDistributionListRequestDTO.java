// LINT_TAG 8F311A86A362A3A77A10091A338D416124E1F3C1ABEF064FBCEAEC61D594E117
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
    private boolean allowMaxRecordsLimit;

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

    public boolean isAllowMaxRecordsLimit() {
        return allowMaxRecordsLimit;
    }

    public void setAllowMaxRecordsLimit(boolean allowMaxRecordsLimit) {
        this.allowMaxRecordsLimit = allowMaxRecordsLimit;
    }
}
