// LINT_TAG 9842194B37755B0348B170A565A18F07560720364EB92D5B4B23812965EE86C7
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class SnBomLowerExt  extends DomainBase {
    private long snBomLowerPk;
    private String traceByInventoryItemNumber;
    private Long cureStepOrder;
    private Long cureSubStepOrder;
    private String origBusinessUnit;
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

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}