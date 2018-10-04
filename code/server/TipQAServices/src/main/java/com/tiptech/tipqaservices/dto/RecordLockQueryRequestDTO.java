// LINT_TAG 879A9FA903DF9A12158D1BAA434A37F80BE3B6194073936C182E690AADFBD307
package com.tiptech.tipqaservices.dto;

import java.util.Date;


public class RecordLockQueryRequestDTO {
    private Long lockSn;
    private String lockBy;
    private Date lockDateFrom;
    private Date lockDateTo;
    private String moduleCode;
    private String recordLocked;
    private String lockedForOffline;
    private String businessUnit;
    private boolean includeChildBU;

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