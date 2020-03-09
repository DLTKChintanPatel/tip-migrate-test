// LINT_TAG 3C38212FC195BBD5C0F0EC2F45D710CD05E6F0C97135D60D93FF62594AA207FD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeBatchRecords;
import com.tiptech.tipqadatamodel.domain.SfeBatchToSerialNums;
import java.util.List;


public class SfeBatchRecordsDTO {
    private SfeBatchRecords batchReocord;
    private List<SfeBatchToSerialNums> serialNumbersAssociatedToBatch;
    private boolean isNewBatch;
    private long operationTimeLapseDataPk;
    private String opCollectionBatchNumber;
    
    public SfeBatchRecords getBatchReocord() {
        return batchReocord;
    }

    public void setBatchReocord(SfeBatchRecords batchReocord) {
        this.batchReocord = batchReocord;
    }

    public List<SfeBatchToSerialNums> getSerialNumbersAssociatedToBatch() {
        return serialNumbersAssociatedToBatch;
    }

    public void setSerialNumbersAssociatedToBatch(List<SfeBatchToSerialNums> serialNumbersAssociatedToBatch) {
        this.serialNumbersAssociatedToBatch = serialNumbersAssociatedToBatch;
    }

    public boolean isIsNewBatch() {
        return isNewBatch;
    }

    public void setIsNewBatch(boolean isNewBatch) {
        this.isNewBatch = isNewBatch;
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
