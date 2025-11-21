// LINT_TAG 15F394A0C4DA2D1B3E6B3E1818EFBF0A9EF880F8782B8FA494EA4B5712A0194C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;
import java.util.Set;

/**
 *
 * @author Dhaivat
 */
public class FindAssigneeRequestDTO {

    private boolean isSearchByPerson;
    private boolean isSearchByApprGrp;
    private boolean isSearchByCommCode;
    private boolean isSearchByEndUsePartModelNumber;
    private boolean searchBySupplier;
    private boolean searchByCustomerContact;
    private String businessUnit;
    private String loginId;
    private String apprGrp;
    private String description;
    private String firstName;
    private String lastName;
    private String email;
    private String departmentNumber;
    private String commodityCode;
    private String endUsePartNum;
    private String title;
    private String buyer;
    private String planner;
    private String supervisor;
    private String supplier;
    private String siteCode;
    private boolean includeInternalContact;
    private boolean includeInactive;
    private Map<String, Set<String>> supplierSiteCodeMap;
    private boolean activateSupplierBySiteCode;

    public FindAssigneeRequestDTO() {
    }

    public FindAssigneeRequestDTO(String businessUnit, String supplier, String siteCode, Map<String,
            Set<String>> supplierSiteCodeMap, boolean activateSupplierBySiteCode) {
        this.businessUnit = businessUnit;
        this.supplier = supplier;
        this.siteCode = siteCode;
        this.supplierSiteCodeMap = supplierSiteCodeMap;
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public boolean isIsSearchByPerson() {
        return isSearchByPerson;
    }

    public void setIsSearchByPerson(boolean isSearchByPerson) {
        this.isSearchByPerson = isSearchByPerson;
    }

    public boolean isIsSearchByCommCode() {
        return isSearchByCommCode;
    }

    public void setIsSearchByCommCode(boolean isSearchByCommCode) {
        this.isSearchByCommCode = isSearchByCommCode;
    }

    public boolean isIsSearchByEndUsePartModelNumber() {
        return isSearchByEndUsePartModelNumber;
    }

    public void setIsSearchByEndUsePartModelNumber(boolean isSearchByEndUsePartModelNumber) {
        this.isSearchByEndUsePartModelNumber = isSearchByEndUsePartModelNumber;
    }

    public boolean isSearchBySupplier() {
        return searchBySupplier;
    }

    public void setSearchBySupplier(boolean searchBySupplier) {
        this.searchBySupplier = searchBySupplier;
    }

    public boolean isSearchByCustomerContact() {
        return searchByCustomerContact;
    }

    public void setSearchByCustomerContact(boolean searchByCustomerContact) {
        this.searchByCustomerContact = searchByCustomerContact;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getApprGrp() {
        return apprGrp;
    }

    public void setApprGrp(String apprGrp) {
        this.apprGrp = apprGrp;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }

    public String getCommodityCode() {
        return commodityCode;
    }

    public void setCommodityCode(String commodityCode) {
        this.commodityCode = commodityCode;
    }

    public String getEndUsePartNum() {
        return endUsePartNum;
    }

    public void setEndUsePartNum(String endUsePartNum) {
        this.endUsePartNum = endUsePartNum;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getBuyer() {
        return buyer;
    }

    public void setBuyer(String buyer) {
        this.buyer = buyer;
    }

    public String getPlanner() {
        return planner;
    }

    public void setPlanner(String planner) {
        this.planner = planner;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public boolean isIsSearchByApprGrp() {
        return isSearchByApprGrp;
    }

    public void setIsSearchByApprGrp(boolean isSearchByApprGrp) {
        this.isSearchByApprGrp = isSearchByApprGrp;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public boolean getIncludeInternalContact() {
        return includeInternalContact;
    }

    public void setIncludeInternalContact(boolean includeInternalContact) {
        this.includeInternalContact = includeInternalContact;
    }

    public boolean getIncludeInactive() {
        return includeInactive;
    }

    public void setIncludeInactive(boolean includeInactive) {
        this.includeInactive = includeInactive;
    }

    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    public boolean isActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Assignee request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "FindAssigneeRequestDTO{" + "isSearchByPerson=" + isSearchByPerson + ", isSearchByApprGrp=" + isSearchByApprGrp + ", isSearchByCommCode=" + isSearchByCommCode + ", isSearchByEndUsePartModelNumber=" + isSearchByEndUsePartModelNumber + ", businessUnit=" + businessUnit + ", loginId=" + loginId + ", apprGrp=" + apprGrp + ", description=" + description + ", firstName=" + firstName + ", lastName=" + lastName + ", email=" + email + ", departmentNumber=" + departmentNumber + ", commodityCode=" + commodityCode + ", endUsePartNum=" + endUsePartNum + ", title=" + title + ", buyer=" + buyer + ", planner=" + planner + ", supervisor=" + supervisor + '}';
    }

}
