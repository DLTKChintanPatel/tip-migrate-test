// LINT_TAG 131877BB4B8EB5C7BCAE1FB8C9AFB7A69312A09222CD4FD82ED6F3BEED327439
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import java.io.Serializable;
import java.lang.reflect.Field;
import java.util.List;
import java.util.Map;
import static java.util.Objects.isNull;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Component;

/**
 *
 * @author rjw
 */
@Component(value = "ExportLicense")
@Scope(value="session", proxyMode=ScopedProxyMode.TARGET_CLASS)
public class ExportLicense implements Serializable, TipQADataModelIF {
    private String loginId;
    private String businessUnit;
    private String masterBusinessUnit;
    private Boolean activateExportControl;
    private Boolean allowProprietary;
    private Map countryCodeMap;
    private Map partNumberMap;  //If value for part number key is null that means that part is allowed to view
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
    
    @Override
    public String toString() {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" STARTS \n");
        strBuilder.append(super.toString());
        for (Field field : this.getClass().getDeclaredFields()){
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                if (!isNull(field.get(this))){
                    strBuilder.append(field.get(this).toString());
                } else {
                    strBuilder.append("null");
                }
                strBuilder.append("\n");
            } catch (IllegalArgumentException | IllegalAccessException e) {
                //do nothing since this method is only for logging
            }
        }
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }
}
