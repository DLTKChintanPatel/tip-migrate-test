// LINT_TAG 17ECB05B679F9B0D5350EA29F6031A5D93C36343FF153F8525BB94DB15C36E4B
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.Date;


public class SnLowerLevelExt extends DomainBase {
    private long snLowerLevelPk;
    private String container;
    private String inventoryItemNumber;
    private String traceByInventoryItemNumber;
    private Date shelfLifeExpiration;
    private Date shelfLifeWipExpiration;
    @JsonIgnore
    private SnLowerLevel snLowerLevel;

    public void setSnLowerLevelPk(long snLowerLevelPk) {
        this.snLowerLevelPk = snLowerLevelPk;
    }

    public void setContainer(String container) {
        this.container = container;
    }

    public void setInventoryItemNumber(String inventoryItemNumber) {
        this.inventoryItemNumber = inventoryItemNumber;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public void setShelfLifeExpiration(Date shelfLifeExpiration) {
        this.shelfLifeExpiration = shelfLifeExpiration;
    }

    public void setShelfLifeWipExpiration(Date shelfLifeWipExpiration) {
        this.shelfLifeWipExpiration = shelfLifeWipExpiration;
    }

    public void setSnLowerLevel(SnLowerLevel snLowerLevel) {
        this.snLowerLevel = snLowerLevel;
    }

    public long getSnLowerLevelPk() {
        return snLowerLevelPk;
    }

    public String getContainer() {
        return container;
    }

    public String getInventoryItemNumber() {
        return inventoryItemNumber;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public Date getShelfLifeExpiration() {
        return shelfLifeExpiration;
    }

    public Date getShelfLifeWipExpiration() {
        return shelfLifeWipExpiration;
    }

    public SnLowerLevel getSnLowerLevel() {
        return snLowerLevel;
    }
}
