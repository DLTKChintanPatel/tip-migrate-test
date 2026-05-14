// LINT_TAG CDB6BABA0959C5A0E2FFE0F739595F691ADD14B0285DF5A9B0C175F66F1DB888

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;



@Entity
@Table(name = "G_MANUFACTURING_CHANGE_RECORD")
public class GManufacturingChangeRecord extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "MANUFACTURING_CHANGE_RECORD_PK")
    private long manufacturingChangeRecordPk;
    @Column(name = "PLAN_NUMBER", nullable = false)
    private long planNumber;
    @Column(name = "PLAN_REVISION", nullable = false)
    private long planRevision;
    @Column(name = "CHANGE_EVENT", nullable = false, length = 1)
    private String changeEvent;
    @Column(name = "CHANGED", nullable = false, length = 1)
    private String changed;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "APPROVAL_STATUS", length = 8)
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