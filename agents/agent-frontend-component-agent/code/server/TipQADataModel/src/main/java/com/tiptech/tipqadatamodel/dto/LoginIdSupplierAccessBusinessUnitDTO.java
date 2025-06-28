// LINT_TAG 61304F3A1A853BE3C790587092A2289DC723AD30D92B98CF543AED9EBEE1EE20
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
        this.loginid = (String) queryResult[2];
        this.supplier = (String) queryResult[3];
        this.supplierName = (String) queryResult[4];
        this.siteCode = (String) queryResult[5];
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
