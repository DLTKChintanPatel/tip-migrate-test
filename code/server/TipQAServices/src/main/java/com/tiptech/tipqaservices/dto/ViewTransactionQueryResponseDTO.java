// LINT_TAG FF558EE1BF0A73064FF4E469D7E2570CEEB57516981AB479C28CC9AEBDF210A1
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
