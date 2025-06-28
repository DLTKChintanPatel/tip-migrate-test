// LINT_TAG B20BE69561E197FE6F5C2BBE22EF008B08BA1EF4CA5B3A15F6E2682D42CA0AB8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;


public class SfeBatchRecords extends DomainBase {
    private long sfeBatchRecordsPk;
    private String batchNumber;
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;
    private long revision;
    private BigDecimal quantity;
    private String status;
    private String businessUnit;
    private long snsn;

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

    public BigDecimal getQuantity() {
        return quantity;
    }

    public void setQuantity(BigDecimal quantity) {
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
    
    public String toString() {
        return "sfeBatchRecordsPk: " + this.sfeBatchRecordsPk + " \n "
                + "batchNumber: " + this.batchNumber + " \n "
                + "whoModified: " + this.whoModified + " \n "
                + "dateModified: " + this.dateModified + " \n "
                + "revision: " + this.revision + " \n "
                + "quantity: " + this.quantity + " \n "
                + "status: " + this.status + " \n "
                + "businessUnit: " + this.businessUnit + " \n "
                + "snsn: " + this.snsn + " \n ";
    }
}
