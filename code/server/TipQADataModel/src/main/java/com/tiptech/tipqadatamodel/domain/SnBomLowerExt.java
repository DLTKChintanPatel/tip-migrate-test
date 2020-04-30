// LINT_TAG 97D707ADA585E93850D01FA057C1CE01C77C264B68FA0172CC548C61999A40FE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class SnBomLowerExt  extends DomainBase {
    private long snBomLowerPk;
    private String traceByInventoryItemNumber;
    private Long cureStepOrder;
    private Long cureSubStepOrder;
    @JsonIgnore
    private SnBomLower snBomLower;

    public void setSnBomLowerPk(long snBomLowerPk) {
        this.snBomLowerPk = snBomLowerPk;
    }

    public void setTraceByInventoryItemNumber(String traceByInventoryItemNumber) {
        this.traceByInventoryItemNumber = traceByInventoryItemNumber;
    }

    public void setSnBomLower(SnBomLower snBomLower) {
        this.snBomLower = snBomLower;
    }

    public long getSnBomLowerPk() {
        return snBomLowerPk;
    }

    public String getTraceByInventoryItemNumber() {
        return traceByInventoryItemNumber;
    }

    public SnBomLower getSnBomLower() {
        return snBomLower;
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