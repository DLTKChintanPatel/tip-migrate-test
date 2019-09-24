// LINT_TAG 82322D2B54F2E645D0E4569085AB0904F9921D41A270FEFF29935F0F1BE241AD

package com.tiptech.tipqadatamodel.domain;

import java.util.Date;



public class GManufacturingChangeRecord extends DomainBase {
    private long manufacturingChangeRecordPk;
    private long planNumber;
    private long planRevision;
    private String changeEvent;
    private String changed;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    private String approvalStatus;

    public void setManufacturingChangeRecordPk(long manufacturingChangeRecordPk) {
        this.manufacturingChangeRecordPk = manufacturingChangeRecordPk;
    }

    public void setPlanNumber(long planNumber) {
        this.planNumber = planNumber;
    }

    public void setPlanRevision(long planRevision) {
        this.planRevision = planRevision;
    }

    public void setChangeEvent(String changeEvent) {
        this.changeEvent = changeEvent;
    }

    public void setChanged(String changed) {
        this.changed = changed;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setApprovalStatus(String approvalStatus) {
        this.approvalStatus = approvalStatus;
    }

    public long getManufacturingChangeRecordPk() {
        return manufacturingChangeRecordPk;
    }

    public long getPlanNumber() {
        return planNumber;
    }

    public long getPlanRevision() {
        return planRevision;
    }

    public String getChangeEvent() {
        return changeEvent;
    }

    public String getChanged() {
        return changed;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getApprovalStatus() {
        return approvalStatus;
    }

    @Override
    public String toString() {
        return "GManufacturingChangeRecord{" + "manufacturingChangeRecordPk=" + manufacturingChangeRecordPk + ", planNumber=" + planNumber + ", planRevision=" + planRevision + ", changeEvent=" + changeEvent + ", changed=" + changed + ", whoModified=" + whoModified + ", dateModified=" + dateModified + ", businessUnit=" + businessUnit + ", approvalStatus=" + approvalStatus + '}';
    }
    
    
}
