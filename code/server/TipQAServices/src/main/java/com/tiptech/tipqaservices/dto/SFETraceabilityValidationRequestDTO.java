/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;


/**
 *
 * @author farzad
 */
public class SFETraceabilityValidationRequestDTO extends BaseRequestDTO {
    private String workOrder;
    private long operationStepOrder;
    private List<String> serialNumbers;

    public List<String> getSerialNumbers() {
        return serialNumbers;
    }

    public void setSerialNumbers(List<String> serialNumbers) {
        this.serialNumbers = serialNumbers;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public long getOperationStepOrder() {
        return operationStepOrder;
    }

    public void setOperationStepOrder(long operationStepOrder) {
        this.operationStepOrder = operationStepOrder;
    }
}
