// LINT_TAG 3B843207BE94A71270C9F57AF526AFE7296D24CA4F6D711E0624A050F5AE387A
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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "SFE_BATCH_RECORDS_HIST")
public class SfeBatchRecordsHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SFE_BATCH_RECORDS_HIST_PK")
    private long sfeBatchRecordsHistPk;
    @Column(name = "SFE_BATCH_RECORDS_PK", nullable = false)
    private long sfeBatchRecordsPk;
    @Column(name = "BATCH_NUMBER", nullable = false, length = 3)
    private String batchNumber;
    @Column(name = "WHO_MODIFIED", nullable = false, length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", nullable = false, length = 7)
    private Date dateModified;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "QUANTITY")
    private BigDecimal quantity;
    @Column(name = "STATUS", nullable = false, length = 1)
    private String status;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "SNSN", nullable = false)
    private long snsn;

    public long getSfeBatchRecordsHistPk() {
        return sfeBatchRecordsHistPk;
    }

    public void setSfeBatchRecordsHistPk(long sfeBatchRecordsHistPk) {
        this.sfeBatchRecordsHistPk = sfeBatchRecordsHistPk;
    }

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
        return  "sfeBatchRecordsHistPk: " + this.sfeBatchRecordsHistPk + " \n "
                + "sfeBatchRecordsPk: " + this.sfeBatchRecordsPk + " \n "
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