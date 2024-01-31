// LINT_TAG D5968C4FA70DEFFED2A2043E133C13846C73C42EEFB3345C37A59FC7E2618C34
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
