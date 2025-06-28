package com.tiptech.tipqadatamodel.dto;

/**
 * @author Noah Ratzburg
 */
public class NonconformListByWorkorderRequestDTO extends BaseRequestDTO{
    private String workOrder;
    private String ncPartNumber;
    private long stepOrder;

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }


    public String getNcPartNumber() {
        return ncPartNumber;
    }

    public void setNcPartNumber(String ncPartNumber) {
        this.ncPartNumber = ncPartNumber;
    }


    public long getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(long stepOrder) {
        this.stepOrder = stepOrder;
    }
}
