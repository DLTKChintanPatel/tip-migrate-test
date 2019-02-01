// LINT_TAG 63B6F47FC029E6AA0818CD13FD1BE877B5A5FEF51CBFAD6C9AAED00C2401C74A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author lgh
 */
public class NonconformanceGetRequestDTO extends BaseDTO {

    private long ncsn;
    private String ncnumber;
    private Long ncTypeRev;
    private String loginId;
    private String businessUnit;
    private boolean isNcViewOnly;
    private String siteCode;
    private String supplierNumber;
    private List<String> securityGroups;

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

    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getLoginId() == null || (this.getNcsn() == 0 && StringHelper.isNullorEmpty(this.getncnumber())) ) {
            String message = "Nonconformance Get request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nNcsn : " + getNcsn() + " or "+"Nc Number : "+this.getncnumber()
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
