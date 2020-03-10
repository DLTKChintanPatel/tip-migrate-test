// LINT_TAG 6518BA1B6B5A81E7FF85EA91CDD2BD51C7AD3823546ECCBCD666D8A37AA4281D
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
