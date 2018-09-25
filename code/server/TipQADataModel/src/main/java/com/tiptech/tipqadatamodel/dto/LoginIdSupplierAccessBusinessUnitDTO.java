// LINT_TAG CBD1E70F677275E69AF47D19EBF45E2DD8AC3207EDFC57B79A1EE21517F54D16
package com.tiptech.tipqadatamodel.dto;

public class LoginIdSupplierAccessBusinessUnitDTO {
    private String businessUnit;
    private String allowBuAccess;
    private String loginid;
    private String supplier;
    private String supplierName;
    private String siteCode;

    public LoginIdSupplierAccessBusinessUnitDTO() {}

    public LoginIdSupplierAccessBusinessUnitDTO(Object[] queryResult) {
        this.businessUnit = (String) queryResult[0];
        this.allowBuAccess = (String) queryResult[1];
        this.loginid = (String) queryResult[1];
        this.supplier = (String) queryResult[1];
        this.supplierName = (String) queryResult[1];
        this.siteCode = (String) queryResult[1];
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAllowBuAccess() {
        return allowBuAccess;
    }

    public void setAllowBuAccess(String allowBuAccess) {
        this.allowBuAccess = allowBuAccess;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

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
}
