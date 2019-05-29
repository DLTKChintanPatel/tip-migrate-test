// LINT_TAG 158B7E7E8F363D16E31A6C6DFA015003EE699BD51B458FDD0F6BBA8B90DD3BEA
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
