// LINT_TAG 26D776FE899E63012A4A9CEC21C755D0E4160B5B59B101CB166A97EEAD1A299C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class GetInventoryRecordListForTransactionRequestDTO extends BaseRequestDTO {
    
    private List<GetInventoryRecordForTransactionOutRequestDTO> recordsToFetchInventoryList;
    private String transactionType;

    private String loginId;
    
    public GetInventoryRecordListForTransactionRequestDTO() {
    }

    public String getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(String transactionType) {
        this.transactionType = transactionType;
    }

    public List<GetInventoryRecordForTransactionOutRequestDTO> getRecordsToFetchInventoryList() {
        return recordsToFetchInventoryList;
    }

    public void setRecordsToFetchInventoryList(List<GetInventoryRecordForTransactionOutRequestDTO> recordsToFetchInventoryList) {
        this.recordsToFetchInventoryList = recordsToFetchInventoryList;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
