/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import java.io.Serializable;
import java.util.List;
import java.util.Map;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Component;

/**
 *
 * @author rjw
 */
@Component(value = "ExportLicense")
@Scope(value="session", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class ExportLicense implements Serializable {
    private String loginId;
    private String businessUnit;
    private String masterBusinessUnit;
    private Boolean activateExportControl;
    private Boolean allowProprietary;
    private Map countryCodeMap;
    private Map partNumberMap;
    private List licenseDetails;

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

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public Boolean getActivateExportControl() {
        return activateExportControl;
    }

    public void setActivateExportControl(Boolean activateExportControl) {
        this.activateExportControl = activateExportControl;
    }

    public Boolean getAllowProprietary() {
        return allowProprietary;
    }

    public void setAllowProprietary(Boolean allowProprietary) {
        this.allowProprietary = allowProprietary;
    }

    public Map getPartNumberMap() {
        return partNumberMap;
    }

    public void setPartNumberMap(Map partNumberMap) {
        this.partNumberMap = partNumberMap;
    }

    public Map getCountryCodeMap() {
        return countryCodeMap;
    }

    public void setCountryCodeMap(Map countryCodeMap) {
        this.countryCodeMap = countryCodeMap;
    }

    public List getLicenseDetails() {
        return licenseDetails;
    }

    public void setLicenseDetails(List licenseDetails) {
        this.licenseDetails = licenseDetails;
    }
    
}
