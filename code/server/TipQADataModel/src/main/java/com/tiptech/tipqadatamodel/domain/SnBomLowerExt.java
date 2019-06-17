// LINT_TAG 31D7C32F03623D21518464222ACA628735AA9AFA563EC3CA04760902E6D31473
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class SnBomLowerExt  extends DomainBase {
    private long snBomLowerPk;
    private String traceByInventoryItemNumber;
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
}