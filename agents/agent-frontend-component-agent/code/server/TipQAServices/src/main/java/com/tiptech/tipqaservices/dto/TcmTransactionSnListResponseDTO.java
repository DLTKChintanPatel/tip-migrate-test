// LINT_TAG E5878908E79C472CF7BE154F0B58B6762C4643F35D45B3DF1BEE7CC3E89BB3E2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class TcmTransactionSnListResponseDTO extends BaseRequestDTO {
    private List<Long> transactionSnList;
    private List<Long> transactionPkList;
    private List<String> invalidInventoryItems;
    private List<Long> transactionOutSnList;

    public TcmTransactionSnListResponseDTO() {
    }

    public TcmTransactionSnListResponseDTO(List<Long> transactionSnList) {
        this.transactionSnList = transactionSnList;
    }

    public List<Long> getTransactionSnList() {
        return transactionSnList;
    }

    public List<Long> getTransactionPkList() {
        return transactionPkList;
    }

    public void setTransactionSnList(List<Long> transactionSnList) {
        this.transactionSnList = transactionSnList;
    }

    public void setTransactionPkList(List<Long> transactionPkList) {
        this.transactionPkList = transactionPkList;
    }

    public List<String> getInvalidInventoryItems() {
        return invalidInventoryItems;
    }

    public void setInvalidInventoryItems(List<String> invalidInventoryItems) {
        this.invalidInventoryItems = invalidInventoryItems;
    }

    public List<Long> getTransactionOutSnList() {
        return transactionOutSnList;
    }

    public void setTransactionOutSnList(List<Long> transactionOutSnList) {
        this.transactionOutSnList = transactionOutSnList;
    }
}
