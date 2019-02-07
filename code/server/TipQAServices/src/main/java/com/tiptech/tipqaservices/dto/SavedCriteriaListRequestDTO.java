// LINT_TAG 58D23187146BD525C5B154B12650D4F90D7CC9539910165DE3547F96AE7A0C87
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
public class SavedCriteriaListRequestDTO {
    
    private long amSn;
    private String businessUnit;
    private String auditTypeCode;
    private String loginId;
    private boolean lockRecord;
    private long auditTypeRev;
            
    public long getAmSn() {
        return amSn;
    }

    public void setAmSn(long amSn) {
        this.amSn = amSn;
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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
    
    public long getAuditTypeRev() {
        return auditTypeRev;
    }

    public void setAuditTypeRev(long auditTypeRev) {
        this.auditTypeRev = auditTypeRev;
    }


    public boolean isLockRecord() {
        return lockRecord;
    }

    public void setLockRecord(boolean lockRecord) {
        this.lockRecord = lockRecord;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {//if (this.getBusinessUnit() == null) {
            String message = "Saved Criteria List request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
        return "SavedCriteriaListRequestDTO{" + "amSn=" + amSn + ", businessUnit=" + businessUnit + ", auditTypeCode=" + auditTypeCode + ", loginId=" + loginId + ", lockRecord=" + lockRecord + ", auditTypeRev=" + auditTypeRev + '}';
    }
    
    
    
}
