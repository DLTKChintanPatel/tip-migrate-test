/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author lgh
 */
public class NonconformanceGetRequestDTO extends BaseDTO {
    private long ncsn;
    private String ncnumber; 
    private String loginId;
    private String businessUnit;
    private Boolean lockRecord;  //Don't lock after retreiving the record.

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

    public Boolean getLockRecord() {
        return lockRecord;
    }

    public void setLockRecord(Boolean lockRecord) {
        this.lockRecord = lockRecord;
    }

}
