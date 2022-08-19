// LINT_TAG 21B355D80A8E19B78E4B6FBB544E5FC75AB96E8CB3EC01DD7E197BC62A2FFB1E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.UserTimeZoneInfo;
import com.tiptech.tipqadatamodel.dto.AcSecurityGroupDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.APPLICATION_ID;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.context.annotation.ScopedProxyMode;
import org.springframework.stereotype.Component;

import java.io.Serializable;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 *
 * @author lgh
 */
@Component(value = "UserInfo")
@Scope(value = "session", proxyMode = ScopedProxyMode.TARGET_CLASS)
public class UserInfo implements Serializable {

    @Autowired
    private UserTimeZoneInfo timeZoneInfo;

    private boolean isAuthenticated;
    private String businessUnit;
    private String masterBusinessUnit;
    private String restrictCustomer;
    private String restrictSupplier;
    private String restrictSupplierSite;
    private boolean activateSupplierBySiteCode;
    private String defaultSiteCode;
    private String loginId;
    private String lastName;
    private String firstName;
    private List securityGroups;
    private String primarySecurityGroup;
    private Map menuAccessMap;
    private Map allowDenyMap;
    private String deptResp;
    private AcSecurityGroupDTO consolidatedSecurityGroup;
    private List suppliers;
    private boolean supplierLogin;
    private Map<String, Set<String>> siteCodesBySupplierNum;
    private byte[] reportHeaderImage;
    private APPLICATION_ID applicationId;

    private boolean samlUser;

    final static Logger logger = LogManager.getLogger(UserInfo.class);

    public boolean isIsAuthenticated() {
        return isAuthenticated;
    }

    public void setIsAuthenticated(boolean isAuthenticated) {
        this.isAuthenticated = isAuthenticated;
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

    public String getRestrictCustomer() {
        return restrictCustomer;
    }

    public void setRestrictCustomer(String restrictCustomer) {
        this.restrictCustomer = restrictCustomer;
    }

    public String getRestrictSupplier() {
        return restrictSupplier;
    }

    public void setRestrictSupplier(String restrictSupplier) {
        this.restrictSupplier = restrictSupplier;
    }

    public String getRestrictSupplierSite() {
        return restrictSupplierSite;
    }

    public void setRestrictSupplierSite(String restrictSupplierSite) {
        this.restrictSupplierSite = restrictSupplierSite;
    }

    public boolean isActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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

    public List getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List securityGroups) {
        this.securityGroups = securityGroups;
    }

    public Map getMenuAccessMap() {
        return menuAccessMap;
    }

    public void setMenuAccessMap(Map menuAccessMap) {
        this.menuAccessMap = menuAccessMap;
    }

    public Map getAllowDenyMap() {
        return allowDenyMap;
    }

    public void setAllowDenyMap(Map allowDenyMap) {
        this.allowDenyMap = allowDenyMap;
    }

    public String getDeptResp() {
        return deptResp;
    }

    public void setDeptResp(String deptResp) {
        this.deptResp = deptResp;
    }

    public AcSecurityGroupDTO getConsolidatedSecurityGroup() {
        return consolidatedSecurityGroup;
    }

    public void setConsolidatedSecurityGroup(AcSecurityGroupDTO consolidatedSecurityGroup) {
        this.consolidatedSecurityGroup = consolidatedSecurityGroup;
    }

    public List getSuppliers() {
        return suppliers;
    }

    public void setSuppliers(List suppliers) {
        this.suppliers = suppliers;
    }

    public boolean isSupplierLogin() {
        return supplierLogin;
    }

    public void setIsSupplierLogin(boolean isSupplierLogin) {
        this.supplierLogin = isSupplierLogin;
    }

    public void setSupplierLogin(boolean supplierLogin) {
        this.supplierLogin = supplierLogin;
    }

    public Map<String, Set<String>> getSiteCodesBySupplierNum() {
        return siteCodesBySupplierNum;
    }

    public void setSiteCodesBySupplierNum(Map<String, Set<String>> siteCodesBySupplierNum) {
        this.siteCodesBySupplierNum = siteCodesBySupplierNum;
    }

    public byte[] getReportHeaderImage() {
        return reportHeaderImage;
    }

    public void setReportHeaderImage(byte[] reportHeaderImage) {
        this.reportHeaderImage = reportHeaderImage;
    }

    public String getDefaultSiteCode() {
        return defaultSiteCode;
    }

    public void setDefaultSiteCode(String defaultSiteCode) {
        this.defaultSiteCode = defaultSiteCode;
    }

    public UserTimeZoneInfo getTimeZoneInfo() {
        return timeZoneInfo;
    }

    public void setTimeZoneInfo(UserTimeZoneInfo timeZoneInfo) {
        this.timeZoneInfo = timeZoneInfo;
    }

    public boolean isSamlUser() {
        return samlUser;
    }

    public void setSamlUser(boolean samlUser) {
        this.samlUser = samlUser;
    }

    @Override
    public String toString() {
        return "UserInfo{" + "isAuthenticated=" + isAuthenticated + ", businessUnit=" + businessUnit + ", masterBusinessUnit=" + masterBusinessUnit + ", restrictCustomer=" + restrictCustomer + ", restrictSupplier=" + restrictSupplier + ", restrictSupplierSite=" + restrictSupplierSite + ", activateSupplierBySiteCode=" + activateSupplierBySiteCode + ", loginId=" + loginId + ", lastName=" + lastName + ", firstName=" + firstName + ", securityGroups=" + securityGroups + ", menuAccessMap=" + ", allowDenyMap=" + ", deptResp=" + deptResp + ", consolidatedSecurityGroup=" + ", suppliers=" + suppliers + '}';
    }

    public APPLICATION_ID getApplicationId() {
        return this.applicationId;
    }

    public void setApplicationId(APPLICATION_ID applicationId) {
        this.applicationId = applicationId;
    }

    public String getPrimarySecurityGroup() {
        return primarySecurityGroup;
    }

    public void setPrimarySecurityGroup(String primarySecurityGroup) {
        this.primarySecurityGroup = primarySecurityGroup;
    }
}
