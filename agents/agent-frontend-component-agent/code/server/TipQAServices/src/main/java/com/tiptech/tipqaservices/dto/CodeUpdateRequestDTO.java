// LINT_TAG 2520094880C244169B3D865CC19F5C3A1C3922523AA7D840B7FCE4845B2A813B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

public class CodeUpdateRequestDTO {
    
    private String code;
    private String description;
    private boolean isDescriptionChanged;
    private String businessUnit;
    private boolean doDeleteCode;
    private String loginId;
    private String allowQueryLbuCodeMaint;
    private boolean reactivating;

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIsDescriptionChanged() {
        return isDescriptionChanged;
    }

    public void setIsDescriptionChanged(boolean isDescriptionChanged) {
        this.isDescriptionChanged = isDescriptionChanged;
    }

    public boolean isDoDeleteCode() {
        return doDeleteCode;
    }

    public void setDoDeleteCode(boolean doDeleteCode) {
        this.doDeleteCode = doDeleteCode;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getAllowQueryLbuCodeMaint() {
        return allowQueryLbuCodeMaint;
    }

    public void setAllowQueryLbuCodeMaint(String AllowQueryLbuCodeMaint) {
        this.allowQueryLbuCodeMaint = AllowQueryLbuCodeMaint;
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
            String message = "Code Update request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
