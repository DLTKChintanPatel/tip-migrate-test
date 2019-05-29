// LINT_TAG AAF8C2CFE1B060B61F49EAA40281BA8649E069ABD35DFD47DC073E0FC7C47F6D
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
