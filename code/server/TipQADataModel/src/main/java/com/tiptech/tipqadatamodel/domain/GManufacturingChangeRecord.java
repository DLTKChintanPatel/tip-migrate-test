// LINT_TAG CDB6BABA0959C5A0E2FFE0F739595F691ADD14B0285DF5A9B0C175F66F1DB888

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;



public class GManufacturingChangeRecord extends DomainBase {
    private long manufacturingChangeRecordPk;
    private long planNumber;
    private long planRevision;
    private String changeEvent;
    private String changed;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
    
    /**
     * This function converts the change event type key to its appropriate values.
     * Used to get the values directly in changeEvent field.
     */
    public void convertChangeEventKeyToValue() {
        switch(this.changeEvent) {
            case "O":
                this.changeEvent = "Operation Code";
                break;
            case "S":
                this.changeEvent = "Specific Instruction";
                break;
            case "R":
                this.changeEvent = "Routing";
                break;
            default:
                break;
        }
    }
}
