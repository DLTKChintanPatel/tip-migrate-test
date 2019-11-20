// LINT_TAG 21EB314421E242F6791527759D14F094B8C08C95A6632BE3A484E2CD3D3BA9D9
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class TCMAllocationStatusDTO {
    
    @JsonProperty(value = "tcmAllocStatPk")
    private long tcmAllocStatPk;
    @JsonProperty(value = "allocStatus")
    private String title;
    @JsonProperty(value = "description")
    private String description;
    private String businessUnit;
    private String preventMaterialUsage;
    private String defaultForNewAlloc;
    @JsonProperty(value = "revisedBy")
    private String author;
    @JsonProperty(value = "revisedAt")
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date authoredAt;
    @JsonProperty(value = "active")
    private String active;
    private String hostTransactionTypeId;
    private String transactionType;

    public TCMAllocationStatusDTO() {
    }
    
    public TCMAllocationStatusDTO(TCMAllocationStatus e) {
        this.tcmAllocStatPk = e.getTcmAllocStatPk();
        this.title = e.getAllocStatus();
        this.description = e.getDescription();
        this.businessUnit = e.getBusinessUnit();
        this.preventMaterialUsage = e.getPreventMaterialUsage();
        this.defaultForNewAlloc = e.getDefaultForNewAllocation();
        this.author = e.getAuthor();
        this.authoredAt = e.getAuthoredAt();
        this.active = e.getActive();
        this.hostTransactionTypeId = e.getHostTransactionTypeId();
        this.transactionType = e.getTransactionType();
    }

    public long getTcmAllocStatPk() {
        return tcmAllocStatPk;
    }

    public void setTcmAllocStatPk(long tcmAllocStatPk) {
        this.tcmAllocStatPk = tcmAllocStatPk;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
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

    public String getPreventMaterialUsage() {
        return preventMaterialUsage;
    }

    public void setPreventMaterialUsage(String preventMaterialUsage) {
        this.preventMaterialUsage = preventMaterialUsage;
    }

    public String getDefaultForNewAlloc() {
        return defaultForNewAlloc;
    }

    public void setDefaultForNewAlloc(String defaultForNewAlloc) {
        this.defaultForNewAlloc = defaultForNewAlloc;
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
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
