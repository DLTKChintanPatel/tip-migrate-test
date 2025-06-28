// LINT_TAG 68AA333429BB59BBA76003580A6CE8C4BD1268961EE4180008E6F1957BE75F46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.Date;

import static java.util.Objects.isNull;

/**
 *
 * @author rs
 */
public class FindFormSerialAssignRequestDTO extends BaseRequestDTO{
    
    private String internalSn;
    private String partNumber;
    private String workOrder;
    private String operator;
    private Date dateOfOperation;
    private String lastOperation;
    private String customerSerialNumber;
    private Long assetNumber;
    private String operationCode;
    private long stepOrder;
    private long stepOrderSub;

    public String getInternalSn() {
        return internalSn;
    }

    public void setInternalSn(String internalSn) {
        this.internalSn = internalSn;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getOperator() {
        return operator;
    }

    public void setOperator(String operator) {
        this.operator = operator;
    }

    public Date getDateOfOperation() {
        return dateOfOperation;
    }

    public void setDateOfOperation(Date dateOfOperation) {
        this.dateOfOperation = dateOfOperation;
    }

    public String getLastOperation() {
        return lastOperation;
    }

    public void setLastOperation(String lastOperation) {
        this.lastOperation = lastOperation;
    }

    public String getCustomerSerialNumber() {
        return customerSerialNumber;
    }

    public void setCustomerSerialNumber(String customerSerialNumber) {
        this.customerSerialNumber = customerSerialNumber;
    }

    public Long getAssetNumber() {
        return assetNumber;
    }

    public void setAssetNumber(Long assetNumber) {
        this.assetNumber = assetNumber;
    }

    public String getOperationCode() {
        return operationCode;
    }

    public void setOperationCode(String operationCode) {
        this.operationCode = operationCode;
    }

    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }

    public long getStepOrderSub() {
        return stepOrderSub;
    }

    public void setStepOrderSub(long stepOrderSub) {
        this.stepOrderSub = stepOrderSub;
    }

    public boolean hasStepInfo() {
        return !isNull(this.operationCode) && this.stepOrder > 0L && this.stepOrderSub > 0L;
    }
}
