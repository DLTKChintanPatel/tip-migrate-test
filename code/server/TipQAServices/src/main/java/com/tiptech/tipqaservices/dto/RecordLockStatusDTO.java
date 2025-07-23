// LINT_TAG 7C2C028CFFAB8EA7E94E6B86845CC21779D08C597F7D87F8121071CAB82462DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class RecordLockStatusDTO extends BaseDTO {

    private long lockSn;
    private String moduleCode;
    private String lockedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateLocked;
    private String lockedByName;
    private boolean isLocked;
    private String lockValue;
    private String lockedInOtherSession;
    private String topic;

    private Object additionalInfo;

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

    public Object getAdditionalInfo() {
        return additionalInfo;
    }

    public void setAdditionalInfo(Object additionalInfo) {
        this.additionalInfo = additionalInfo;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }
}
