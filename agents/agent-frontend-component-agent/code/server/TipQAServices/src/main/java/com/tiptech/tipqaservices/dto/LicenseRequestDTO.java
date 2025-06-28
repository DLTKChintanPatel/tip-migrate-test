/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author mob
 */
public class LicenseRequestDTO extends BaseDTO {
    private String client;
    private String moduleId;
    private String loginId;
    private String businessUnit;
    private String qaVersion;
    private boolean isLogout;
    private boolean isSupplierRestricted;
    private String denyOverMaxCnt;

    public String getClient() {
        return client;
    }

    public void setClient(String client) {
        this.client = client;
    }

    public String getModuleId() {
        return moduleId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }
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

    public String getQaVersion() {
        return qaVersion;
    }

    public void setQaVersion(String qaVersion) {
        this.qaVersion = qaVersion;
    }

    public boolean getIsLogout() {
        return isLogout;
    }

    public void setIsLogout(boolean isLogout) {
        this.isLogout = isLogout;
    }

    public boolean getIsSupplierRestricted() {
        return isSupplierRestricted;
    }

    public void setIsSupplierRestricted(boolean isSupplierRestricted) {
        this.isSupplierRestricted = isSupplierRestricted;
    }

    public String getDenyOverMaxCnt() {
        return denyOverMaxCnt;
    }

    public void setDenyOverMaxCnt(String denyOverMaxCnt) {
        this.denyOverMaxCnt = denyOverMaxCnt;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "License request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
