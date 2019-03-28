package com.tiptech.tipqadatamodel.domain;


import java.io.Serializable;
import java.util.Date;

public class TCMAllocationStatus extends DomainBase implements Serializable {
    private long pk;
    private String title;
    private String description;
    private String businessUnit;
    private String author;
    private Date authoredAt;
    private boolean preventMaterialUsage;
    private boolean defaultForNewAllocation;
    private boolean active;

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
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

    public boolean isPreventMaterialUsage() {
        return preventMaterialUsage;
    }

    public void setPreventMaterialUsage(boolean preventMaterialUsage) {
        this.preventMaterialUsage = preventMaterialUsage;
    }

    public boolean isDefaultForNewAllocation() {
        return defaultForNewAllocation;
    }

    public void setDefaultForNewAllocation(boolean defaultForNewAllocation) {
        this.defaultForNewAllocation = defaultForNewAllocation;
    }
}
