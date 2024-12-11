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
    private String operationStatus;
    private String workCenter;

    public OperationStepDTO(Object[] queryResult){
        super();
        this.stepSn = ((BigDecimal) queryResult[0]).longValue();
        this.operationCode = (String) queryResult[1];
        this.stepOrder = ((BigDecimal) queryResult[2]).longValue();
        this.stepOrderSub = ((BigDecimal) queryResult[3]).longValue();
        this.operationStatus = (String) queryResult[4];
        this.workCenter = (String) queryResult[5];
    }

    public OperationStepDTO() {
        super();
        this.stepSn = null;
        this.operationCode = null;
        this.stepOrder = new Long(0);
        this.stepOrderSub = new Long(0);
        this.operationStatus = null;
        this.workCenter = null;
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

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }
}
