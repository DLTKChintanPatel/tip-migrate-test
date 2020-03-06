// LINT_TAG 7AAA8B4B1C6D9334A249106B5405D5ED2BBC5D021040A1E72FB8B324FADA501D
package com.tiptech.tipqaservices.dto;

public class NonCompletableOpStepBatchDTO {
    private Long gworkOrderOperStepsPk;
    private String batchNumber;

    public Long getGworkOrderOperStepsPk() {
        return gworkOrderOperStepsPk;
    }

    public void setGworkOrderOperStepsPk(Long gworkOrderOperStepsPk) {
        this.gworkOrderOperStepsPk = gworkOrderOperStepsPk;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }
}
