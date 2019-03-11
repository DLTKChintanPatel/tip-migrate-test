// LINT_TAG 27AA11F65039AEFE7CC8E1CC087A9680B5FA94D284E8C8C44BC7C8E62E3B096D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromSupplierDTO;
import java.util.List;

public class GetTransactionInFromSupplierListResponseDTO extends BaseDTO{
    List<GtTransactionInFromSupplierDTO> transactionList;

    public GetTransactionInFromSupplierListResponseDTO() {
    }

    public List<GtTransactionInFromSupplierDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransactionInFromSupplierDTO> transactionList) {
        this.transactionList = transactionList;
    }
}
