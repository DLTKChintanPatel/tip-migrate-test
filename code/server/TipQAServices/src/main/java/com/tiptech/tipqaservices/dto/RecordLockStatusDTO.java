// LINT_TAG 5787BAAC1C2683DA263CDAEA5FDEB3124CBB2C4F8E7044C61914CF34C2D82AF8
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
    
}
