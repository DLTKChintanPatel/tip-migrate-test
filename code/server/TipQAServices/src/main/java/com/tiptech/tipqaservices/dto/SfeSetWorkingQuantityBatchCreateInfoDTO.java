// LINT_TAG EF2A8B061277438FAC624DE3D8DCBEA4EEE715B87361575DF27764F167D74507
package com.tiptech.tipqaservices.dto;

import java.util.List;

public class SfeSetWorkingQuantityBatchCreateInfoDTO {
    private long minStepSn;
    private long remainingQuantity;
    private String newBatchNumber;
    private List<Long> serialAssignPkList;
    private long operationTimeLapseDataPk;
    private String opCollectionBatchNumber;

    public long getMinStepSn() {
        return minStepSn;
    }

    public void setMinStepSn(long minStepSn) {
        this.minStepSn = minStepSn;
    }

    public long getRemainingQuantity() {
        return remainingQuantity;
    }

    public void setRemainingQuantity(long remainingQuantity) {
        this.remainingQuantity = remainingQuantity;
    }

    public String getNewBatchNumber() {
        return newBatchNumber;
    }

    public void setNewBatchNumber(String newBatchNumber) {
        this.newBatchNumber = newBatchNumber;
    }

    public List<Long> getSerialAssignPkList() {
        return serialAssignPkList;
    }

    public void setSerialAssignPkList(List<Long> serialAssignPkList) {
        this.serialAssignPkList = serialAssignPkList;
    }

    public long getOperationTimeLapseDataPk() {
        return operationTimeLapseDataPk;
    }

    public void setOperationTimeLapseDataPk(long operationTimeLapseDataPk) {
        this.operationTimeLapseDataPk = operationTimeLapseDataPk;
    }

    public String getOpCollectionBatchNumber() {
        return opCollectionBatchNumber;
    }

    public void setOpCollectionBatchNumber(String opCollectionBatchNumber) {
        this.opCollectionBatchNumber = opCollectionBatchNumber;
    }
}
