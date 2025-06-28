// LINT_TAG BE7369C874BD24A219851367C3E5FE24C0F03C10E59DC648FFECDC44A77BE931

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInByEmployeeRequestDTO;
import java.util.List;


public class GetTransactionInByEmployeeListResponseDTO extends BaseDTO{
    List<GtTransactionInByEmployeeRequestDTO> transactionList;

    public List<GtTransactionInByEmployeeRequestDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransactionInByEmployeeRequestDTO> transactionList) {
        this.transactionList = transactionList;
    }
}
