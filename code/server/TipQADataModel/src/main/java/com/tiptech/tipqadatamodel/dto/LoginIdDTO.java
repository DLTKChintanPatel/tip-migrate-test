// LINT_TAG FFB9B0C9D6295232392AF1A3EAA87FEC19D377C99341C5A962CB38575D81C7CD
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class LoginIdDTO {
    private long acIdsPk;
    private String loginid;
    private String businessUnit;
    private String firstname;
    private String lastname;
    private String dfltBusinessUnit;
    private String departmentNum;
    private String supervisor;
    private String inspStampId;
    private String restrictAccessToCustomer;
    private String customerName;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date lastLoggedInDate;
    private long failedLogins;
    private boolean forceChangeNextLogin;
    private String partBuyer;
    private String partPlanner;
    private String loginidAlias;
    private String personnelId;
    private String workShift;
    private String showPartCost;
    private String printPartCost;
    private String RStatus;
    private String allowBuAccess;
    private String compositeKey;

    public LoginIdDTO() {}
    public LoginIdDTO(Object[] element) {
        this.acIdsPk = ((Number)element[0]).longValue();
        this.loginid = (String)element[1];
        this.businessUnit = (String)element[2];
        this.firstname = (String)element[3];
        this.lastname = (String)element[4];
        this.dfltBusinessUnit = (String)element[5];
        this.departmentNum = (String)element[6];
        this.supervisor = (String)element[7];
        this.inspStampId = (String)element[8];
        this.restrictAccessToCustomer = (String)element[9];
        this.customerName = (String)element[10];
        this.lastLoggedInDate = (Date)element[11];
        this.failedLogins = ((Number)element[12]).longValue();
        String strForceChangeNextLogin = (String)element[13];
        if(strForceChangeNextLogin != null && "T".equals(strForceChangeNextLogin)) {
            this.forceChangeNextLogin = true;
        }
        this.partBuyer = (String)element[14];
        this.partPlanner = (String)element[15];
        this.loginidAlias = (String)element[16];
        this.personnelId = (String)element[17];
        this.workShift = (String)element[18];
        this.showPartCost = (String)element[19];
        this.printPartCost = (String)element[20];
        this.RStatus = (String)element[21];
        if (element.length > 22) {
            this.compositeKey = (String)element[22];
        }
    }

    public void setAcIdsPk(long acIdsPk) {
        this.acIdsPk = acIdsPk;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public void setDfltBusinessUnit(String dfltBusinessUnit) {
        this.dfltBusinessUnit = dfltBusinessUnit;
    }

    public void setDepartmentNum(String departmentNum) {
        this.departmentNum = departmentNum;
    }

    public void setSupervisor(String supervisor) {
        this.supervisor = supervisor;
    }

    public void setInspStampId(String inspStampId) {
        this.inspStampId = inspStampId;
    }

    public void setRestrictAccessToCustomer(String restrictAccessToCustomer) {
        this.restrictAccessToCustomer = restrictAccessToCustomer;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public void setLastLoggedInDate(Date lastLoggedInDate) {
        this.lastLoggedInDate = lastLoggedInDate;
    }

    public void setFailedLogins(long failedLogins) {
        this.failedLogins = failedLogins;
    }

    public void setForceChangeNextLogin(boolean forceChangeNextLogin) {
        this.forceChangeNextLogin = forceChangeNextLogin;
    }

    public void setPartBuyer(String partBuyer) {
        this.partBuyer = partBuyer;
    }

    public void setPartPlanner(String partPlanner) {
        this.partPlanner = partPlanner;
    }

    public void setLoginidAlias(String loginidAlias) {
        this.loginidAlias = loginidAlias;
    }

    public void setPersonnelId(String personnelId) {
        this.personnelId = personnelId;
    }

    public void setWorkShift(String workShift) {
        this.workShift = workShift;
    }

    public long getAcIdsPk() {
        return acIdsPk;
    }

    public String getLoginid() {
        return loginid;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getFirstname() {
        return firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public String getDfltBusinessUnit() {
        return dfltBusinessUnit;
    }

    public String getDepartmentNum() {
        return departmentNum;
    }

    public String getSupervisor() {
        return supervisor;
    }

    public String getInspStampId() {
        return inspStampId;
    }

    public String getRestrictAccessToCustomer() {
        return restrictAccessToCustomer;
    }

    public String getCustomerName() {
        return customerName;
    }

    public Date getLastLoggedInDate() {
        return lastLoggedInDate;
    }

    public long getFailedLogins() {
        return failedLogins;
    }

    public boolean isForceChangeNextLogin() {
        return forceChangeNextLogin;
    }

    public String getPartBuyer() {
        return partBuyer;
    }

    public String getPartPlanner() {
        return partPlanner;
    }

    public String getLoginidAlias() {
        return loginidAlias;
    }

    public String getPersonnelId() {
        return personnelId;
    }

    public String getWorkShift() {
        return workShift;
    }
    
    public String getShowPartCost() {
        return showPartCost;
    }

    public void setShowPartCost(String showPartCost) {
        this.showPartCost = showPartCost;
    }

    public String getPrintPartCost() {
        return printPartCost;
    }

    public void setPrintPartCost(String printPartCost) {
        this.printPartCost = printPartCost;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getRStatus() {
        return RStatus;
    }

    public String getAllowBuAccess() {
        return allowBuAccess;
    }

    public void setAllowBuAccess(String allowBuAccess) {
        this.allowBuAccess = allowBuAccess;
    }

    public String getCompositeKey() {
        return compositeKey;
    }

    public void setCompositeKey(String compositeKey) {
        this.compositeKey = compositeKey;
    }
}
