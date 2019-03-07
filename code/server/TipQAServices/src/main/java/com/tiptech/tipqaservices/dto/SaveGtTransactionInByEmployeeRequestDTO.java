// LINT_TAG 7618538359227D9A16FC5C68DFDD9623380BB55B9CB41B896F6D855F1486236F

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInByEmployeeRequestDTO;
import java.util.List;

public class SaveGtTransactionInByEmployeeRequestDTO extends BaseRequestDTO{
    private List<GtTransactionInByEmployeeRequestDTO> transactionList;
    private String gtType;
    private String stockRoom;
    private String employee;
    List<String> warningAccepted;
    
    public List<GtTransactionInByEmployeeRequestDTO> getTransactionList(){
        return transactionList;
    }
    
    public void setTransactionList(List<GtTransactionInByEmployeeRequestDTO> transactionList) {
        this.transactionList = transactionList;
    }
    
    public String getGtType() {
        return gtType;
    }

    public void setGtType(String gtType) {
        this.gtType = gtType;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getEmployee() {
        return employee;
    }

    public void setEmployee(String employee) {
        this.employee = employee;
    }

    public List<String> getWarningAccepted() {
        return warningAccepted;
    }

    public void setWarningAccepted(List<String> warningAccepted) {
        this.warningAccepted = warningAccepted;
    }
}
