// LINT_TAG E0A7131306816375D48425A03E52AF86A721B851FA99B5DA4D294390FF9D45D0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class TcmTransactionSnListResponseDTO extends BaseRequestDTO {
    private List<Long> transactionSnList;

    public TcmTransactionSnListResponseDTO() {
    }

    public TcmTransactionSnListResponseDTO(List<Long> transactionSnList) {
        this.transactionSnList = transactionSnList;
    }

    public List<Long> getTransactionSnList() {
        return transactionSnList;
    }

    public void setTransactionSnList(List<Long> transactionSnList) {
        this.transactionSnList = transactionSnList;
    }
    
}
