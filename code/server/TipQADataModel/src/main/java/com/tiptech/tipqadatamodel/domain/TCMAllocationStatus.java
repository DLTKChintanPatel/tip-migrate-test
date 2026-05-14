// LINT_TAG 4CAD5057CAFC0A50EAA0B310F81FDB5668F19930CD9EF6B8972018E25C4A2C9F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "TCM_ALLOC_STAT")
public class TCMAllocationStatus extends DomainBase {
    
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "TCM_ALLOC_STAT_PK")
    private long tcmAllocStatPk;
    @Column(name = "ALLOCATION_STATUS", nullable = false, length = 20)
    private String allocStatus;
    @Column(name = "DESCRIPTION", length = 80)
    private String description;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "AUTHOR", length = 20)
    private String author;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "AUTHORED_AT")
    private Date authoredAt;
    @Column(name = "PREVENT_MATERIAL_USAGE", nullable = false, length = 1)
    private String preventMaterialUsage;
    @Column(name = "DEFAULT_FOR_NEW_ALLOC", nullable = false, length = 1)
    private String defaultForNewAllocation;
    @Column(name = "R_STATUS", length = 1)
    private String active;
    @Column(name = "HOST_TRANSACTION_TYPE_ID", length = 50)
    private String hostTransactionTypeId;
    @Column(name = "TRANSACTION_TYPE", length = 1)
    private String transactionType;
    @Column(name = "SUPPRESS_HOST_DEALLOCATION", nullable = false, length = 1)
    private String suppressHostDeAllocation;
    @Transient
    private List<TCMAllocationStatusReasonCode> reasonCodeList;

    public long getTcmAllocStatPk() {
        return tcmAllocStatPk;
    }

    public void setTcmAllocStatPk(long tcmAllocStatPk) {
        this.tcmAllocStatPk = tcmAllocStatPk;
    }

    public String getAllocStatus() {
        return allocStatus;
    }

    public void setAllocStatus(String allocStatus) {
        this.allocStatus = allocStatus;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Date getAuthoredAt() {
        return authoredAt;
    }

    public void setAuthoredAt(Date authoredAt) {
        this.authoredAt = authoredAt;
    }

    public String getPreventMaterialUsage() {
        return preventMaterialUsage;
    }

    public void setPreventMaterialUsage(String preventMaterialUsage) {
        this.preventMaterialUsage = preventMaterialUsage;
    }

    public String getDefaultForNewAllocation() {
        return defaultForNewAllocation;
    }

    public void setDefaultForNewAllocation(String defaultForNewAllocation) {
        this.defaultForNewAllocation = defaultForNewAllocation;
    }

    public String getActive() {
        return active;
    }

    public void setActive(String active) {
        this.active = active;
    }

    public String getHostTransactionTypeId() {
        return hostTransactionTypeId;
    }

    public void setHostTransactionTypeId(String hostTransactionTypeId) {
        this.hostTransactionTypeId = hostTransactionTypeId;
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public String getSuppressHostDeAllocation() {
        return suppressHostDeAllocation;
    }

    public void setSuppressHostDeAllocation(String suppressHostDeAllocation) {
        this.suppressHostDeAllocation = suppressHostDeAllocation;
    }

    public List<TCMAllocationStatusReasonCode> getReasonCodeList() {
        return reasonCodeList;
    }

    public void setReasonCodeList(List<TCMAllocationStatusReasonCode> reasonCodeList) {
        this.reasonCodeList = reasonCodeList;
    }
}