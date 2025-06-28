// LINT_TAG E4602C9EB7C75A05F40DED3E807C4260034719B95D1A5F69EF9B5D30721E14BE
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;


public class SupplierStatusCodeUpdateRequestDTO {
    
    private String loginId;
    private String supplierStatus;
    private String statusDesc;
    private String businessUnit;
    private String appliesToSupplier;
    private String appliesToPart;
    private String appliesToCommodity;
    private String pnAslStatus;
    private boolean isCodeDeleting;
    private boolean isDescriptionUpdating;
    private boolean isAppliesToSupplierUpdating;
    private boolean isAppliesToPartUpdating;
    private boolean isAppliesToCommodityUpdating;
    private boolean isPnAslStatusUpdating;
    private String allowQueryLbuCodeMaint;
    private boolean reactivating;
    
    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getStatusDesc() {
        return statusDesc;
    }

    public void setStatusDesc(String statusDesc) {
        this.statusDesc = statusDesc;
    }

    public String getSupplierStatus() {
        return supplierStatus;
    }

    public void setSupplierStatus(String supplierStatus) {
        this.supplierStatus = supplierStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToSupplier() {
        return appliesToSupplier;
    }

    public void setAppliesToSupplier(String appliesToSupplier) {
        this.appliesToSupplier = appliesToSupplier;
    }

    public String getAppliesToPart() {
        return appliesToPart;
    }

    public void setAppliesToPart(String appliesToPart) {
        this.appliesToPart = appliesToPart;
    }

    public String getAppliesToCommodity() {
        return appliesToCommodity;
    }

    public void setAppliesToCommodity(String appliesToCommodity) {
        this.appliesToCommodity = appliesToCommodity;
    }

    public boolean isIsCodeDeleting() {
        return isCodeDeleting;
    }

    public void setIsCodeDeleting(boolean isCodeDeleting) {
        this.isCodeDeleting = isCodeDeleting;
    }

    public boolean isIsDescriptionUpdating() {
        return isDescriptionUpdating;
    }

    public void setIsDescriptionUpdating(boolean isDescriptionUpdating) {
        this.isDescriptionUpdating = isDescriptionUpdating;
    }

    public boolean isIsAppliesToSupplierUpdating() {
        return isAppliesToSupplierUpdating;
    }

    public void setIsAppliesToSupplierUpdating(boolean isAppliesToSupplierUpdating) {
        this.isAppliesToSupplierUpdating = isAppliesToSupplierUpdating;
    }

    public boolean isIsAppliesToPartUpdating() {
        return isAppliesToPartUpdating;
    }

    public void setIsAppliesToPartUpdating(boolean isAppliesToPartUpdating) {
        this.isAppliesToPartUpdating = isAppliesToPartUpdating;
    }

    public boolean isIsAppliesToCommodityUpdating() {
        return isAppliesToCommodityUpdating;
    }

    public void setIsAppliesToCommodityUpdating(boolean isAppliesToCommodityUpdating) {
        this.isAppliesToCommodityUpdating = isAppliesToCommodityUpdating;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String allowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = allowQueryLbuCodeMaint;
    }

    public String getPnAslStatus() {
        return pnAslStatus;
    }

    public boolean isIsPnAslStatusUpdating() {
        return isPnAslStatusUpdating;
    }

    public void setPnAslStatus(String pnAslStatus) {
        this.pnAslStatus = pnAslStatus;
    }

    public void setIsPnAslStatusUpdating(boolean isPnAslStatusUpdating) {
        this.isPnAslStatusUpdating = isPnAslStatusUpdating;
    }

    public boolean isReactivating() {
        return reactivating;
    }

    public void setReactivating(boolean reactivating) {
        this.reactivating = reactivating;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Supplier Status Code Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
    
}
