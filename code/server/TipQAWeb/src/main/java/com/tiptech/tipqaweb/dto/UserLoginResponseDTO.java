package com.tiptech.tipqaweb.dto;

import java.util.Map;
import org.springframework.util.StringUtils;

public class UserLoginResponseDTO extends BaseDTO {

    private boolean isAuthenticated;
    private String businessUnit;
    private String masterBusinessUnit;
    private String restrictCustomer;
    private String restrictSupplier;
    private String restrictSupplierSite;
    private boolean activateSupplierBySiteCode;
    private String loginId;
    private String lastName;
    private String firstName;
    private Map securityGroupMap;
    private Map menuAccessMap;
    private Map allowDenyMap;
    

    public UserLoginResponseDTO() {
        setIsAuthenticated(false);
    }
    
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

    public boolean isIsAuthenticated() {
        return isAuthenticated;
    }

    public void setIsAuthenticated(boolean isAuthenticated) {
        this.isAuthenticated = isAuthenticated;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public Map getAllowDenyMap() {
        return allowDenyMap;
    }

    public void setAllowDenyMap(Map allowDenyMap) {
        this.allowDenyMap = allowDenyMap;
    }

    public boolean isActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }
    
}
