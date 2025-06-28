// LINT_TAG B3C0578C9B86EF2C089B06A63DA87C4279C444D6B8AF16953CF806F95D4CEB66

package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtTransactionInTransferInDTO;
import java.util.List;


public class SaveGtTransactionInTransferInRequestDTO extends BaseRequestDTO{
    List<GtTransactionInTransferInDTO> transactionList;
    private String gtType;
    private String stockRoom;
    private String employee;
    List<String> warningAccepted;
    
    public List<GtTransactionInTransferInDTO> getTransactionList() {
        return transactionList;
    }

    public void setTransactionList(List<GtTransactionInTransferInDTO> transactionList) {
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
