// LINT_TAG 3CED33CA8D51349D58CBBB36442310E4DCD8E3A44CD1D820187F9F467FAF5594
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class WorkOrderOperationStepBatchDTO {
    private String workOrder;
    private String businessUnit;
    private List<OperationStepBatchDTO> batchesUnderWo;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<OperationStepBatchDTO> getBatchesUnderWo() {
        return batchesUnderWo;
    }

    public void setBatchesUnderWo(List<OperationStepBatchDTO> batchesUnderWo) {
        this.batchesUnderWo = batchesUnderWo;
    }

}
