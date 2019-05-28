// LINT_TAG B56D9BA19664F23108A071C6DE42BC28C91739CB68FB75C2974DDE179E054172
package com.tiptech.tipqadatamodel.domain;


public class SnLowerLevelExt extends DomainBase {
    private long snLowerLevelPk;
    private String container;
    private String inventoryItemNumber;
    private String traceByInventoryItemNumber;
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

    public SnLowerLevel getSnLowerLevel() {
        return snLowerLevel;
    }
}
