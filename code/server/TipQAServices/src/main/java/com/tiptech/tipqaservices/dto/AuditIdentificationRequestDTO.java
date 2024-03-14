// LINT_TAG 5D8CB15373C18CBD769C5232B4B5B9EAA46372599CA5D549BEBD4653ECD16B98
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class AuditIdentificationRequestDTO {
    
    long amSn;
    long auditTypeRev;
    String loginId;
    String businessUnit;
    String auditTypeCode;
    boolean lockRecord;
    
    public long getAmSn() {
        return amSn;
    }

    public void setAmSn(long amSn) {
        this.amSn = amSn;
    }

    public long getAuditTypeRev() {
        return auditTypeRev;
    }

    public void setAuditTypeRev(long auditTypeRev) {
        this.auditTypeRev = auditTypeRev;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuditTypeCode() {
        return auditTypeCode;
    }

    public void setAuditTypeCode(String auditTypeCode) {
        this.auditTypeCode = auditTypeCode;
    }

    public boolean isLockRecord() {
        return lockRecord;
    }

    public void setLockRecord(boolean lockRecord) {
        this.lockRecord = lockRecord;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Audit Identification request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "AuditIdentificationRequestDTO{" + "amSn=" + amSn + ", auditTypeRev=" + auditTypeRev + ", loginId=" + loginId + ", businessUnit=" + businessUnit + ", auditTypeCode=" + auditTypeCode + ", lockRecord=" + lockRecord + '}';
    }
	
    
}
