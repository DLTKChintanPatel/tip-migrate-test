package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;
import java.util.Date;

public class TCMInventoryStatus extends DomainBase implements Serializable {
    private long pk;
    private String inventoryStatus;
    private String description;
    private String businessUnit;
    private String author;
    private Date authoredAt;
    private boolean preventCheckIn;
    private boolean preventCheckOut;
    private boolean active;

    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
    }

    public String getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(String inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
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

    public boolean isPreventCheckIn() {
        return preventCheckIn;
    }

    public void setPreventCheckIn(boolean preventCheckIn) {
        this.preventCheckIn = preventCheckIn;
    }

    public boolean isPreventCheckOut() {
        return preventCheckOut;
    }

    public void setPreventCheckOut(boolean preventCheckOut) {
        this.preventCheckOut = preventCheckOut;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
