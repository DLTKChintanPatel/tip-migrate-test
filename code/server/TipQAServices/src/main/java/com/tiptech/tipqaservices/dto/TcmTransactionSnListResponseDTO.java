// LINT_TAG 6866DBA6F7D6501C3F4E505071B0AE20909CA961D96199BA4371672F314BE209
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
