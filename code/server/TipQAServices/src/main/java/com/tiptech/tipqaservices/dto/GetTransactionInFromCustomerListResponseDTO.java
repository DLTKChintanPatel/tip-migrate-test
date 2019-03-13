// LINT_TAG F31415EB880499E7FDEA6BEBCB62C62BDAEF51F2D458716F262FB711EC2381A3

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
