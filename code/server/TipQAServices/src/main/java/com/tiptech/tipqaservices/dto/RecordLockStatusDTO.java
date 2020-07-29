// LINT_TAG 751F71BF5D3ECDB37F54BD89A9B1C2AD6205A9BAE9D85BA6DCB889EDC93EB36E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;


public class RecordLockStatusDTO extends BaseDTO {

    private long lockSn;
    private String moduleCode;
    private String lockedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateLocked;
    private String lockedByName;
    private boolean isLocked;
    private String lockValue;
    private String lockedInOtherSession;

    public RecordLockStatusDTO() {
        
    }

    public RecordLockStatusDTO(long lockSn, String moduleCode, String lockedBy, Date dateLocked, String lockedByName, boolean isLocked) {
        this.lockSn = lockSn;
        this.moduleCode = moduleCode;
        this.lockedBy = lockedBy;
        this.dateLocked = dateLocked;
        this.lockedByName = lockedByName;
        this.isLocked = isLocked;
    }

    public RecordLockStatusDTO(long lockSn, String moduleCode, String lockedBy, Date dateLocked, String lockedByName, boolean isLocked, String lockValue) {
        this.lockSn = lockSn;
        this.moduleCode = moduleCode;
        this.lockedBy = lockedBy;
        this.dateLocked = dateLocked;
        this.lockedByName = lockedByName;
        this.isLocked = isLocked;
        this.lockValue = lockValue;
    }

    public String getLockedBy() {
        return lockedBy;
    }

    public void setLockedBy(String lockedBy) {
        this.lockedBy = lockedBy;
    }

    public Date getDateLocked() {
        return dateLocked;
    }

    public void setDateLocked(Date dateLocked) {
        this.dateLocked = dateLocked;
    }

    public String getLockedByName() {
        return lockedByName;
    }

    public void setLockedByName(String lockedByName) {
        this.lockedByName = lockedByName;
    }

    public long getLockSn() {
        return lockSn;
    }

    public void setLockSn(long lockSn) {
        this.lockSn = lockSn;
    }

    public String getModuleCode() {
        return moduleCode;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }

    public boolean isIsLocked() {
        return isLocked;
    }

    public void setIsLocked(boolean isLocked) {
        this.isLocked = isLocked;
    }

    public String getLockValue() {
        return lockValue;
    }

    public void setLockValue(String lockValue) {
        this.lockValue = lockValue;
    }

    public String getLockedInOtherSession() {
        return lockedInOtherSession;
    }

    public void setLockedInOtherSession(String lockedInOtherSession) {
        this.lockedInOtherSession = lockedInOtherSession;
    }
}
