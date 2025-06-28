// LINT_TAG 80D428BC88D2D611D888CED0CAE0DF2B42551DF602DA92093C426053C42E85F1
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatusReasonCode;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date authoredAt;
    @JsonProperty(value = "active")
    private String active;
    private String hostTransactionTypeId;
    private String transactionType;
    private String reactiveWhenDuplicate;
    private String suppressHostDeAllocation;
    private List<TCMAllocationStatusReasonCode> reasonCodeList;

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
        this.suppressHostDeAllocation = e.getSuppressHostDeAllocation();
        this.reasonCodeList = e.getReasonCodeList();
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

    public String getReactiveWhenDuplicate() {
        return reactiveWhenDuplicate;
    }

    public void setReactiveWhenDuplicate(String reactiveWhenDuplicate) {
        this.reactiveWhenDuplicate = reactiveWhenDuplicate;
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
