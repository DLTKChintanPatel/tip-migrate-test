package com.tiptech.tipqaweb.dto;

import java.util.Map;
import org.springframework.util.StringUtils;

public class UserLoginResponseDTO extends BaseDTO {

    private String businessUnit;
    private String masterBusinessUnit;
    private String restrictCustomer;
    private String restrictSupplier;
    private String restrictSupplierSite;
    private String loginId;
    private Map securityGroupMap;
    private Map menuAccessMap;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        if (StringUtils.isEmpty(businessUnit)) {
            businessUnit = null;
        }
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        if (StringUtils.isEmpty(masterBusinessUnit)) {
            masterBusinessUnit = null;
        }
        this.masterBusinessUnit = masterBusinessUnit;
    }    
    
    public String getRestrictCustomer() {
        return restrictCustomer;
    }

    public void setRestrictCustomer(String restrictCustomer) {
        if (StringUtils.isEmpty(restrictCustomer)) {
            restrictCustomer = null;
        }
        this.restrictCustomer = restrictCustomer;
    }

    public String getRestrictSupplier() {
        return restrictSupplier;
    }

    public void setRestrictSupplier(String restrictSupplier) {
        if (StringUtils.isEmpty(restrictSupplier)) {
            restrictSupplier = null;
        }
        this.restrictSupplier = restrictSupplier;
    }

    public String getRestrictSupplierSite() {
        return restrictSupplierSite;
    }

    public void setRestrictSupplierSite(String restrictSupplierSite) {
        if (StringUtils.isEmpty(restrictSupplierSite)){
            restrictSupplierSite = null;
        }
        this.restrictSupplierSite = restrictSupplierSite;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        if (StringUtils.isEmpty(loginId)) {
            loginId = null;
        }
        this.loginId = loginId;
    }
    public String getRestrictCustomer() {
        return restrictCustomer;
    }

    public void setRestrictCustomer(String restrictCustomer) {
        if (StringUtils.isEmpty(restrictCustomer)) {
            restrictCustomer = null;
        }
        this.restrictCustomer = restrictCustomer;
    }

    public String getRestrictSupplier() {
        return restrictSupplier;
    }

    public void setRestrictSupplier(String restrictSupplier) {
        if (StringUtils.isEmpty(restrictSupplier)) {
            restrictSupplier = null;
        }
        this.restrictSupplier = restrictSupplier;
    }

    public String getRestrictSupplierSite() {
        return restrictSupplierSite;
    }

    public void setRestrictSupplierSite(String restrictSupplierSite) {
        if (StringUtils.isEmpty(restrictSupplierSite)){
            restrictSupplierSite = null;
        }
        this.restrictSupplierSite = restrictSupplierSite;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        if (StringUtils.isEmpty(loginId)) {
            loginId = null;
        }
        this.loginId = loginId;
    }

    public Map getSecurityGroupMap() {
        return securityGroupMap;
    }

    public void setSecurityGroupMap(Map securityGroupMap) {
        this.securityGroupMap = securityGroupMap;
    }

    public Map getMenuAccessMap() {
        return menuAccessMap;
    }

    public void setMenuAccessMap(Map menuAccessMap) {
        this.menuAccessMap = menuAccessMap;
    }
    
}
