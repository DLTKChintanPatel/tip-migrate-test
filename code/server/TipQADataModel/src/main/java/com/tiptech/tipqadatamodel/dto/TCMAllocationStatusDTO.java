package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.tiptech.tipqadatamodel.domain.TCMAllocationStatus;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;

import java.util.Date;

public class TCMAllocationStatusDTO {
    private long id;
    @JsonProperty(value = "allocStatus")
    private String title;
    @JsonProperty(value = "desc")
    private String description;
    private String businessUnit;
    private boolean preventMaterialUsage;
    @JsonProperty(value = "isDefaultForNewAlloc")
    private boolean defaultForNewAlloc;
    @JsonProperty(value = "revisedBy")
    private String author;
    @JsonProperty(value = "revisedAt")
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date authoredAt;
    private boolean active;

    public TCMAllocationStatusDTO(TCMAllocationStatus e) {
        this.setId(e.getPk());
        this.setTitle(e.getTitle());
        this.setDescription(e.getDescription());
        this.setBusinessUnit(e.getBusinessUnit());
        this.setPreventMaterialUsage(e.isPreventMaterialUsage());
        this.setDefaultForNewAlloc(e.isDefaultForNewAllocation());
        this.setAuthor(e.getAuthor());
        this.setAuthoredAt(e.getAuthoredAt());
        this.setActive(e.isActive());
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean getPreventMaterialUsage() {
        return preventMaterialUsage;
    }

    private void setPreventMaterialUsage(boolean preventMaterialUsage) {
        this.preventMaterialUsage = preventMaterialUsage;
    }

    public boolean getDefaultForNewAlloc() {
        return defaultForNewAlloc;
    }

    private void setDefaultForNewAlloc(boolean defaultForNewAlloc) {
        this.defaultForNewAlloc = defaultForNewAlloc;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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

    private void setAuthoredAt(Date authoredAt) {
        this.authoredAt = authoredAt;
    }
}
