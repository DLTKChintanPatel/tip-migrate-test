// LINT_TAG 7C32A68169AA0535A79B63D2B10EF5F8BFD5C4E510EB3E8C1E15CF107A0A60D1
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;


public class RecordLockQueryRequestDTO {
    private Long lockSn;
    private String lockValue;
    private String lockBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date lockDateFrom;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date lockDateTo;
    private String moduleCode;
    private String recordLocked;
    private String lockedForOffline;
    private String businessUnit;
    private boolean includeChildBU;

    public void setLockSn(Long lockSn) {
        this.lockSn = lockSn;
    }

    public String getLockValue() {
        return lockValue;
    }

    public void setLockValue(String lockValue) {
        this.lockValue = lockValue;
    }

    public void setLockBy(String lockBy) {
        this.lockBy = lockBy;
    }

    public void setLockDateFrom(Date lockDateFrom) {
        this.lockDateFrom = lockDateFrom;
    }

    public void setLockDateTo(Date lockDateTo) {
        this.lockDateTo = lockDateTo;
    }

    public void setModuleCode(String moduleCode) {
        this.moduleCode = moduleCode;
    }

    public void setRecordLocked(String recordLocked) {
        this.recordLocked = recordLocked;
    }

    public void setLockedForOffline(String lockedForOffline) {
        this.lockedForOffline = lockedForOffline;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setIncludeChildBU(boolean includeChildBU) {
        this.includeChildBU = includeChildBU;
    }

    public Long getLockSn() {
        return lockSn;
    }

    public String getLockBy() {
        return lockBy;
    }

    public Date getLockDateFrom() {
        return lockDateFrom;
    }

    public Date getLockDateTo() {
        return lockDateTo;
    }

    public String getModuleCode() {
        return moduleCode;
    }

    public String getRecordLocked() {
        return recordLocked;
    }

    public String getLockedForOffline() {
        return lockedForOffline;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public boolean isIncludeChildBU() {
        return includeChildBU;
    }

}