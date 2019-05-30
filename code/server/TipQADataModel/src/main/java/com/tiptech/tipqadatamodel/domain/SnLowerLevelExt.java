// LINT_TAG DD79A013BECB8EEB5F1F15F88473E73A090D3D5B58EFB9CD2CB0CEBDCBFD84F6
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;


public class SnLowerLevelExt extends DomainBase {
    private long snLowerLevelPk;
    private String container;
    private String inventoryItemNumber;
    private String traceByInventoryItemNumber;
    private Date shelfLifeExpiration;
    private Date shelfLifeWipExpiration;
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
