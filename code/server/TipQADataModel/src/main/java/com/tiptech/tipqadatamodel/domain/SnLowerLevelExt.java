// LINT_TAG DC66D92CD4AEF90D0774EE6E6D76755E91F6F2AE9C434AE5194480A190F330A6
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
    private Long cureStepOrder;
    private Long cureSubStepOrder;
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

    public Long getCureStepOrder() {
        return cureStepOrder;
    }

    public void setCureStepOrder(Long cureStepOrder) {
        this.cureStepOrder = cureStepOrder;
    }

    public Long getCureSubStepOrder() {
        return cureSubStepOrder;
    }

    public void setCureSubStepOrder(Long cureSubStepOrder) {
        this.cureSubStepOrder = cureSubStepOrder;
    }
}
