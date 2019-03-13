// LINT_TAG 5B2C04FBDFEB225313BF2DBEB21F11D856B9CBAD5211843058B051DB3754FF3E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromTransferDTO;
import java.util.List;


public class GetTransactionInFromTransferListResponseDTO extends BaseDTO{
    private List<GtTransactionInFromTransferDTO> transactionList;

    public void setTransactionList(List<GtTransactionInFromTransferDTO> transactionList) {
        this.transactionList = transactionList;
    }

    public List<GtTransactionInFromTransferDTO> getTransactionList() {
        return transactionList;
    }
}
