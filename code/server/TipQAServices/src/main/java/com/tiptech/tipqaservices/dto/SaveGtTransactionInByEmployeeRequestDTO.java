// LINT_TAG 64B40085C4DF7B0C5B38D246682A12EB221E51C4B9190F17B1EE190CF26650F0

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
