// LINT_TAG 2AB0BF374CC4B2F9203779FA28D7D187908BE6607EC02422E9971B07B035790E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormLoginIdRequestDTO extends PaginationRequestDTO {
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
