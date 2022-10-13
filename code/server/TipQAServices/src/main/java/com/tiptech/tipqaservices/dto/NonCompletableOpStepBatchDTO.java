// LINT_TAG 6518BA1B6B5A81E7FF85EA91CDD2BD51C7AD3823546ECCBCD666D8A37AA4281D
package com.tiptech.tipqaservices.dto;

import java.util.Objects;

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

    @Override
    public boolean equals(Object obj) {
        boolean isEquals = false;
        if(obj instanceof NonCompletableOpStepBatchDTO objToCompare) {
            isEquals = (this.getGworkOrderOperStepsPk().equals(objToCompare.getGworkOrderOperStepsPk()));
            if(isEquals && this.getBatchNumber() !=null) {
                isEquals = (this.getBatchNumber().equals(objToCompare.getBatchNumber()));
            }
        }
        return isEquals;
    }

    @Override
    public int hashCode() {
        int hashCode = -1;
        hashCode *= Objects.hash(gworkOrderOperStepsPk);
        if(batchNumber != null) {
            hashCode *= Objects.hash(batchNumber);
        }

        return hashCode;
    }
}
