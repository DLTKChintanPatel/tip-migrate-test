/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

public class SupplierDashboardRequestDTO {
    private String loginId;
    private String businessUnit;
    private boolean activateSupplierBySiteCode;
    private String defaultBusinessUnitSiteCode;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public String getDefaultBusinessUnitSiteCode() {
        return defaultBusinessUnitSiteCode;
    }

    public void setDefaultBusinessUnitSiteCode(String defaultBusinessUnitSiteCode) {
        this.defaultBusinessUnitSiteCode = defaultBusinessUnitSiteCode;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Supplier Dashboard request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
