// LINT_TAG E463D8F13D56AF4F8B1C5B6851A6BF2D0F7007C400DB0CEC23BF73431CE388DB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ViewTransactionDTO;
import java.util.List;


public class ViewTransactionQueryResponseDTO extends BaseDTO{
    private List<ViewTransactionDTO> transactionList;

    public void setTransactionList(List<ViewTransactionDTO> transactionList) {
        this.transactionList = transactionList;
    }

    public List<ViewTransactionDTO> getTransactionList() {
        return transactionList;
    }
}
