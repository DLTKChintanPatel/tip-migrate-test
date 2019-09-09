// LINT_TAG 2EB7BCA5BFDC9FC8D15FC7D97C3B1F7C7BA47546172873E2B7781B0CD5AD7967
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import java.util.List;

public class TcmTransactionSnListResponseDTO extends BaseRequestDTO {
    private List<Long> transactionSnList;
    private List<Long> transactionPkList;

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
}
