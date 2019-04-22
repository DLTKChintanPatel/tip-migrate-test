
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;



public class GManufacturingChangeRecord extends DomainBase {
    private long manufacturingChangeRecordPk;
    private String changeEvent;
    private String changed;
    private String whoModified;
    private Date dateModified;
    private String businessUnit;
    private String approvalStatus;

    public void setManufacturingChangeRecordPk(long manufacturingChangeRecordPk) {
        this.manufacturingChangeRecordPk = manufacturingChangeRecordPk;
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
}
