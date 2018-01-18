/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.AmType;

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
    
}
