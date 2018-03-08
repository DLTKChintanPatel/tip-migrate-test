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
    private boolean reactivateCode;
    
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
    
    public boolean isReactivateCode() {
        return reactivateCode;
    }

    public void setReactivateCode(boolean reactivateCode) {
        this.reactivateCode = reactivateCode;
    }

}
