// LINT_TAG 5DEFC6A25889C1EDF6EBB05F9CAC4CF272BF79CF4881439406E335763E38891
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
