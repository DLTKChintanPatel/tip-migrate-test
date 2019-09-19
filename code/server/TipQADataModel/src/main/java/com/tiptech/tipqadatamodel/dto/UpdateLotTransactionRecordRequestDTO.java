// LINT_TAG 62649FE680D39BDA9833245D740D132FC17FD41C8351FC75E6ADBBCEBE3449E1

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GLotTransactions;


public class UpdateLotTransactionRecordRequestDTO extends BaseRequestDTO{
    private GLotTransactions transactionRecord;

    public GLotTransactions getTransactionRecord() {
        return transactionRecord;
    }

    public void setTransactionRecord(GLotTransactions transactionRecord) {
        this.transactionRecord = transactionRecord;
    }
}
