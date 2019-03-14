// LINT_TAG BF0BC65E260228A4E3DD1C1F8F1D7BADD459FFEE8E35F781A2677ED21959F5D1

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
