// LINT_TAG D92B24EE7F8BC55369DE73742194895848017DBF5DBBF495060AC71645D6805A
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;


public class LoginIdQueryRequestDTO {
    private String loginid;
    private String personnelId;
    private String loginidAlias;
    private String firstname;
    private String lastname;
    private String inspStampId;
    private String email;
    private String dfltBusinessUnit;
    private Date lastLoggedInDateFrom;
    private Date lastLoggedInDateTo;
    private Long failedLogins;
    private String departmentNumber;
    private String supervisorId;
    private String securityGroupId;
    private String countryCodeId;
    private String accesToBusinessUnit;
    private String supplier;
    private String siteCode;
    private String restrictAccessToCustomer;
    private String project;
    private String rStatus;

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public void setLoginidAlias(String loginidAlias) {
        this.loginidAlias = loginidAlias;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public void setDfltBusinessUnit(String dfltBusinessUnit) {
        this.dfltBusinessUnit = dfltBusinessUnit;
    }

    public void setFailedLogins(Long failedLogins) {
        this.failedLogins = failedLogins;
    }

    public void setSupervisorId(String supervisorId) {
        this.supervisorId = supervisorId;
    }

    public void setSecurityGroupId(String securityGroupId) {
        this.securityGroupId = securityGroupId;
    }

    public void setCountryCodeId(String countryCodeId) {
        this.countryCodeId = countryCodeId;
    }

    public void setAccesToBusinessUnit(String accesToBusinessUnit) {
        this.accesToBusinessUnit = accesToBusinessUnit;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public void setRestrictAccessToCustomer(String restrictAccessToCustomer) {
        this.restrictAccessToCustomer = restrictAccessToCustomer;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getLoginid() {
        return loginid;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public String getLoginidAlias() {
        return loginidAlias;
    }

    public String getFirstname() {
        return firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public String getEmail() {
        return email;
    }

    public String getDfltBusinessUnit() {
        return dfltBusinessUnit;
    }

    public Long getFailedLogins() {
        return failedLogins;
    }

    public String getSupervisorId() {
        return supervisorId;
    }

    public String getSecurityGroupId() {
        return securityGroupId;
    }

    public String getCountryCodeId() {
        return countryCodeId;
    }

    public String getAccesToBusinessUnit() {
        return accesToBusinessUnit;
    }

    public String getSupplier() {
        return supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public String getRestrictAccessToCustomer() {
        return restrictAccessToCustomer;
    }

    public String getProject() {
        return project;
    }

    public Date getLastLoggedInDateFrom() {
        return lastLoggedInDateFrom;
    }

    public void setLastLoggedInDateFrom(Date lastLoggedInDateFrom) {
        this.lastLoggedInDateFrom = lastLoggedInDateFrom;
    }

    public Date getLastLoggedInDateTo() {
        return lastLoggedInDateTo;
    }

    public void setLastLoggedInDateTo(Date lastLoggedInDateTo) {
        this.lastLoggedInDateTo = lastLoggedInDateTo;
    }

    public String getDepartmentNumber() {
        return departmentNumber;
    }

    public void setDepartmentNumber(String departmentNumber) {
        this.departmentNumber = departmentNumber;
    }
}
