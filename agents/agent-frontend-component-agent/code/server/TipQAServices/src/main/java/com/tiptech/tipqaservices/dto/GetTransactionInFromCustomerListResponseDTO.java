// LINT_TAG DEFA4AA872599279574AD43E820DC24E95DB5CD9D7EDDF10FB33B16FE5EB30DA

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInFromCustomerDTO;
import java.util.List;


public class GetTransactionInFromCustomerListResponseDTO extends BaseDTO{
    List<GtTransactionInFromCustomerDTO> transactionList;

    public List<GtTransactionInFromCustomerDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransactionInFromCustomerDTO> transactionList) {
        this.transactionList = transactionList;
    }
}
