// LINT_TAG E6C7095B10758E1518652E30616A2067EBFCF8AC1C9BA0BFCE904617C0D200E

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
