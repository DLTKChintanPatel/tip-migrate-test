// LINT_TAG 9C1225B65C546F57A9AC47D32EC911EC589DADE67C99CB473DE3CF0FDF3D68BE
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

public class SfeBatchWithSerialRelationDTO {
    private long sfeBatchRecordsPk;
    private String batchNumber;
    private String whoModified;
    private Date dateModified;
    private long revision;
    private Long quantity;
    private String status;
    private String businessUnit;
    private long snsn;
    private long sfeBatchToSerialNumsPk;
    private long gSerialAssignPk;

    public long getSfeBatchRecordsPk() {
        return sfeBatchRecordsPk;
    }

    public void setSfeBatchRecordsPk(long sfeBatchRecordsPk) {
        this.sfeBatchRecordsPk = sfeBatchRecordsPk;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public long getSfeBatchToSerialNumsPk() {
        return sfeBatchToSerialNumsPk;
    }

    public void setSfeBatchToSerialNumsPk(long sfeBatchToSerialNumsPk) {
        this.sfeBatchToSerialNumsPk = sfeBatchToSerialNumsPk;
    }

    public long getgSerialAssignPk() {
        return gSerialAssignPk;
    }

    public void setgSerialAssignPk(long gSerialAssignPk) {
        this.gSerialAssignPk = gSerialAssignPk;
    }
}
