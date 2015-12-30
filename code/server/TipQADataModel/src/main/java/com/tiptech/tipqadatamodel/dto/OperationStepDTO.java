package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author rjw
 */
public class OperationStepDTO {
    private Long stepSn;
    private String operationCode;
    private Long stepOrder;
    private Long stepOrderSub;

    public OperationStepDTO(Object[] queryResult){
        this.stepSn = ((BigDecimal) queryResult[0]).longValue();
        this.operationCode = (String) queryResult[1];
        this.stepOrder = ((BigDecimal) queryResult[2]).longValue();
        this.stepOrderSub = ((BigDecimal) queryResult[3]).longValue();
    }

    public OperationStepDTO() {
        this.stepSn = null;
        this.operationCode = null;
        this.stepOrder = null;
        this.stepOrderSub = null;
    }

    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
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
    
}
