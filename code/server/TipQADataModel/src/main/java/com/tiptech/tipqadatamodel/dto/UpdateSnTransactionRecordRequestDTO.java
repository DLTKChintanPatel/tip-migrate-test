// LINT_TAG ACD918D03D18D2A21A7B6ABA3FCFED480AC002FD002AF699E98B40E57A4403D1

package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GSnTransactions;

public class UpdateSnTransactionRecordRequestDTO extends BaseRequestDTO{
    private GSnTransactions transactionRecord;

    public GSnTransactions getTransactionRecord() {
        return transactionRecord;
    }

    public void setTransactionRecord(GSnTransactions transactionRecord) {
        this.transactionRecord = transactionRecord;
    }
    
}
