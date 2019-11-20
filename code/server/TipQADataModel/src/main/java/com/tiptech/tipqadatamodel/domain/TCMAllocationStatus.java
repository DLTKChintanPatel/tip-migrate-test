// LINT_TAG B9D2EF185B5A83384D1527EEC4BB21A690829655786C5AE274BC03987120BF60
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class TCMAllocationStatus extends DomainBase {
    
    private long tcmAllocStatPk;
    private String allocStatus;
    private String description;
    private String businessUnit;
    private String author;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date authoredAt;
    private String preventMaterialUsage;
    private String defaultForNewAllocation;
    private String active;
    private String hostTransactionTypeId;
    private String transactionType;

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
}
