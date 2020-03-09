// LINT_TAG 841676F54AE1DF82D74762495326912F6CF0B88BD3F2FE38976593009D0CC257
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
