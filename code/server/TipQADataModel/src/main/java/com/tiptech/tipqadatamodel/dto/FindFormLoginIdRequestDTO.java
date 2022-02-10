// LINT_TAG 400F2183979CCD6A907BAF8EF8EC650512F0A33702223F787BF37414D60CD406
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
 * @author rs
 */
public class FindFormLoginIdRequestDTO extends BaseRequestDTO{
    private String loginId;
    private String departmentNumber;
    private String firstName;
    private String lastName;
    private String inspectionStamp;
    private String countryCode;
    private String supervisor;
    private String securityGroup;
    private boolean includeMBURecord;
    private String supplier;
    private String siteCode;
    private boolean includeInternalContact;
    Map<String, Set<String>> supplierSiteCodeMap;
    public FindFormLoginIdRequestDTO() {
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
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

    public String getInspectionStamp() {
        return inspectionStamp;
    }

    public void setInspectionStamp(String inspectionStamp) {
        this.inspectionStamp = inspectionStamp;
    }

    public String getCountryCode() {
        return countryCode;
    }

    public void setCountryCode(String countryCode) {
        this.countryCode = countryCode;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public void setIncludeMBURecord(boolean includeMBURecord) {
        this.includeMBURecord = includeMBURecord;
    }

    public boolean isIncludeMBURecord() {
        return includeMBURecord;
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

    @Override
    public Map<String, Set<String>> getSupplierSiteCodeMap() {
        return supplierSiteCodeMap;
    }

    @Override
    public void setSupplierSiteCodeMap(Map<String, Set<String>> supplierSiteCodeMap) {
        this.supplierSiteCodeMap = supplierSiteCodeMap;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Find Form login id List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
