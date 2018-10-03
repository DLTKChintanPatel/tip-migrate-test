// LINT_TAG E38A0248C0AE8E37734343C7B20599618C3F23307DE9DF961C9B4CA7E4432AA1
package com.tiptech.tipqaservices.dto;

import java.util.Date;


public class RecordLockFindFormRequestDTO {
    private Long lockSn;
    private String lockBy;
    private Date lockDateFrom;
    private Date lockDateTo;
    private String moduleCode;
    private String recordLocked;
    private String lockedForOffline;
    private String businessUnit;

    public void setLockSn(Long lockSn) {
        this.lockSn = lockSn;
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
}
