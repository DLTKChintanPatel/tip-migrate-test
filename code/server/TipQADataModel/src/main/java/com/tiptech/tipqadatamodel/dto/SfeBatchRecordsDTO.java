// LINT_TAG E921CF8A119FF800DDD6DA265C96641338FAA3E2E7CA44BFFD3E0D4CB2703B6A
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
}
