// LINT_TAG 142D07A37C1E1EF9D3A373DD1AAD133F2AEBFB7F7223689235CCEB7BABBDB67E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class TcmTransactionSnListResponseDTO extends BaseRequestDTO {
    private List<Long> transactionSnList;
    private List<Long> transactionPkList;
    private List<String> invalidInventoryItems;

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
}
