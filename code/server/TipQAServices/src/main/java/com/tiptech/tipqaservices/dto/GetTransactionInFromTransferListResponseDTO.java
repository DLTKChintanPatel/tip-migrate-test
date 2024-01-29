// LINT_TAG 6A04BBD1EDF3F4C06D36F196D35E3D613EC9E531FF22B96153AA40EDD01DDA4F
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
