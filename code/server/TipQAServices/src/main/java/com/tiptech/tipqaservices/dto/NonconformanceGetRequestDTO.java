// LINT_TAG E4ACBD1265512A65C0D2841296FD0AA6E3A161E6D45251FF784F4A317024DF39
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceGetRequestDTO extends BaseDTO {

    private long ncsn;
    private String ncnumber;
    private String ncType;
    private Long ncTypeRev;
    private String loginId;
    private String businessUnit;
    private boolean isNcViewOnly;
    private String siteCode;
    private String supplierNumber;
    private List<String> securityGroups;
    private boolean shouldFetchWorkCenterDescription;
    private String workOrder;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;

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

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getncnumber() {
        return ncnumber;
    }

    public void setncnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public Long getNcTypeRev() {
        return ncTypeRev;
    }

    public void setNcTypeRev(Long ncTypeRev) {
        this.ncTypeRev = ncTypeRev;
    }

    public boolean isIsNcViewOnly() {
        return isNcViewOnly;
    }

    public void setIsNcViewOnly(boolean isNcViewOnly) {
        this.isNcViewOnly = isNcViewOnly;
    }

    public List<String> getSecurityGroups() {
        return securityGroups;
    }

    public void setSecurityGroups(List<String> securityGroups) {
        this.securityGroups = securityGroups;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void setSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }

    public boolean isShouldFetchWorkCenterDescription() {
        return shouldFetchWorkCenterDescription;
    }

    public void setShouldFetchWorkCenterDescription(boolean shouldFetchWorkCenterDescription) {
        this.shouldFetchWorkCenterDescription = shouldFetchWorkCenterDescription;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public Long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(Long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }   
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLoginId() == null) {
            String message = "Nonconformance Get request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nLogin ID : " + getLoginId();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

    @Override
    public String toString() {
        return "NonconformanceGetRequestDTO{" + "ncsn=" + ncsn + ", ncnumber=" + ncnumber + ", ncTypeRev=" + ncTypeRev + ", loginId=" + loginId + ", businessUnit=" + businessUnit + ", isNcViewOnly=" + isNcViewOnly + ", siteCode=" + siteCode + ", supplierNumber=" + supplierNumber + ", securityGroups=" + securityGroups + '}';
    }

}
